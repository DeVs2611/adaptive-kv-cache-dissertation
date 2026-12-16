# Expanded WildChat supplementary robustness evaluation

The primary WildChat controller partition contains 75 requests, so it ends before the 100-request warm-up completes. The supplementary experiment uses the frozen Notebook 3 classifiers, without retraining or retuning, on a chronological 1,000-request WildChat sequence covering source indices 500 to 1499. It is request-disjoint from the original prepared first 500 requests, while one conversation session overlaps.

The same 69 predictors, 100-request warm-up, 10-request decision interval, 25-request oracle horizon, confidence/stability/cooldown controls, five fixed policies and four cache capacities were retained. The saved evidence contains 20 fixed-policy runs, 12 learned-controller runs, and 1,056 of 1,056 expected actual-state oracle decisions.

## Descriptive results

The lowest mean primary balanced rank is obtained by **Fixed LRU** (7.000). Capacity-level winners are:
- 500 blocks: Logistic Regression controller (primary balanced rank 4.00)
- 1000 blocks: Fixed LRU (primary balanced rank 4.00)
- 1500 blocks: Fixed LRU (primary balanced rank 4.00)
- 2000 blocks: Fixed FIFO; Fixed LRU; Histogram Gradient Boosting controller; Logistic Regression controller; Random Forest controller (primary balanced rank 12.00)

Operational controller behaviour is:
- HistGradientBoosting: 10 switches; maximum decision time 286.813 ms
- Multinomial Logistic Regression: 4 switches; maximum decision time 6.361 ms
- Random Forest: 0 switches; maximum decision time 33.656 ms

Actual-state oracle agreement is:
- HistGradientBoosting: actual-state label accuracy 63.9% over 352 decisions
- Multinomial Logistic Regression: actual-state label accuracy 64.8% over 352 decisions
- Random Forest: actual-state label accuracy 65.9% over 352 decisions

Primary and hit-plus-latency oracle labels agree for 100.0% of the 1,056 decisions. The maximum observed controller decision time is 286.813 ms; all saved decisions are below the one-second requirement.

## Interpretation and limitations

These results extend controller coverage beyond the short primary WildChat partition and show how the frozen controllers behave after warm-up on a longer real conversational sequence. They do not establish that adaptation generally outperforms a workload-matched fixed policy. The four capacity results reuse one request sequence and are not independent dataset replicates, so no inferential superiority claim is made. One conversation session overlaps the earlier prepared data despite zero request-level overlap. Simulator latency and churn remain analytical proxies rather than production measurements.

Recommended dissertation wording: The expanded-WildChat analysis is reported as a separate out-of-sample robustness check. It adds post-warm-up operational and actual-state oracle evidence while leaving the pre-specified 24-condition primary comparison unchanged.