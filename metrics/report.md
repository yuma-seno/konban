# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,797 | 1.9% | 71 | 1,848 | 3 | 18.1 |
| Last 30 days | 2,109 | 3% | 72 | 2,070 | 3 | 18.3 |
| Last year | 2,109 | 3% | 72 | 2,070 | 3 | 18.3 |
| All time | 2,109 | 3% | 72 | 2,070 | 3 | 18.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,046 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

181 sessions.

**Ran to an end without a report:** 43 of 176 sessions whose last run the core recorded as `completed` — 24.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**324,456,721 tokens** over 210 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 209 of 210 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,707,772 | 10,453,945 | 11,126,683 | 324,456,721 |
| messages per session | 126 | 219 | 388 | 473 | 23,731 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 64 | 35.4% |
| `engineer` | 55 | 30.4% |
| `atomaton` | 53 | 29.3% |
| `designer` | 8 | 4.4% |
| `architect` | 1 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,304 | 109 | 81 | 3.3% |
| `read` | 1,891 | 26 | 0 | 1.4% |
| `grep` | 621 | 7 | 2 | 1.1% |
| `edit` | 435 | 7 | 0 | 1.6% |
| `fetch` | 408 | 64 | 0 | 15.7% |
| `write` | 252 | 7 | 0 | 2.8% |
| `get_check_runs` | 159 | 3 | 0 | 1.9% |
| `check_merge_readiness` | 134 | 0 | 0 | 0% |
| `get_pr` | 134 | 0 | 0 | 0% |
| `commit_and_push` | 133 | 7 | 0 | 5.3% |
| `load_skill` | 112 | 0 | 0 | 0% |
| `get_issue` | 107 | 0 | 0 | 0% |
| `list` | 101 | 2 | 0 | 2% |
| `glob` | 96 | 0 | 0 | 0% |
| `create_pr` | 89 | 4 | 0 | 4.5% |
| `get_issue_comments` | 87 | 0 | 0 | 0% |
| `get_pr_diff` | 86 | 0 | 0 | 0% |
| `get_pr_reviews` | 80 | 0 | 0 | 0% |
| `get_branch` | 73 | 0 | 0 | 0% |
| `merge_pr` | 63 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `list_pr_review_comments` | 60 | 0 | 0 | 0% |
| `launch_sub_agent` | 43 | 0 | 0 | 0% |
| `update_pr` | 42 | 3 | 0 | 7.1% |
| `request_close_issue` | 40 | 1 | 0 | 2.5% |
| `publish_draft` | 39 | 0 | 0 | 0% |
| `search_issues` | 28 | 0 | 0 | 0% |
| `list_prs` | 15 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `search_remote_code` | 10 | 4 | 0 | 40% |
| `delegate` | 7 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `sync_branch` | 6 | 3 | 0 | 50% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `render` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,279 | 69% |
| `edit` | 610 | 18.5% |
| `search` | 206 | 6.2% |
| `open` | 130 | 3.9% |
| `verify` | 79 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 91 | 81.3% |
| `web-search` | 8 | 7.1% |
| `vector-design` | 5 | 4.5% |
| `invariant-shape` | 2 | 1.8% |
| `pipeline-setup` | 2 | 1.8% |
| `visual-design` | 2 | 1.8% |
| `environment` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |

## Last 30 days

204 sessions.

**Ran to an end without a report:** 45 of 195 sessions whose last run the core recorded as `completed` — 23.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**357,677,126 tokens** over 230 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.4% of that prompt was served from cache**, over the 229 of 230 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,707,772 | 10,453,945 | 11,126,683 | 357,677,126 |
| messages per session | 129 | 219 | 352 | 473 | 26,560 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 70 | 34.3% |
| `reviewer` | 68 | 33.3% |
| `atomaton` | 57 | 27.9% |
| `designer` | 8 | 3.9% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,133 | 160 | 92 | 3.9% |
| `read` | 2,050 | 29 | 0 | 1.4% |
| `grep` | 666 | 7 | 2 | 1.1% |
| `edit` | 494 | 7 | 0 | 1.4% |
| `fetch` | 457 | 64 | 0 | 14% |
| `write` | 423 | 7 | 0 | 1.7% |
| `get_check_runs` | 165 | 3 | 0 | 1.8% |
| `commit_and_push` | 151 | 9 | 0 | 6% |
| `get_pr` | 144 | 0 | 0 | 0% |
| `check_merge_readiness` | 138 | 0 | 0 | 0% |
| `load_skill` | 130 | 0 | 0 | 0% |
| `get_issue` | 125 | 0 | 0 | 0% |
| `list` | 117 | 2 | 0 | 1.7% |
| `get_issue_comments` | 103 | 0 | 0 | 0% |
| `glob` | 103 | 0 | 0 | 0% |
| `create_pr` | 94 | 4 | 0 | 4.3% |
| `get_pr_diff` | 92 | 0 | 0 | 0% |
| `get_pr_reviews` | 84 | 0 | 0 | 0% |
| `get_branch` | 83 | 0 | 0 | 0% |
| `merge_pr` | 67 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `list_pr_review_comments` | 62 | 0 | 0 | 0% |
| `request_close_issue` | 45 | 1 | 0 | 2.2% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `launch_sub_agent` | 43 | 0 | 0 | 0% |
| `publish_draft` | 39 | 0 | 0 | 0% |
| `search_issues` | 28 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `sync_branch` | 8 | 4 | 0 | 50% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `render` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,814 | 68.1% |
| `edit` | 879 | 21.3% |
| `search` | 213 | 5.2% |
| `open` | 137 | 3.3% |
| `verify` | 90 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 108 | 83.1% |
| `web-search` | 8 | 6.2% |
| `vector-design` | 5 | 3.8% |
| `pipeline-setup` | 3 | 2.3% |
| `invariant-shape` | 2 | 1.5% |
| `visual-design` | 2 | 1.5% |
| `environment` | 1 | 0.8% |
| `secrets-in-a-check` | 1 | 0.8% |

## Last year

204 sessions.

**Ran to an end without a report:** 45 of 195 sessions whose last run the core recorded as `completed` — 23.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**357,677,126 tokens** over 230 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.4% of that prompt was served from cache**, over the 229 of 230 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,707,772 | 10,453,945 | 11,126,683 | 357,677,126 |
| messages per session | 129 | 219 | 352 | 473 | 26,560 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 70 | 34.3% |
| `reviewer` | 68 | 33.3% |
| `atomaton` | 57 | 27.9% |
| `designer` | 8 | 3.9% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,133 | 160 | 92 | 3.9% |
| `read` | 2,050 | 29 | 0 | 1.4% |
| `grep` | 666 | 7 | 2 | 1.1% |
| `edit` | 494 | 7 | 0 | 1.4% |
| `fetch` | 457 | 64 | 0 | 14% |
| `write` | 423 | 7 | 0 | 1.7% |
| `get_check_runs` | 165 | 3 | 0 | 1.8% |
| `commit_and_push` | 151 | 9 | 0 | 6% |
| `get_pr` | 144 | 0 | 0 | 0% |
| `check_merge_readiness` | 138 | 0 | 0 | 0% |
| `load_skill` | 130 | 0 | 0 | 0% |
| `get_issue` | 125 | 0 | 0 | 0% |
| `list` | 117 | 2 | 0 | 1.7% |
| `get_issue_comments` | 103 | 0 | 0 | 0% |
| `glob` | 103 | 0 | 0 | 0% |
| `create_pr` | 94 | 4 | 0 | 4.3% |
| `get_pr_diff` | 92 | 0 | 0 | 0% |
| `get_pr_reviews` | 84 | 0 | 0 | 0% |
| `get_branch` | 83 | 0 | 0 | 0% |
| `merge_pr` | 67 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `list_pr_review_comments` | 62 | 0 | 0 | 0% |
| `request_close_issue` | 45 | 1 | 0 | 2.2% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `launch_sub_agent` | 43 | 0 | 0 | 0% |
| `publish_draft` | 39 | 0 | 0 | 0% |
| `search_issues` | 28 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `sync_branch` | 8 | 4 | 0 | 50% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `render` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,814 | 68.1% |
| `edit` | 879 | 21.3% |
| `search` | 213 | 5.2% |
| `open` | 137 | 3.3% |
| `verify` | 90 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 108 | 83.1% |
| `web-search` | 8 | 6.2% |
| `vector-design` | 5 | 3.8% |
| `pipeline-setup` | 3 | 2.3% |
| `invariant-shape` | 2 | 1.5% |
| `visual-design` | 2 | 1.5% |
| `environment` | 1 | 0.8% |
| `secrets-in-a-check` | 1 | 0.8% |

## All time

213 sessions.

**Ran to an end without a report:** 45 of 195 sessions whose last run the core recorded as `completed` — 23.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 9 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**357,677,126 tokens** over 230 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.4% of that prompt was served from cache**, over the 229 of 230 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,707,772 | 10,453,945 | 11,126,683 | 357,677,126 |
| messages per session | 123 | 218 | 352 | 473 | 26,612 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 78 | 36.6% |
| `reviewer` | 68 | 31.9% |
| `atomaton` | 57 | 26.8% |
| `designer` | 9 | 4.2% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,133 | 160 | 92 | 3.9% |
| `read` | 2,050 | 29 | 0 | 1.4% |
| `grep` | 666 | 7 | 2 | 1.1% |
| `edit` | 494 | 7 | 0 | 1.4% |
| `fetch` | 457 | 64 | 0 | 14% |
| `write` | 423 | 7 | 0 | 1.7% |
| `get_check_runs` | 165 | 3 | 0 | 1.8% |
| `commit_and_push` | 151 | 9 | 0 | 6% |
| `get_pr` | 144 | 0 | 0 | 0% |
| `check_merge_readiness` | 138 | 0 | 0 | 0% |
| `load_skill` | 130 | 0 | 0 | 0% |
| `get_issue` | 125 | 0 | 0 | 0% |
| `list` | 117 | 2 | 0 | 1.7% |
| `get_issue_comments` | 103 | 0 | 0 | 0% |
| `glob` | 103 | 0 | 0 | 0% |
| `create_pr` | 94 | 4 | 0 | 4.3% |
| `get_pr_diff` | 92 | 0 | 0 | 0% |
| `get_pr_reviews` | 84 | 0 | 0 | 0% |
| `get_branch` | 83 | 0 | 0 | 0% |
| `merge_pr` | 67 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `list_pr_review_comments` | 62 | 0 | 0 | 0% |
| `request_close_issue` | 45 | 1 | 0 | 2.2% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `launch_sub_agent` | 43 | 0 | 0 | 0% |
| `publish_draft` | 39 | 0 | 0 | 0% |
| `search_issues` | 28 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `sync_branch` | 8 | 4 | 0 | 50% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `render` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,814 | 68.1% |
| `edit` | 879 | 21.3% |
| `search` | 213 | 5.2% |
| `open` | 137 | 3.3% |
| `verify` | 90 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 108 | 83.1% |
| `web-search` | 8 | 6.2% |
| `vector-design` | 5 | 3.8% |
| `pipeline-setup` | 3 | 2.3% |
| `invariant-shape` | 2 | 1.5% |
| `visual-design` | 2 | 1.5% |
| `environment` | 1 | 0.8% |
| `secrets-in-a-check` | 1 | 0.8% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

Nothing reported a problem alongside an answer.

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `gh-actions-surface`
- `on-demand-audit`
