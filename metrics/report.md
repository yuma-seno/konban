# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,804 | 1.9% | 71 | 1,848 | 3 | 18.0 |
| Last 30 days | 2,116 | 3% | 72 | 2,070 | 3 | 18.1 |
| Last year | 2,116 | 3% | 72 | 2,070 | 3 | 18.1 |
| All time | 2,116 | 3% | 72 | 2,070 | 3 | 18.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,053 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

184 sessions.

**Ran to an end without a report:** 45 of 179 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**334,462,864 tokens** over 213 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.4% of that prompt was served from cache**, over the 212 of 213 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 862,441 | 3,707,772 | 10,453,945 | 11,126,683 | 334,462,864 |
| messages per session | 130 | 219 | 388 | 473 | 24,188 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 66 | 35.9% |
| `engineer` | 56 | 30.4% |
| `atomaton` | 53 | 28.8% |
| `designer` | 8 | 4.3% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,392 | 115 | 81 | 3.4% |
| `read` | 1,974 | 26 | 0 | 1.3% |
| `grep` | 640 | 7 | 2 | 1.1% |
| `edit` | 442 | 7 | 0 | 1.6% |
| `fetch` | 410 | 64 | 0 | 15.6% |
| `write` | 269 | 7 | 0 | 2.6% |
| `get_check_runs` | 164 | 4 | 0 | 2.4% |
| `get_pr` | 138 | 0 | 0 | 0% |
| `check_merge_readiness` | 136 | 0 | 0 | 0% |
| `commit_and_push` | 135 | 8 | 0 | 5.9% |
| `load_skill` | 114 | 0 | 0 | 0% |
| `get_issue` | 108 | 0 | 0 | 0% |
| `list` | 103 | 2 | 0 | 1.9% |
| `glob` | 96 | 0 | 0 | 0% |
| `create_pr` | 90 | 4 | 0 | 4.4% |
| `get_issue_comments` | 88 | 0 | 0 | 0% |
| `get_pr_diff` | 88 | 0 | 0 | 0% |
| `get_pr_reviews` | 82 | 0 | 0 | 0% |
| `get_branch` | 75 | 0 | 0 | 0% |
| `merge_pr` | 65 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `list_pr_review_comments` | 61 | 0 | 0 | 0% |
| `launch_sub_agent` | 44 | 0 | 0 | 0% |
| `request_close_issue` | 42 | 1 | 0 | 2.4% |
| `update_pr` | 42 | 3 | 0 | 7.1% |
| `publish_draft` | 40 | 0 | 0 | 0% |
| `search_issues` | 28 | 0 | 0 | 0% |
| `list_prs` | 16 | 0 | 0 | 0% |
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
| `other` | 2,352 | 69.3% |
| `edit` | 625 | 18.4% |
| `search` | 206 | 6.1% |
| `open` | 130 | 3.8% |
| `verify` | 79 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 93 | 81.6% |
| `web-search` | 8 | 7% |
| `vector-design` | 5 | 4.4% |
| `invariant-shape` | 2 | 1.8% |
| `pipeline-setup` | 2 | 1.8% |
| `visual-design` | 2 | 1.8% |
| `environment` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |

## Last 30 days

207 sessions.

**Ran to an end without a report:** 47 of 198 sessions whose last run the core recorded as `completed` — 23.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**367,683,269 tokens** over 233 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.5% of that prompt was served from cache**, over the 232 of 233 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,707,772 | 10,453,945 | 11,126,683 | 367,683,269 |
| messages per session | 129 | 219 | 352 | 473 | 27,017 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 71 | 34.3% |
| `reviewer` | 70 | 33.8% |
| `atomaton` | 57 | 27.5% |
| `designer` | 8 | 3.9% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,221 | 166 | 92 | 3.9% |
| `read` | 2,133 | 29 | 0 | 1.4% |
| `grep` | 685 | 7 | 2 | 1% |
| `edit` | 501 | 7 | 0 | 1.4% |
| `fetch` | 459 | 64 | 0 | 13.9% |
| `write` | 440 | 7 | 0 | 1.6% |
| `get_check_runs` | 170 | 4 | 0 | 2.4% |
| `commit_and_push` | 153 | 10 | 0 | 6.5% |
| `get_pr` | 148 | 0 | 0 | 0% |
| `check_merge_readiness` | 140 | 0 | 0 | 0% |
| `load_skill` | 132 | 0 | 0 | 0% |
| `get_issue` | 126 | 0 | 0 | 0% |
| `list` | 119 | 2 | 0 | 1.7% |
| `get_issue_comments` | 104 | 0 | 0 | 0% |
| `glob` | 103 | 0 | 0 | 0% |
| `create_pr` | 95 | 4 | 0 | 4.2% |
| `get_pr_diff` | 94 | 0 | 0 | 0% |
| `get_pr_reviews` | 86 | 0 | 0 | 0% |
| `get_branch` | 85 | 0 | 0 | 0% |
| `merge_pr` | 69 | 0 | 0 | 0% |
| `list_pr_review_comments` | 63 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `request_close_issue` | 47 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 44 | 0 | 0 | 0% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `publish_draft` | 40 | 0 | 0 | 0% |
| `search_issues` | 28 | 0 | 0 | 0% |
| `list_prs` | 18 | 0 | 0 | 0% |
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
| `other` | 2,887 | 68.4% |
| `edit` | 894 | 21.2% |
| `search` | 213 | 5% |
| `open` | 137 | 3.2% |
| `verify` | 90 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 110 | 83.3% |
| `web-search` | 8 | 6.1% |
| `vector-design` | 5 | 3.8% |
| `pipeline-setup` | 3 | 2.3% |
| `invariant-shape` | 2 | 1.5% |
| `visual-design` | 2 | 1.5% |
| `environment` | 1 | 0.8% |
| `secrets-in-a-check` | 1 | 0.8% |

## Last year

207 sessions.

**Ran to an end without a report:** 47 of 198 sessions whose last run the core recorded as `completed` — 23.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**367,683,269 tokens** over 233 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.5% of that prompt was served from cache**, over the 232 of 233 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,707,772 | 10,453,945 | 11,126,683 | 367,683,269 |
| messages per session | 129 | 219 | 352 | 473 | 27,017 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 71 | 34.3% |
| `reviewer` | 70 | 33.8% |
| `atomaton` | 57 | 27.5% |
| `designer` | 8 | 3.9% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,221 | 166 | 92 | 3.9% |
| `read` | 2,133 | 29 | 0 | 1.4% |
| `grep` | 685 | 7 | 2 | 1% |
| `edit` | 501 | 7 | 0 | 1.4% |
| `fetch` | 459 | 64 | 0 | 13.9% |
| `write` | 440 | 7 | 0 | 1.6% |
| `get_check_runs` | 170 | 4 | 0 | 2.4% |
| `commit_and_push` | 153 | 10 | 0 | 6.5% |
| `get_pr` | 148 | 0 | 0 | 0% |
| `check_merge_readiness` | 140 | 0 | 0 | 0% |
| `load_skill` | 132 | 0 | 0 | 0% |
| `get_issue` | 126 | 0 | 0 | 0% |
| `list` | 119 | 2 | 0 | 1.7% |
| `get_issue_comments` | 104 | 0 | 0 | 0% |
| `glob` | 103 | 0 | 0 | 0% |
| `create_pr` | 95 | 4 | 0 | 4.2% |
| `get_pr_diff` | 94 | 0 | 0 | 0% |
| `get_pr_reviews` | 86 | 0 | 0 | 0% |
| `get_branch` | 85 | 0 | 0 | 0% |
| `merge_pr` | 69 | 0 | 0 | 0% |
| `list_pr_review_comments` | 63 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `request_close_issue` | 47 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 44 | 0 | 0 | 0% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `publish_draft` | 40 | 0 | 0 | 0% |
| `search_issues` | 28 | 0 | 0 | 0% |
| `list_prs` | 18 | 0 | 0 | 0% |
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
| `other` | 2,887 | 68.4% |
| `edit` | 894 | 21.2% |
| `search` | 213 | 5% |
| `open` | 137 | 3.2% |
| `verify` | 90 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 110 | 83.3% |
| `web-search` | 8 | 6.1% |
| `vector-design` | 5 | 3.8% |
| `pipeline-setup` | 3 | 2.3% |
| `invariant-shape` | 2 | 1.5% |
| `visual-design` | 2 | 1.5% |
| `environment` | 1 | 0.8% |
| `secrets-in-a-check` | 1 | 0.8% |

## All time

217 sessions.

**Ran to an end without a report:** 47 of 198 sessions whose last run the core recorded as `completed` — 23.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 10 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**367,683,269 tokens** over 233 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.5% of that prompt was served from cache**, over the 232 of 233 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,707,772 | 10,453,945 | 11,126,683 | 367,683,269 |
| messages per session | 123 | 218 | 352 | 473 | 27,072 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 80 | 36.9% |
| `reviewer` | 70 | 32.3% |
| `atomaton` | 57 | 26.3% |
| `designer` | 9 | 4.1% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,221 | 166 | 92 | 3.9% |
| `read` | 2,133 | 29 | 0 | 1.4% |
| `grep` | 685 | 7 | 2 | 1% |
| `edit` | 501 | 7 | 0 | 1.4% |
| `fetch` | 459 | 64 | 0 | 13.9% |
| `write` | 440 | 7 | 0 | 1.6% |
| `get_check_runs` | 170 | 4 | 0 | 2.4% |
| `commit_and_push` | 153 | 10 | 0 | 6.5% |
| `get_pr` | 148 | 0 | 0 | 0% |
| `check_merge_readiness` | 140 | 0 | 0 | 0% |
| `load_skill` | 132 | 0 | 0 | 0% |
| `get_issue` | 126 | 0 | 0 | 0% |
| `list` | 119 | 2 | 0 | 1.7% |
| `get_issue_comments` | 104 | 0 | 0 | 0% |
| `glob` | 103 | 0 | 0 | 0% |
| `create_pr` | 95 | 4 | 0 | 4.2% |
| `get_pr_diff` | 94 | 0 | 0 | 0% |
| `get_pr_reviews` | 86 | 0 | 0 | 0% |
| `get_branch` | 85 | 0 | 0 | 0% |
| `merge_pr` | 69 | 0 | 0 | 0% |
| `list_pr_review_comments` | 63 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `request_close_issue` | 47 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 44 | 0 | 0 | 0% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `publish_draft` | 40 | 0 | 0 | 0% |
| `search_issues` | 28 | 0 | 0 | 0% |
| `list_prs` | 18 | 0 | 0 | 0% |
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
| `other` | 2,887 | 68.4% |
| `edit` | 894 | 21.2% |
| `search` | 213 | 5% |
| `open` | 137 | 3.2% |
| `verify` | 90 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 110 | 83.3% |
| `web-search` | 8 | 6.1% |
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
