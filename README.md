# Adaptive KV-Cache Policy Selection for Conversational Large Language Model Workloads

**My MSc Computer Science dissertation · University of Warwick · September 2026**

I received a **Distinction** for this dissertation.

**Dev Srivastava** · Department of Computer Science · Supervised by Professor Florin Ciucu

[Read my dissertation (PDF)](Dev_Srivastava_Dissertation.pdf) · [Explore the results](kv_cache_dissertation_fixed_v2/04_final/tables/) · [Reproduce the experiments](REPRODUCIBILITY.md)

## Can a cache learn when to change its eviction policy?

Imagine two conversations sharing the same opening prompt. An LLM can reuse the attention keys and values it has already computed for that prefix. As conversations branch and memory fills up, the system must decide which blocks to evict. Keeping the most recently accessed blocks makes sense when a user is about to continue a conversation. Keeping frequently reused blocks may work better when many users return to the same prefix.

I built a deterministic simulator to test whether a controller could recognise changes in reuse and switch policies while keeping the existing cache intact. I compared five fixed policies with four adaptive controllers on identical request streams.

**The strongest choice depended on the workload.** Histogram gradient boosting achieved the best average rank across the primary experiments. Fixed Utility had the highest average hit ratio. On a separate, longer WildChat sequence, fixed LRU came first overall.

## Experimental design

| Component | Design |
|---|---|
| Cache | Four tokens per block, with capacities of 500, 1,000, 1,500 and 2,000 blocks |
| Synthetic workloads | Three held-out Zipf streams of 1,000 requests each and a constructed stream with a change in workload behaviour |
| Conversational workloads | 150 OpenAssistant (OASST1) requests reconstructed along conversation branches and 75 WildChat requests |
| Fixed policies | First in, first out (FIFO), least recently used (LRU), least frequently used (LFU), a simulator-specific Utility score and an H2O-inspired approximation |
| Adaptive controllers | A rule-based controller, multinomial logistic regression, random forest and histogram gradient boosting |
| Primary comparison | Six streams × four capacities × nine methods, giving 216 runs across 24 matched conditions |

### How a controller makes a decision

The rule-based controller starts with FIFO and reviews windows of up to 100 requests. The learned controllers observe 100 requests before their first decision, then review the cache every 10 requests. They use 69 features available at decision time. When a controller switches policy, the cached blocks retain their access history.

To evaluate a recommendation, I copied the live cache immediately before the decision. Each candidate policy then replayed the same next 25 requests from its own copy. This gave me a local hindsight benchmark for the exact state the controller faced. Only the benchmark could look ahead.

[Explore the decision-level results](kv_cache_dissertation_fixed_v2/04_final/tables/actual_state_online_oracle_summary_v2.csv)

## Primary results

Within each stream and capacity, I ranked the nine methods on four measures. A higher hit ratio was better, while lower simulated latency, recomputation rate and capacity-normalised churn were better. I summed the four ranks and averaged those sums over the 24 conditions. **Lower mean rank is better.**

| Method | Mean balanced rank | Mean hit ratio |
|---|---:|---:|
| **Histogram gradient boosting** | **13.958** | 35.39% |
| Fixed Utility | 14.167 | **38.75%** |
| Fixed LRU | 16.083 | 32.32% |
| Rule-based controller | 17.000 | 36.80% |
| Fixed LFU | 17.083 | 32.25% |
| Multinomial logistic regression | 21.792 | 30.10% |
| Random forest | 22.375 | 30.10% |
| Fixed FIFO | 22.375 | 30.10% |
| Fixed H2O-inspired | 35.167 | 22.43% |

![Mean balanced rank of the nine methods across the primary experiments](kv_cache_dissertation_fixed_v2/04_final/figures/01_primary_method_ranking_v2.png)

The two leading methods illustrate why the choice of metric matters. Ranks capture where a method places in each condition, but discard the size of the gap. Utility recorded more hits on average even though boosting narrowly led on mean rank. Several measures also depend on the same cache misses. Using only hit ratio and latency preserved the top two positions.

[Per-run results](kv_cache_dissertation_fixed_v2/04_final/tables/final_comparative_results_v2.csv) · [Method averages](kv_cache_dissertation_fixed_v2/04_final/tables/primary_method_summary_v2.csv) · [Hit and latency comparison](kv_cache_dissertation_fixed_v2/04_final/tables/hit_latency_sensitivity_method_summary_v2.csv)

### Why I ran a second WildChat experiment

The 75-request primary WildChat stream ended before the learned controllers finished warming up. To observe their decisions, I replayed 1,000 additional requests with the trained models frozen. The requests were distinct from the original set, although one conversation appeared in both sets.

Logistic regression won at 500 blocks. LRU won at 1,000, 1,500 and 2,000 blocks, earning the best overall mean rank of 7.000 in this separate comparison. I kept these results separate from the primary ranking.

[Read the supplementary WildChat analysis](kv_cache_dissertation_fixed_v2/04_final/wildchat_expanded_supplementary/WILDCHAT_EXPANDED_REPORT_SUMMARY.md)

### What the results can tell us

The simulator estimates the cost of cache behaviour. Measuring production inference latency would require a serving system and hardware benchmarks. The maximum measured controller decision times in the primary study were 201.195 ms for the rule-based controller and 104.670 ms across the learned controllers. These timings cover controller work alone.

The same streams appear at several capacities, so the 24 conditions are statistically dependent. The short conversational traces also limit generalisation. I interpret the narrow rank difference as evidence for testing adaptation against a strong fixed baseline on the intended workload.

## Running the experiments

Clone the repository to get the notebooks, prepared streams, model checkpoints and saved outputs.

```bash
git clone https://github.com/DeVs2611/adaptive-kv-cache-dissertation.git
cd adaptive-kv-cache-dissertation
```

For a quick review, open the [saved tables and figures](kv_cache_dissertation_fixed_v2/04_final/) and [validation checks](kv_cache_dissertation_fixed_v2/04_final/tables/final_validation_checks_v2.csv). No training is needed to inspect them.

For a fresh run, follow the [execution guide](REPRODUCIBILITY.md) for dependencies, dataset access, folder paths and checkpoint transfers. The simulations run on CPU. **Run Notebook 4 last.**

| Notebook | Environment | Purpose |
|---|---|---|
| [1 · Fixed policies](Notebook_1.ipynb) | Google Colab | Build the request streams and evaluate the fixed baselines |
| [2 · Rule controller](Notebook_2.ipynb) | Google Colab | Replay the rule controller and record switches and timing |
| [3 · Learned controllers](Notebook_3.ipynb) | Local Jupyter | Generate features, train models and compare decisions with hindsight |
| [5 · Extended WildChat](Notebook_5.ipynb) | Local Jupyter | Reuse the frozen models from Notebook 3 on the longer sequence |
| [4 · Reporting](Notebook_4.ipynb) | Google Colab | Check the collected outputs, calculate rankings and generate report figures |

The Colab notebooks use `/content/drive/MyDrive/kv_cache_dissertation_fixed_v2`. The local notebooks use `~/Downloads/kv_cache_dissertation_fixed_v2_local`. Transfer the required outputs from Notebooks 3 and 5 to Drive before aggregation. The [experiment archive](kv_cache_dissertation_fixed_v2/) preserves the original directory structure.

## Dissertation versions and citation

Use the [83-page dissertation](Dev_Srivastava_Dissertation.pdf) for citation. Its primary results agree with Notebook 4 and the saved CSV tables. The [82-page report PDF](report/main.pdf) contains some different ranks, including 13.875 for histogram gradient boosting. Both PDFs are available for comparison.

> Srivastava, Dev (2026). *Adaptive KV-Cache Policy Selection for Conversational Large Language Model Workloads*. MSc Computer Science dissertation, Department of Computer Science, University of Warwick.
