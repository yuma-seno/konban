# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-15.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,416 | 1.6% | 71 | 1,848 | 3 | 17.0 |
| Last 30 days | 2,227 | 2.8% | 72 | 2,070 | 4 | 18.0 |
| Last year | 2,227 | 2.8% | 72 | 2,070 | 4 | 18.0 |
| All time | 2,227 | 2.8% | 72 | 2,070 | 4 | 18.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,164 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

158 sessions.

**Ran to an end without a report:** 49 of 158 sessions whose last run the core recorded as `completed` — 31%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**316,786,968 tokens** over 206 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 205 of 206 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 819,187 | 3,739,363 | 10,453,945 | 11,126,683 | 316,786,968 |
| messages per session | 147 | 228 | 388 | 473 | 22,691 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 54 | 34.2% |
| `engineer` | 48 | 30.4% |
| `atomaton` | 47 | 29.7% |
| `designer` | 8 | 5.1% |
| `architect` | 1 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,127 | 116 | 83 | 3.7% |
| `read` | 1,721 | 25 | 0 | 1.5% |
| `grep` | 632 | 11 | 0 | 1.7% |
| `edit` | 570 | 12 | 0 | 2.1% |
| `fetch` | 405 | 59 | 0 | 14.6% |
| `write` | 173 | 4 | 0 | 2.3% |
| `commit_and_push` | 135 | 10 | 0 | 7.4% |
| `get_check_runs` | 131 | 4 | 0 | 3.1% |
| `check_merge_readiness` | 124 | 0 | 0 | 0% |
| `get_pr` | 116 | 0 | 0 | 0% |
| `list` | 98 | 3 | 0 | 3.1% |
| `load_skill` | 89 | 0 | 0 | 0% |
| `create_pr` | 88 | 4 | 0 | 4.5% |
| `get_issue` | 88 | 0 | 0 | 0% |
| `glob` | 83 | 1 | 0 | 1.2% |
| `get_issue_comments` | 78 | 0 | 0 | 0% |
| `get_pr_diff` | 62 | 0 | 0 | 0% |
| `get_pr_reviews` | 62 | 0 | 0 | 0% |
| `get_branch` | 60 | 0 | 0 | 0% |
| `merge_pr` | 51 | 0 | 0 | 0% |
| `create_sub_issue` | 49 | 1 | 0 | 2% |
| `update_pr` | 49 | 4 | 0 | 8.2% |
| `publish_draft` | 40 | 0 | 0 | 0% |
| `request_close_issue` | 40 | 1 | 0 | 2.5% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `list_pr_review_comments` | 35 | 0 | 0 | 0% |
| `search_issues` | 26 | 0 | 0 | 0% |
| `list_prs` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 5 | 0 | 45.5% |
| `sync_branch` | 9 | 5 | 0 | 55.6% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `delegate` | 7 | 0 | 0 | 0% |
| `create_root_issue` | 6 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,236 | 71.5% |
| `edit` | 409 | 13.1% |
| `search` | 247 | 7.9% |
| `open` | 143 | 4.6% |
| `verify` | 92 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 70 | 78.7% |
| `web-search` | 7 | 7.9% |
| `vector-design` | 3 | 3.4% |
| `environment` | 2 | 2.2% |
| `invariant-shape` | 2 | 2.2% |
| `visual-design` | 2 | 2.2% |
| `gh-actions-surface` | 1 | 1.1% |
| `pipeline-setup` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## Last 30 days

247 sessions.

**Ran to an end without a report:** 65 of 238 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**432,405,203 tokens** over 284 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the 283 of 284 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,588,949 | 10,453,945 | 11,126,683 | 432,405,203 |
| messages per session | 129 | 221 | 352 | 473 | 32,129 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 86 | 34.8% |
| `reviewer` | 85 | 34.4% |
| `atomaton` | 64 | 25.9% |
| `designer` | 11 | 4.5% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,161 | 201 | 114 | 3.9% |
| `read` | 2,718 | 39 | 0 | 1.4% |
| `grep` | 918 | 12 | 2 | 1.3% |
| `edit` | 758 | 12 | 0 | 1.6% |
| `fetch` | 529 | 72 | 0 | 13.6% |
| `write` | 467 | 7 | 0 | 1.5% |
| `get_check_runs` | 204 | 6 | 0 | 2.9% |
| `commit_and_push` | 187 | 14 | 0 | 7.5% |
| `get_pr` | 183 | 0 | 0 | 0% |
| `check_merge_readiness` | 171 | 0 | 0 | 0% |
| `list` | 164 | 3 | 0 | 1.8% |
| `get_issue` | 154 | 0 | 0 | 0% |
| `load_skill` | 153 | 0 | 0 | 0% |
| `glob` | 134 | 1 | 0 | 0.7% |
| `get_issue_comments` | 128 | 0 | 0 | 0% |
| `create_pr` | 120 | 5 | 0 | 4.2% |
| `get_pr_diff` | 115 | 0 | 0 | 0% |
| `get_branch` | 103 | 0 | 0 | 0% |
| `get_pr_reviews` | 103 | 0 | 0 | 0% |
| `merge_pr` | 84 | 0 | 0 | 0% |
| `create_sub_issue` | 69 | 2 | 0 | 2.9% |
| `list_pr_review_comments` | 68 | 0 | 0 | 0% |
| `request_close_issue` | 66 | 1 | 0 | 1.5% |
| `update_pr` | 56 | 5 | 0 | 8.9% |
| `launch_sub_agent` | 51 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate` | 9 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,600 | 69.8% |
| `edit` | 979 | 19% |
| `search` | 280 | 5.4% |
| `open` | 176 | 3.4% |
| `verify` | 126 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 128 | 83.7% |
| `web-search` | 8 | 5.2% |
| `vector-design` | 6 | 3.9% |
| `pipeline-setup` | 3 | 2% |
| `environment` | 2 | 1.3% |
| `invariant-shape` | 2 | 1.3% |
| `visual-design` | 2 | 1.3% |
| `gh-actions-surface` | 1 | 0.7% |
| `secrets-in-a-check` | 1 | 0.7% |

## Last year

247 sessions.

**Ran to an end without a report:** 65 of 238 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**432,405,203 tokens** over 284 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the 283 of 284 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,588,949 | 10,453,945 | 11,126,683 | 432,405,203 |
| messages per session | 129 | 221 | 352 | 473 | 32,129 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 86 | 34.8% |
| `reviewer` | 85 | 34.4% |
| `atomaton` | 64 | 25.9% |
| `designer` | 11 | 4.5% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,161 | 201 | 114 | 3.9% |
| `read` | 2,718 | 39 | 0 | 1.4% |
| `grep` | 918 | 12 | 2 | 1.3% |
| `edit` | 758 | 12 | 0 | 1.6% |
| `fetch` | 529 | 72 | 0 | 13.6% |
| `write` | 467 | 7 | 0 | 1.5% |
| `get_check_runs` | 204 | 6 | 0 | 2.9% |
| `commit_and_push` | 187 | 14 | 0 | 7.5% |
| `get_pr` | 183 | 0 | 0 | 0% |
| `check_merge_readiness` | 171 | 0 | 0 | 0% |
| `list` | 164 | 3 | 0 | 1.8% |
| `get_issue` | 154 | 0 | 0 | 0% |
| `load_skill` | 153 | 0 | 0 | 0% |
| `glob` | 134 | 1 | 0 | 0.7% |
| `get_issue_comments` | 128 | 0 | 0 | 0% |
| `create_pr` | 120 | 5 | 0 | 4.2% |
| `get_pr_diff` | 115 | 0 | 0 | 0% |
| `get_branch` | 103 | 0 | 0 | 0% |
| `get_pr_reviews` | 103 | 0 | 0 | 0% |
| `merge_pr` | 84 | 0 | 0 | 0% |
| `create_sub_issue` | 69 | 2 | 0 | 2.9% |
| `list_pr_review_comments` | 68 | 0 | 0 | 0% |
| `request_close_issue` | 66 | 1 | 0 | 1.5% |
| `update_pr` | 56 | 5 | 0 | 8.9% |
| `launch_sub_agent` | 51 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate` | 9 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,600 | 69.8% |
| `edit` | 979 | 19% |
| `search` | 280 | 5.4% |
| `open` | 176 | 3.4% |
| `verify` | 126 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 128 | 83.7% |
| `web-search` | 8 | 5.2% |
| `vector-design` | 6 | 3.9% |
| `pipeline-setup` | 3 | 2% |
| `environment` | 2 | 1.3% |
| `invariant-shape` | 2 | 1.3% |
| `visual-design` | 2 | 1.3% |
| `gh-actions-surface` | 1 | 0.7% |
| `secrets-in-a-check` | 1 | 0.7% |

## All time

259 sessions.

**Ran to an end without a report:** 65 of 238 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 12 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**432,405,203 tokens** over 284 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the 283 of 284 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 827,038 | 3,588,949 | 10,453,945 | 11,126,683 | 432,405,203 |
| messages per session | 123 | 220 | 352 | 473 | 32,190 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 97 | 37.5% |
| `reviewer` | 85 | 32.8% |
| `atomaton` | 64 | 24.7% |
| `designer` | 12 | 4.6% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,161 | 201 | 114 | 3.9% |
| `read` | 2,718 | 39 | 0 | 1.4% |
| `grep` | 918 | 12 | 2 | 1.3% |
| `edit` | 758 | 12 | 0 | 1.6% |
| `fetch` | 529 | 72 | 0 | 13.6% |
| `write` | 467 | 7 | 0 | 1.5% |
| `get_check_runs` | 204 | 6 | 0 | 2.9% |
| `commit_and_push` | 187 | 14 | 0 | 7.5% |
| `get_pr` | 183 | 0 | 0 | 0% |
| `check_merge_readiness` | 171 | 0 | 0 | 0% |
| `list` | 164 | 3 | 0 | 1.8% |
| `get_issue` | 154 | 0 | 0 | 0% |
| `load_skill` | 153 | 0 | 0 | 0% |
| `glob` | 134 | 1 | 0 | 0.7% |
| `get_issue_comments` | 128 | 0 | 0 | 0% |
| `create_pr` | 120 | 5 | 0 | 4.2% |
| `get_pr_diff` | 115 | 0 | 0 | 0% |
| `get_branch` | 103 | 0 | 0 | 0% |
| `get_pr_reviews` | 103 | 0 | 0 | 0% |
| `merge_pr` | 84 | 0 | 0 | 0% |
| `create_sub_issue` | 69 | 2 | 0 | 2.9% |
| `list_pr_review_comments` | 68 | 0 | 0 | 0% |
| `request_close_issue` | 66 | 1 | 0 | 1.5% |
| `update_pr` | 56 | 5 | 0 | 8.9% |
| `launch_sub_agent` | 51 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate` | 9 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,600 | 69.8% |
| `edit` | 979 | 19% |
| `search` | 280 | 5.4% |
| `open` | 176 | 3.4% |
| `verify` | 126 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 128 | 83.7% |
| `web-search` | 8 | 5.2% |
| `vector-design` | 6 | 3.9% |
| `pipeline-setup` | 3 | 2% |
| `environment` | 2 | 1.3% |
| `invariant-shape` | 2 | 1.3% |
| `visual-design` | 2 | 1.3% |
| `gh-actions-surface` | 1 | 0.7% |
| `secrets-in-a-check` | 1 | 0.7% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

Nothing reported a problem alongside an answer.

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `on-demand-audit`
- `reference-repos`
