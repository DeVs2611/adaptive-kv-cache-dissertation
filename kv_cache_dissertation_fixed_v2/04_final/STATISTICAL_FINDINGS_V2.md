# Statistical findings generated from V2 outputs

Within the tested streams, the primary objective gives the lowest mean rank to
**HistGradientBoosting Controller**, while the hit-plus-latency sensitivity objective gives the lowest
mean rank to **HistGradientBoosting Controller**. The condition winner agrees for
100.0% of the 24 shared stream-capacity conditions. This difference
must be read with the rank-redundancy table: when hit, recomputation and churn orderings
coincide, the primary score gives miss ordering three ordinal contributions.

The largest observed Zipf-to-real workload effects were: OASST1 prompt_len (large, delta=0.557); WildChat session_popularity_share (large, delta=-0.481); WildChat inter_arrival_seconds (medium, delta=0.446); OASST1 session_popularity_share (small, delta=-0.306). Direction,
adjusted p-values and sample counts are retained in
`zipf_vs_real_workload_statistics_v2.csv`; a small adjusted p-value is not treated as
practical importance without the effect size. Arrival results use replay-request
intervals reconstructed from final canonical timestamps, including zero intervals.

The validation-selected ML model is **HistGradientBoosting**. Its
validation score is kept separate from held-out operational ranking and from genuine
actual-state oracle agreement. The latter replays five candidate policies from each
live cache state with a complete 25-request horizon. WildChat contributes no such
decision because its 75 requests do not reach the 100-request warm-up.

Under the exploratory condition-level paired analysis, adjusted p-values remain nominal:
capacities reuse streams, the conditions are dependent, and the phase-change trace shares
component requests. The simulator metrics are proxies rather than production latency or
server-arrival measurements. Results therefore support conclusions only within the
tested V2 workloads, capacities and controller settings.