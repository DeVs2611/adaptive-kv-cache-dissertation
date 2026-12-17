# Adaptive KV-Cache Policy Selection for Conversational Large Language Model Workloads

## Reproduction and Execution Guide

**MSc Computer Science Dissertation**  
**University of Warwick**  
**Dev Srivastava**  
**September 2026**

**Rerunning the experiments is optional.** All results are already saved in the [five notebooks](Notebooks/). You can also browse the [saved results and figures](results-and-figures/) without running any code.

This document explains how to reproduce the computational artefacts used in the dissertation. It records the execution platforms, fixed paths, data sources, checkpoint structure, transfer steps, expected outputs and validation conditions implemented by the five final notebooks. It does not require any change to notebook code or configuration.

## Execution Architecture

Notebooks 1, 2, 3 and 5 are computational experiment stages. They are not one simple sequential chain. Notebook 4 is the aggregation and reporting stage and must be run only after its required inputs have been collected in Google Drive.

```text
                    ┌─ Notebook 1 — Google Colab
                    │
                    ├─ Notebook 2 — Google Colab
Experiment stages ──┤
                    ├─ Notebook 3 — Local Jupyter
                    │
                    └─ Notebook 5 — Local Jupyter
                              │
                              │
                    Required outputs collected
                         in Google Drive
                              │
                              ▼
                    Notebook 4 — Google Colab
                    Final aggregation/reporting
```

The four experiment notebooks have distinct roles:

- [`Notebooks/Notebook_1.ipynb`](Notebooks/Notebook_1.ipynb) evaluates fixed policies in Google Colab and writes directly to Google Drive.
- [`Notebooks/Notebook_2.ipynb`](Notebooks/Notebook_2.ipynb) evaluates the rule controller in Google Colab and writes directly to Google Drive.
- [`Notebooks/Notebook_3.ipynb`](Notebooks/Notebook_3.ipynb) generates ML features, trains and evaluates models locally on the Mac. Its export bundle must be uploaded manually to Google Drive.
- [`Notebooks/Notebook_5.ipynb`](Notebooks/Notebook_5.ipynb) performs the supplementary expanded-WildChat experiment locally. Its required outputs and stream file must be uploaded manually to Google Drive.
- [`Notebooks/Notebook_4.ipynb`](Notebooks/Notebook_4.ipynb) reads the completed Drive artefacts, validates their provenance, and generates the final comparisons, statistics, tables and figures.

Notebook 5 is a separate experiment stage, but it has one local input dependency: it loads the frozen model pipelines and canonical WildChat identity created by Notebook 3. It does not depend on Notebook 1, Notebook 2 or Notebook 4. Notebook 1 and Notebook 2 do not depend on each other's result files.

## Final Notebook Inventory

All five notebooks are in the [Notebooks folder](Notebooks/). The paths below are relative to the repository root.

| Notebook | Platform | Role |
|---|---|---|
| [`Notebooks/Notebook_1.ipynb`](Notebooks/Notebook_1.ipynb) | Google Colab | Canonical workloads, fixed-policy development grid, held-out fixed-policy replay and fixed-policy figures |
| [`Notebooks/Notebook_2.ipynb`](Notebooks/Notebook_2.ipynb) | Google Colab | Rule-controller replay, decision logs, timing and FIFO100-to-Utility diagnostic schedule |
| [`Notebooks/Notebook_3.ipynb`](Notebooks/Notebook_3.ipynb) | Local Mac Jupyter | ML feature shards, model training, operational controllers and actual-state oracle evaluation |
| [`Notebooks/Notebook_4.ipynb`](Notebooks/Notebook_4.ipynb) | Google Colab | Final aggregation, statistical analysis, report tables, report figures and validation |
| [`Notebooks/Notebook_5.ipynb`](Notebooks/Notebook_5.ipynb) | Local Mac Jupyter | Supplementary 1,000-request WildChat evaluation using frozen Notebook 3 models |

Do not substitute older notebooks with similar names. The final files above contain the corrected V2 implementation and validation logic.

## Fixed Experimental Configuration

All five notebooks record or validate the following configuration:

| Setting | Value |
|---|---|
| Pipeline version | `technical_review_v2` |
| Core version | `standalone_kv_cache_core_v2_1` |
| Workload version | `branch_aware_prefix_v2` |
| Simulator version | `access_order_lru_keyed_importance_original_hit_updates_v2_1` |
| Metric version | `capacity_churn_v2` |
| Primary objective | `balanced_rank_primary_v2` |
| Feature schema | `ml_69_predictors_temporal_deltas_v2_1` |
| Execution mode | `normal` |
| Central seed | `5754121` |
| Development seeds | `5754121`, `5754122`, `5754123` |
| Held-out Zipf seeds | `5754141`, `5754142`, `5754143` |
| Capacities | `500`, `1000`, `1500`, `2000` blocks |
| Tokens per block | `4` |
| Policies | FIFO, LRU, LFU, Utility, H2O-inspired |

Do not change these constants. Notebook 4 checks version fields, configuration signatures, stream signatures, model signatures and the normal execution mode before accepting results.

## Software and Data Requirements

### Google Colab notebooks

Notebooks 1, 2 and 4 require:

- a Google account with Google Drive access;
- a Colab runtime with internet access;
- sufficient Drive space for canonical streams, checkpoints, CSV files and figures; and
- Python packages used by the notebooks.

The setup cells install a missing package only when necessary. Across the Colab stages the external packages are `datasets`, `numpy`, `pandas`, `matplotlib`, `scipy`, `scikit-learn` and `joblib`. Notebook 4 directly requires `scipy` and `scikit-learn` in addition to the standard Colab data-science stack.

The simulation is primarily Python and CPU bound. A GPU is not required and will not substantially accelerate the cache replay loops. A high-memory CPU runtime is more useful than a GPU runtime if Colab offers that choice.

### Local Mac notebooks

Notebooks 3 and 5 use this fixed local root:

```text
~/Downloads/kv_cache_dissertation_fixed_v2_local
```

Do not change this path. Notebook 5 expects Notebook 3's model checkpoints and canonical streams under the same root.

From the root of your local repository, run these commands to create the environment and launch Jupyter:

```bash
python3 -m venv ~/Downloads/kv-cache-venv
source ~/Downloads/kv-cache-venv/bin/activate
python -m pip install --upgrade pip
python -m pip install jupyter numpy pandas matplotlib scipy scikit-learn joblib datasets
jupyter notebook
```

Open [`Notebooks/Notebook_3.ipynb`](Notebooks/Notebook_3.ipynb) or [`Notebooks/Notebook_5.ipynb`](Notebooks/Notebook_5.ipynb) from Jupyter. Keep the machine connected to power, retain ample free disk space, and avoid running other memory-intensive workloads. The saved Notebook 3 run used approximately 357 MB for oracle snapshots alone; total checkpoint storage is larger.

### External datasets

When no validated canonical checkpoint is available, the notebooks stream data from Hugging Face:

| Dataset | Split | Source rows read | Use |
|---|---:|---:|---|
| `OpenAssistant/oasst1` | `train` | up to 5,000 | Branch-aware OASST1 conversation requests |
| `allenai/WildChat` | `train` | up to 3,000 | Original 500 prepared WildChat requests |
| `allenai/WildChat` | `train` | up to 5,000 in Notebook 5 | Reconstruct the original first 500 and select prepared indices `[500:1500]` |

Internet and DNS access to `huggingface.co` are required for a first build. A Hugging Face token is optional but can reduce unauthenticated rate-limit warnings. Existing validated canonical CSVs are reused without downloading the datasets again.

## Storage Layout

The [results-and-figures folder](results-and-figures/) contains a snapshot of the experiment outputs. To check the reported rankings, compare the [216 individual runs](results-and-figures/04_final/tables/final_comparative_results_v2.csv) with the [nine method averages](results-and-figures/04_final/tables/primary_method_summary_v2.csv). The [extended WildChat results](results-and-figures/04_final/wildchat_expanded_supplementary/) are separate from this comparison.

For a fresh run, keep the working paths shown below. The notebooks write to Google Drive and your local Downloads folder. You can leave the repository copy in place.

### Google Drive

Notebooks 1, 2 and 4 use the following path exactly:

```text
/content/drive/MyDrive/kv_cache_dissertation_fixed_v2
```

After all experiment outputs have been collected, the relevant Drive structure is:

```text
kv_cache_dissertation_fixed_v2/
├── canonical_streams/
│   ├── canonical_stream_manifest__<signature>.csv
│   └── streams/
├── 01_fixed/
│   ├── run_configuration_v2.json
│   ├── grid_shards/
│   ├── final_shards/
│   ├── outputs/
│   └── figures/
├── 02_rule/
│   ├── run_configuration_v2.json
│   ├── condition_checkpoints/
│   ├── schedule_checkpoints/
│   └── outputs/
├── 03_ml/
│   ├── run_configuration_v2.json
│   ├── required ML CSV files
│   └── optionally 03_ml_v2_csv_bundle.zip
├── 05_wildchat_expanded/
│   ├── outputs/
│   ├── streams/
│   └── manifests/
└── 04_final/
    ├── tables/
    ├── figures/
    └── wildchat_expanded_supplementary/
```

### Local Mac

Notebook 3 creates:

```text
~/Downloads/kv_cache_dissertation_fixed_v2_local/
├── canonical_streams/
├── feature_shards/
├── model_checkpoints/
├── controller_checkpoints/
├── oracle_state_snapshots/
├── oracle_checkpoints/
├── oracle_decision_checkpoints/
├── models/
├── outputs/
├── manifests/
├── upload_to_google_drive/
└── 03_ml_v2_csv_bundle.zip
```

Notebook 5 creates its own namespace below that root:

```text
~/Downloads/kv_cache_dissertation_fixed_v2_local/05_wildchat_expanded/
├── streams/
├── fixed_policy_checkpoints/
├── operational_checkpoints/
├── state_snapshots/
├── oracle_checkpoints/
├── oracle_decision_checkpoints/
├── outputs/
├── figures/
└── manifests/
```

## Canonical Workloads

Notebook 1, Notebook 2 and Notebook 3 each contain the workload-building code. Notebook 1 and Notebook 2 build or reuse the shared Drive canonical namespace. Notebook 3 builds or reuses the equivalent local namespace. Deterministic request signatures allow Notebook 4 to verify that fixed, rule and ML stages used the same final streams.

The canonical set contains:

- five 1,000-request Zipf training streams;
- two 1,000-request Zipf validation streams;
- three 1,000-request held-out Zipf streams;
- OASST1 partitions of 700 training, 150 validation and 150 test requests;
- WildChat partitions of 350 training, 75 validation and 75 test requests; and
- one 425-request phase-change test stream.

The final primary comparison uses six streams: the three held-out Zipf streams, `oasst1_test`, `wildchat_test` and `phase_change_test`. Four capacities produce 24 matched stream-capacity conditions.

If Notebook 1 and Notebook 2 are launched independently against an already populated Drive root, both validate and reuse the same canonical files. On a completely empty Drive root, allowing one canonical build to finish before another process writes the same shared directory avoids redundant simultaneous dataset downloads. This is storage coordination, not a dependency between their experiments.

## Notebook 1: Fixed-Policy Experiments

### Platform and paths

- Notebook: [`Notebooks/Notebook_1.ipynb`](Notebooks/Notebook_1.ipynb)
- Platform: Google Colab
- Root: `/content/drive/MyDrive/kv_cache_dissertation_fixed_v2`
- Stage root: `01_fixed/`
- Checkpoints: `01_fixed/grid_shards/` and `01_fixed/final_shards/`
- Results: `01_fixed/outputs/`
- Figures: `01_fixed/figures/`

### Work performed

Notebook 1 builds or validates the canonical streams, runs fast core checks, and evaluates all five fixed policies. The development grid contains:

```text
2 arrival modes × 2 popularity modes × 2 prompt modes
× 4 capacities × 3 seeds × 5 policies = 480 tasks
```

Each development task uses 200 requests. The held-out replay contains:

```text
6 final streams × 4 capacities × 5 policies = 120 tasks
```

Run all cells from top to bottom. Existing valid task shards are loaded; only missing or rejected tasks are recomputed.

### Principal outputs

`01_fixed/outputs/` contains:

- `fixed_policy_development_grid_v2.csv`
- `fixed_policy_exact_results_v2.csv`
- `fixed_policy_condition_ranks_v2.csv`
- `evaluation_stream_manifest_v2.csv`
- `fixed_stage_summary_v2.json`

The stage root also contains `run_configuration_v2.json`. Sixteen fixed-policy figures are saved under `01_fixed/figures/`: four metrics for each of Zipf, OASST1, WildChat and phase change.

### Completion checks

The notebook must finish with 480 validated development rows and 120 unique held-out rows. It checks required columns, finite metrics, stream signatures and the filled-cache eviction identity. `fixed_stage_summary_v2.json` records how many tasks were loaded, computed or historically rejected.

## Notebook 2: Rule Controller

### Platform and paths

- Notebook: [`Notebooks/Notebook_2.ipynb`](Notebooks/Notebook_2.ipynb)
- Platform: Google Colab
- Root: `/content/drive/MyDrive/kv_cache_dissertation_fixed_v2`
- Stage root: `02_rule/`
- Rule checkpoints: `02_rule/condition_checkpoints/`
- Diagnostic checkpoints: `02_rule/schedule_checkpoints/`
- Results: `02_rule/outputs/`

### Work performed

Notebook 2 builds or validates the canonical streams independently of Notebook 1. It evaluates the rule controller over the same six final streams and four capacities, giving 24 rule conditions. It also evaluates the fixed FIFO-for-100-requests then Utility diagnostic schedule over 24 conditions.

The controller reviews windows of up to 100 requests, starts with FIFO, retains the cache when the selected policy changes, and records decisions and timing separately from request-processing time.

The implemented rule constants are:

| Constant | Value |
|---|---:|
| Review-window size | 100 requests |
| Hit-ratio drop limit | 0.05 |
| Relative metric-rise limit | 0.10 |
| Workload-change limit | 0.20 |
| Absolute reuse-change limit | 0.10 |
| Baseline update weight | 0.30 |
| Maximum decision time | 1,000 ms |

These are implementation settings, not parameters estimated by Notebook 4. Reproduction therefore requires leaving them unchanged.

### Principal outputs

`02_rule/outputs/` contains:

- `rule_controller_summary_v2.csv`
- `rule_controller_windows_v2.csv`
- `rule_controller_decisions_v2.csv`
- `rule_controller_timing_v2.csv`
- `fifo100_utility_schedule_summary_v2.csv`
- `fifo100_utility_schedule_decisions_v2.csv`
- `evaluation_stream_manifest_v2.csv`
- `rule_stage_summary_v2.json`

The stage root also contains `run_configuration_v2.json`.

### Completion checks

The final summaries must contain 24 rule conditions and 24 diagnostic-schedule conditions. Every recorded controller decision must remain below the 1,000 ms requirement. The stage summary reports checkpoint reuse and historical rejections.

## Notebook 3: ML Controllers

### Platform and paths

- Notebook: [`Notebooks/Notebook_3.ipynb`](Notebooks/Notebook_3.ipynb)
- Platform: local Jupyter Notebook on the Mac
- Root: `~/Downloads/kv_cache_dissertation_fixed_v2_local`
- Feature checkpoints: `feature_shards/`
- Model checkpoints: `model_checkpoints/`
- Operational checkpoints: `controller_checkpoints/`
- Oracle snapshots: `oracle_state_snapshots/`
- Oracle checkpoints: `oracle_checkpoints/` and `oracle_decision_checkpoints/`
- Results: `outputs/`
- Transfer directory: `upload_to_google_drive/`

Notebook 3 does not read Notebook 1 or Notebook 2 result CSVs. It constructs or reuses a local canonical workload set and later exports signed manifests so Notebook 4 can compare its streams with the Colab stages.

### Work performed

The notebook performs four expensive operations:

1. It creates 320 validated feature shards by replaying five candidate policies over the configured workload, capacity and active-policy tasks.
2. It aggregates 19,340 feature rows using the 69-predictor V2.1 schema.
3. It trains and validates Multinomial Logistic Regression, Random Forest and HistGradientBoosting sequentially with one model worker.
4. It evaluates three operational controllers over 72 model-stream-capacity conditions and computes resumable actual-state oracle evidence.

The controller configuration is fixed at a 100-request warm-up, 10-request decision interval, 25-request oracle horizon, 0.70 confidence threshold, two stable reviews and a 20-request cooldown.

Feature generation and model fitting both use one worker. Each model receives 69 predictors: capacity, five one-hot active-policy indicators, 13 base measurements over rolling widths of 25, 50 and 100 requests, and temporal deltas for eight of those measurements over the same widths. The base measurements cover occupancy, working-set pressure, cache hits, recomputation, eviction, capacity-normalised churn, returning sessions and requests, popularity concentration, arrival variability, context length, new blocks and importance concentration.

The three fixed model specifications are:

| Model | Implemented settings |
|---|---|
| Multinomial Logistic Regression | Median imputation, standard scaling, `lbfgs`, `max_iter=2000`, seed `5754121` |
| Random Forest | Median imputation, 200 estimators, balanced class weights, one worker, seed `5754121` |
| HistGradientBoosting | Median imputation, `max_iter=150`, seed `5754121` |

Validation selection ranks the fitted models using the saved validation metrics; Notebook 5 subsequently loads the frozen pipelines rather than selecting them again.

Run all cells from top to bottom. Long cells print progress and use atomic, signature-checked checkpoints. Interrupting a run should not require completed tasks to be repeated.

### Principal outputs

`outputs/` and `upload_to_google_drive/` contain:

- `ml_features_v2.csv`
- `ml_feature_task_audit_v2.csv`
- `ml_feature_split_summary_v2.csv`
- `ml_validation_metrics_v2.csv`
- `ml_selected_model_v2.csv`
- `ml_model_signatures_v2.csv`
- `ml_controller_summary_v2.csv`
- `ml_controller_decisions_v2.csv`
- `oracle_state_manifest_v2.csv`
- `ml_actual_state_oracle_log_v2.csv`
- `ml_actual_state_oracle_quality_v2.csv`
- `ml_oracle_resume_coverage_v2.csv`
- `ml_primary_sensitivity_label_agreement_v2.csv`
- `evaluation_stream_manifest_v2.csv`
- `ml_stage_summary_v2.json`
- `run_configuration_v2.json`

The notebook also creates:

```text
~/Downloads/kv_cache_dissertation_fixed_v2_local/03_ml_v2_csv_bundle.zip
```

The `.joblib` model pipelines remain in `model_checkpoints/` for Notebook 5. Notebook 4 needs the signed CSV and JSON evidence, not the model files.

### Completion checks

Confirm that the final cells report:

- zero current required feature-task failures;
- all three models trained or loaded from valid checkpoints;
- 72 operational conditions;
- complete oracle coverage for every eligible condition;
- exactly 69 predictors in every model signature; and
- creation of the upload directory and ZIP bundle.

Historical rejected artefacts are audit records. They do not constitute a current task failure when one valid final shard has complete decision-index and schema coverage.

## Transfer Notebook 3 Outputs to Google Drive

Do this only after Notebook 3 completes its final validation.

Target directory:

```text
MyDrive/kv_cache_dissertation_fixed_v2/03_ml/
```

Use one consistent transfer method:

1. Upload the contents of `~/Downloads/kv_cache_dissertation_fixed_v2_local/upload_to_google_drive/` directly into the target directory; or
2. Upload `03_ml_v2_csv_bundle.zip` into the target directory.

Notebook 4 first looks for the required CSVs at `03_ml/` or `03_ml/outputs/`. If `ml_controller_summary_v2.csv` is absent but `03_ml_v2_csv_bundle.zip` exists, it extracts the bundle temporarily inside Colab. Do not mix files from different Notebook 3 runs.

## Notebook 5: Expanded WildChat

### Platform and local dependency

- Notebook: [`Notebooks/Notebook_5.ipynb`](Notebooks/Notebook_5.ipynb)
- Platform: local Jupyter Notebook on the Mac
- Root: `~/Downloads/kv_cache_dissertation_fixed_v2_local/05_wildchat_expanded`
- Read-only input root: `~/Downloads/kv_cache_dissertation_fixed_v2_local`

Notebook 5 requires a completed local Notebook 3 run. Before starting it, the following Notebook 3 inputs must still exist:

- `model_checkpoints/` containing exactly one valid checkpoint for each model;
- `outputs/ml_model_signatures_v2.csv`;
- `outputs/ml_validation_metrics_v2.csv`; and
- `canonical_streams/` containing the validated original 500 WildChat requests.

Notebook 5 verifies model types, hyperparameters, signatures, 69-feature compatibility and checkpoint hashes. It loads the pipelines read-only and does not retrain, reselect or tune them.

### Work performed

The notebook reads up to 5,000 WildChat source rows, reconstructs the same original first 500 prepared requests, then selects the next 1,000 prepared requests at indices `[500:1500]`. The supplementary stream is saved as `wildchat_expanded_unseen_1000_v2`.

It evaluates:

- 5 fixed policies × 4 capacities = 20 fixed-policy conditions;
- 3 frozen ML controllers × 4 capacities = 12 operational conditions; and
- 88 eligible actual-state oracle decisions per model-capacity condition, or 1,056 decisions in total.

### Principal outputs

`05_wildchat_expanded/outputs/` contains:

- `wildchat_expanded_stream_manifest_v2.csv`
- `wildchat_expanded_audit_v2.csv`
- `wildchat_expanded_preflight_checks_v2.csv`
- `frozen_notebook3_model_manifest_v2.csv`
- `wildchat_expanded_fixed_policy_results_v2.csv`
- `wildchat_expanded_ml_controller_summary_v2.csv`
- `wildchat_expanded_ml_controller_decisions_v2.csv`
- `wildchat_expanded_oracle_state_manifest_v2.csv`
- `wildchat_expanded_actual_state_oracle_log_v2.csv`
- `wildchat_expanded_actual_state_oracle_quality_v2.csv`
- `wildchat_expanded_oracle_resume_coverage_v2.csv`
- `wildchat_expanded_method_comparison_v2.csv`
- `wildchat_expanded_method_summary_v2.csv`
- `wildchat_expanded_policy_use_v2.csv`
- `wildchat_expanded_oracle_confusion_v2.csv`
- `wildchat_expanded_validation_v2.csv`

The selected request stream is stored at:

```text
05_wildchat_expanded/streams/wildchat_expanded_unseen_1000_v2.csv
```

The notebook also writes four figures, manifests and `WILDCHAT_EXPANDED_REPORT_NOTES.md`.

### Completion checks

The final validation requires 1,000 chronological, unique requests; zero request-ID overlap with the original first 500; three unchanged frozen models; 20 fixed conditions; 12 ML conditions; complete oracle coverage; finite metrics; four figures; and unchanged Notebook 3 model-file hashes.

## Transfer Notebook 5 Outputs to Google Drive

After Notebook 5 passes its final checks, create or populate:

```text
MyDrive/kv_cache_dissertation_fixed_v2/05_wildchat_expanded/
```

Preserve these subdirectories during upload:

```text
05_wildchat_expanded/
├── outputs/
├── streams/
└── manifests/
```

At minimum, upload all CSVs from `outputs/`, the stream CSV from `streams/`, and the manifest files from `manifests/`. Notebook 4 does not require the large local state snapshots, policy checkpoints, oracle checkpoints or Notebook 5 figures; it regenerates report-ready supplementary tables and figures from the uploaded evidence.

## Notebook 4: Final Aggregation and Reporting

### Platform and paths

- Notebook: [`Notebooks/Notebook_4.ipynb`](Notebooks/Notebook_4.ipynb)
- Platform: Google Colab
- Input root: `/content/drive/MyDrive/kv_cache_dissertation_fixed_v2`
- Final root: `04_final/`
- Tables: `04_final/tables/`
- Figures: `04_final/figures/`
- Supplementary report: `04_final/wildchat_expanded_supplementary/`

Notebook 4 does not rerun fixed policies, the rule controller, feature generation, model training or expanded-WildChat controllers. It reads saved evidence, recomputes reporting ranks and statistics, produces figures, and validates that every accepted input belongs to the corrected V2 configuration.

### Do not start Notebook 4 until

- Notebook 1 outputs and `run_configuration_v2.json` exist under `01_fixed/`;
- Notebook 2 outputs and `run_configuration_v2.json` exist under `02_rule/`;
- Notebook 3's export files or ZIP bundle exist under `03_ml/`;
- Notebook 5 outputs, stream and manifests exist under `05_wildchat_expanded/`; and
- the Drive `canonical_streams/` namespace contains every final stream referenced by the fixed-stage manifest.

### Required primary inputs

Notebook 4 accepts stage CSVs either directly in the stage root or in its `outputs/` directory.

Fixed stage:

- `fixed_policy_exact_results_v2.csv`
- `fixed_policy_condition_ranks_v2.csv`
- `evaluation_stream_manifest_v2.csv`
- `run_configuration_v2.json` at the `01_fixed/` root

Rule stage:

- `rule_controller_summary_v2.csv`
- `rule_controller_windows_v2.csv`
- `rule_controller_decisions_v2.csv`
- `fifo100_utility_schedule_summary_v2.csv`
- `evaluation_stream_manifest_v2.csv`
- `run_configuration_v2.json` at the `02_rule/` root

ML stage:

- `ml_validation_metrics_v2.csv`
- `ml_selected_model_v2.csv`
- `ml_model_signatures_v2.csv`
- `ml_controller_summary_v2.csv`
- `ml_controller_decisions_v2.csv`
- `oracle_state_manifest_v2.csv`
- `ml_actual_state_oracle_log_v2.csv`
- `ml_actual_state_oracle_quality_v2.csv`
- `ml_oracle_resume_coverage_v2.csv`
- `ml_primary_sensitivity_label_agreement_v2.csv`
- `evaluation_stream_manifest_v2.csv`
- `run_configuration_v2.json` at the `03_ml/` root or inside the ML ZIP bundle

### Required supplementary inputs

Notebook 4 requires these Notebook 5 outputs:

- `wildchat_expanded_stream_manifest_v2.csv`
- `wildchat_expanded_fixed_policy_results_v2.csv`
- `wildchat_expanded_ml_controller_summary_v2.csv`
- `wildchat_expanded_ml_controller_decisions_v2.csv`
- `wildchat_expanded_actual_state_oracle_log_v2.csv`
- `wildchat_expanded_actual_state_oracle_quality_v2.csv`
- `wildchat_expanded_oracle_resume_coverage_v2.csv`
- `wildchat_expanded_method_comparison_v2.csv`
- `wildchat_expanded_method_summary_v2.csv`
- `wildchat_expanded_policy_use_v2.csv`
- `wildchat_expanded_validation_v2.csv`
- `streams/wildchat_expanded_unseen_1000_v2.csv`

`frozen_notebook3_model_manifest_v2.csv` should also be uploaded so model signatures can be checked directly. If it is absent, Notebook 4 falls back to the unique model signatures recorded in the supplementary controller summary.

### Running Notebook 4

1. Open [`Notebooks/Notebook_4.ipynb`](Notebooks/Notebook_4.ipynb) in Google Colab.
2. Connect the runtime and allow Google Drive mounting.
3. Confirm that the printed root is `/content/drive/MyDrive/kv_cache_dissertation_fixed_v2`.
4. Run all cells from top to bottom.
5. Stop if the notebook reports a missing file, incompatible signature, incomplete oracle condition or failed validation. Do not bypass the check.
6. Confirm that both primary and supplementary final validation tables contain only passing rows.

## Final Outputs

Notebook 4 writes the primary results to `04_final/tables/` and `04_final/figures/` in Google Drive. The repository includes the [saved tables](results-and-figures/04_final/tables/), [figures](results-and-figures/04_final/figures/) and [validation checks](results-and-figures/04_final/tables/final_validation_checks_v2.csv).

Principal primary tables include:

- `final_comparative_results_v2.csv`
- `primary_method_summary_v2.csv`
- `hit_latency_sensitivity_method_summary_v2.csv`
- `objective_winner_comparison_v2.csv`
- `objective_rank_agreement_v2.csv`
- `final_fixed_policy_ranks_v2.csv`
- `fixed_policy_real_zipf_rank_agreement_v2.csv`
- `fixed_policy_real_zipf_effect_sizes_v2.csv`
- `zipf_vs_real_workload_statistics_v2.csv`
- `canonical_workload_descriptive_statistics_v2.csv`
- `canonical_arrival_statistics_v2.csv`
- `actual_state_online_oracle_summary_v2.csv`
- `ml_model_operational_comparison_v2.csv`
- `rule_vs_fifo100_utility_diagnostic_v2.csv`
- `adaptive_regret_primary_v2.csv`
- `adaptive_regret_primary_summary_v2.csv`
- `stage_stream_equivalence_v2.csv`
- `stage_coverage_checks_v2.csv`
- `final_validation_checks_v2.csv`

The primary figure directory contains thirteen report figures, including the primary ranking, hit-plus-latency sensitivity ranking, objective agreement, arrival ECDF, workload effect sizes, ML validation, ML operational ranking, actual-state oracle accuracy, rule diagnostic, eviction exposure, fixed-policy capacity effects, rule-controller behaviour and adaptive regret.

Supplementary report tables and four report figures are written under:

```text
04_final/wildchat_expanded_supplementary/
```

Notebook 4 keeps the 24-condition primary comparison separate from the expanded-WildChat robustness analysis.

## Checkpoint and Resume Behaviour

The experiment notebooks use atomic writes and signature-aware checkpoints. A task is reused only when its configuration, request stream, task metadata, expected coverage and schema pass current validation.

- Notebook 1 checkpoints individual development-grid and held-out policy tasks.
- Notebook 2 checkpoints each rule condition and each diagnostic schedule condition.
- Notebook 3 checkpoints feature tasks, individual trained models, operational conditions, state snapshots, oracle conditions and individual oracle decisions.
- Notebook 5 checkpoints fixed-policy conditions, frozen-controller conditions, state snapshots and oracle work.

Rerunning a notebook from the beginning is the intended resume procedure. Valid completed work is loaded; missing work is computed. Incompatible historical artefacts are preserved and reported as rejected audit records. Do not manually rename a checkpoint to make it appear current, merge checkpoint directories from different configurations, or delete `SUCCESS.json` metadata while expecting reuse.

## Validation Performed by Notebook 4

Notebook 4 checks, among other conditions:

- all three primary stage run configurations have the expected versions and signatures;
- fixed, rule and ML manifests describe the same six final streams;
- request counts and request signatures agree exactly;
- fixed coverage is `6 × 4 × 5 = 120` rows;
- rule and diagnostic coverage are 24 rows each;
- ML coverage is `3 × 6 × 4 = 72` rows;
- all required metrics are finite;
- every model records 69 predictors;
- actual-state oracle snapshots and decisions have complete eligible coverage;
- final ranking uses average tie handling;
- request-level arrival samples use `N - 1` intervals;
- the primary comparison still contains exactly 24 conditions after supplementary analysis;
- expanded WildChat contains 20 fixed and 12 ML rows;
- all 1,056 supplementary oracle decisions are present;
- Notebook 5 model signatures match Notebook 3; and
- every expected table and figure exists with a valid file format.

## Troubleshooting

### Hugging Face DNS or connection failure

If `huggingface.co` cannot be resolved, the notebook cannot build a missing real-data workload. Restore internet and DNS access, then rerun the same cell. Do not replace the real trace with synthetic rows. If a validated canonical checkpoint already exists, rerunning should reuse it without another download.

### Notebook 4 reports missing ML files

Confirm that `03_ml_v2_csv_bundle.zip` or the full contents of `upload_to_google_drive/` are present directly under:

```text
MyDrive/kv_cache_dissertation_fixed_v2/03_ml/
```

The bundle must contain `run_configuration_v2.json` as well as the CSV files.

### Notebook 5 cannot find frozen models

Notebook 5 must run on the same local Mac root used by Notebook 3. Confirm that `model_checkpoints/`, `outputs/ml_model_signatures_v2.csv`, `outputs/ml_validation_metrics_v2.csv` and `canonical_streams/` remain under `~/Downloads/kv_cache_dissertation_fixed_v2_local/`.

### A signature validation fails

Do not disable the check. A failure normally means that outputs from different notebook versions, seeds, modes or request streams have been mixed. Use one complete corrected V2 run for each stage and place it in the expected namespace.

### The local kernel stops during Notebook 3 or Notebook 5

Restart Jupyter, reopen the same notebook and run from the beginning. The checkpoint code should reload completed tasks. Do not remove valid feature shards, model checkpoints, state snapshots or oracle decision files. Close other large applications and retain the one-worker settings already recorded in the notebook.

### Notebook 4 finds stale files and a ZIP bundle

Notebook 4 prefers directly visible ML CSVs when `ml_controller_summary_v2.csv` exists. Keep one internally consistent set of root files, or use the ZIP-bundle route in a clean `03_ml/` stage directory. Do not combine files from separate ML runs.

## Reproduction Checklist

- [ ] Use the exact five notebook filenames listed above.
- [ ] Leave all paths, seeds, versions, capacities and policy settings unchanged.
- [ ] Run [`Notebooks/Notebook_1.ipynb`](Notebooks/Notebook_1.ipynb) in Google Colab and confirm its final checks.
- [ ] Run [`Notebooks/Notebook_2.ipynb`](Notebooks/Notebook_2.ipynb) in Google Colab and confirm its final checks.
- [ ] Run [`Notebooks/Notebook_3.ipynb`](Notebooks/Notebook_3.ipynb) in local Jupyter and confirm the export bundle.
- [ ] Run [`Notebooks/Notebook_5.ipynb`](Notebooks/Notebook_5.ipynb) in local Jupyter after Notebook 3's frozen models are available.
- [ ] Upload Notebook 3 outputs to `MyDrive/kv_cache_dissertation_fixed_v2/03_ml/`.
- [ ] Upload Notebook 5 outputs, stream and manifests to `MyDrive/kv_cache_dissertation_fixed_v2/05_wildchat_expanded/`.
- [ ] Confirm that Drive contains the canonical streams and completed `01_fixed/` and `02_rule/` stages.
- [ ] Run [`Notebooks/Notebook_4.ipynb`](Notebooks/Notebook_4.ipynb) in Google Colab only after the aggregation barrier is satisfied.
- [ ] Confirm that primary and supplementary validation tables contain no failed checks.
- [ ] Retain the primary 24-condition analysis separately from expanded WildChat.

## What Must Not Be Changed

For an exact reproduction, do not modify notebook cells, path constants, request limits, seeds, capacities, policies, feature definitions, model hyperparameters, controller thresholds, checkpoint signatures, metric formulas or execution mode. Do not replace missing evidence with hand-written CSV rows, combine outputs from incompatible runs, or treat Notebook 4 as an experiment notebook. It is the final validator and report generator for the independently produced stage artefacts.
