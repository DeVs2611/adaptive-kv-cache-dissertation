# Adaptive KV-Cache Policy Selection · Interactive website

[![Visit interactive website](https://img.shields.io/badge/Visit_interactive_website-6744DF?style=for-the-badge&logo=githubpages&logoColor=white)](https://devs2611.github.io/adaptive-kv-cache-dissertation/)

**Dev Srivastava · MSc Computer Science · University of Warwick · September 2026**

I received a **Distinction** for my dissertation, *Adaptive KV-Cache Policy Selection for Conversational Large Language Model Workloads*. I built this site to show what happens when a language model runs out of cache space. Should it keep using the same eviction rule, or change rules as the conversation evolves?

This branch, `gh-pages`, contains the website source and the PDF served on the site. The [main branch](https://github.com/DeVs2611/adaptive-kv-cache-dissertation/tree/main) contains the research notebooks, experiment outputs and reproduction instructions.

## Explore the study

| Section | What to try |
| --- | --- |
| [Methodology](https://devs2611.github.io/adaptive-kv-cache-dissertation/#method) | Scroll through the animated blocks to see how six request streams feed into the policy comparison. |
| [Policy comparison](https://devs2611.github.io/adaptive-kv-cache-dissertation/#comparison) | Choose a fixed policy and an adaptive controller. Play a recorded run or drag the slider to inspect a particular request. |
| [Cache simulator](https://devs2611.github.io/adaptive-kv-cache-dissertation/#simulator) | Switch between FIFO, LRU and LFU. Change the cache size and step through the same 12 requests to see which blocks survive. |
| [Results explorer](https://devs2611.github.io/adaptive-kv-cache-dissertation/#results) | Filter by workload and capacity. Compare balanced rank, hit ratio, simulated latency and cache churn. |
| [Final report](https://devs2611.github.io/adaptive-kv-cache-dissertation/#report) | Read or download the [83-page dissertation](Dev_Srivastava_Dissertation.pdf) and copy the citation. |

**A good first experiment** is to select gradient boosting in the Zipf replay and move from request 150 to 151. The controller switches from FIFO to LFU while the fixed policy stays the same. Then select random forest. It keeps FIFO for the entire run, even though it can switch.

## Where the numbers come from

The policy comparison replays decisions from the [rule controller log](https://github.com/DeVs2611/adaptive-kv-cache-dissertation/blob/main/results-and-figures/02_rule/outputs/rule_controller_decisions_v2.csv) and [learned controller log](https://github.com/DeVs2611/adaptive-kv-cache-dissertation/blob/main/results-and-figures/03_ml/ml_controller_decisions_v2.csv). The small cache simulator uses an illustrative sequence that runs entirely in the browser.

The results explorer keeps two experiments separate.

- **[216 primary runs](https://github.com/DeVs2611/adaptive-kv-cache-dissertation/blob/main/results-and-figures/04_final/tables/final_comparative_results_v2.csv)** cover nine methods, six streams and four cache capacities. Gradient boosting led on mean balanced rank, while fixed Utility achieved the highest mean hit ratio.
- **[32 extended WildChat runs](https://github.com/DeVs2611/adaptive-kv-cache-dissertation/blob/main/results-and-figures/04_final/wildchat_expanded_supplementary/tables/wildchat_expanded_report_capacity_results_v2.csv)** compare eight methods on 1,000 additional requests at four capacities. Fixed LRU led overall.

All results are available to explore without training a model. To rerun the research, see the [notebooks](https://github.com/DeVs2611/adaptive-kv-cache-dissertation/tree/main/Notebooks) and [reproduction guide](https://github.com/DeVs2611/adaptive-kv-cache-dissertation/blob/main/REPRODUCIBILITY.md).

## Run the website locally

The site uses HTML, CSS, JavaScript and SVG. No package installation or build step is required. With Git and Python 3 installed, run the following commands.

```bash
git clone --branch gh-pages --single-branch https://github.com/DeVs2611/adaptive-kv-cache-dissertation.git dissertation-site
cd dissertation-site
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local website](http://127.0.0.1:8000/) in your browser. Refresh after editing a file. Press Ctrl+C in the terminal to stop the server.

## Website source

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Page content, navigation, interactive controls and report links |
| [style.css](style.css) | Colour palette, typography, responsive layouts, animations and reduced-motion styles |
| [app.js](app.js) | SVG cache illustration, scroll effects, simulator, results filters and citation controls |
| [comparison.js](comparison.js) and [comparison.css](comparison.css) | Explanations of the nine methods, recorded policy switches, playback and timeline styling |
| [runs.js](runs.js) | The 248 rows used by the results explorer |
| [assets/](assets/) and [favicon.ico](favicon.ico) | Site logo, browser icons and the locally hosted DM Sans font with its [licence](assets/OFL.txt) |
| [.nojekyll](.nojekyll) | Tells GitHub Pages to serve the static files directly |

## Update and publish

GitHub Pages publishes from the root of `gh-pages`. The website uses a snapshot of the research data. Changes on `main` do not automatically update the live charts, replays or PDF.

When updating [runs.js](runs.js), keep each row in this order.

```text
[workload, capacity, method, balanced rank, hit ratio, latency proxy, capacity-normalised churn]
```

Store hit ratios as fractions and use `extended` for the supplementary WildChat rows. In [comparison.js](comparison.js), each switch records the number of completed requests and the policy used next. For example, `[150, "LFU"]` means LFU starts at request 151.

Preview changes on desktop and mobile, check both replays and the results filters, and open the report. Commit the intended files on `gh-pages`, then publish with `git push origin gh-pages`. Follow the [deployment status](https://github.com/DeVs2611/adaptive-kv-cache-dissertation/actions) and verify the [live website](https://devs2611.github.io/adaptive-kv-cache-dissertation/).
