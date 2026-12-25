# conf-20261224-en-reve-load

Protocol: 764099c6a8fa6b6ae08a08da820382fd189bc6eac228cb82846068d5545e0558. 120/120 samples retained; 0 failures. Developer workstation measurements; see manifest for limitations.

Times in milliseconds. Every cell is a median of successful samples; failures remain explicit. No overall ranking.

| System | Profile/cache | Collector | n / failures | FCP | LCP | CLS | Card frame opportunity | Scripted INP |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| en-reve | desktop/cold | on | 30 / 0 | 404.0 | 404.0 | 0.0000 | 336.0 | — |
| en-reve | desktop/warm | on | 30 / 0 | 236.0 | 236.0 | 0.0000 | 205.1 | — |
| en-reve | mobile/warm | on | 30 / 0 | 1128.0 | 1128.0 | 0.0000 | 1196.2 | — |
| en-reve | mobile/cold | on | 30 / 0 | 1830.0 | 1830.0 | 0.0000 | 1808.0 | — |

Raw per-action timings, confidence intervals, native attribution, resources, failures and manifests accompany this report. Frame opportunity uses two requestAnimationFrame callbacks and does not prove pixels were presented. Scripted-session INP is not field INP. Resource transfer sizes of zero may mean cache or cross-origin restriction.
