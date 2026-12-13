# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,869 | 1.9% | 71 | 1,848 | 3 | 18.0 |
| Last 30 days | 2,181 | 2.9% | 72 | 2,070 | 4 | 18.0 |
| Last year | 2,181 | 2.9% | 72 | 2,070 | 4 | 18.0 |
| All time | 2,181 | 2.9% | 72 | 2,070 | 4 | 18.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,118 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

207 sessions.

**Ran to an end without a report:** 58 of 202 sessions whose last run the core recorded as `completed` — 28.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**359,994,752 tokens** over 239 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.5% of that prompt was served from cache**, over the 238 of 239 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 818,296 | 3,707,772 | 10,453,945 | 11,126,683 | 359,994,752 |
| messages per session | 128 | 219 | 352 | 473 | 27,050 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 74 | 35.7% |
| `engineer` | 63 | 30.4% |
| `atomaton` | 58 | 28% |
| `designer` | 11 | 5.3% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,954 | 141 | 98 | 3.6% |
| `read` | 2,286 | 34 | 0 | 1.5% |
| `grep` | 763 | 10 | 2 | 1.3% |
| `edit` | 540 | 9 | 0 | 1.7% |
| `fetch` | 445 | 65 | 0 | 14.6% |
| `write` | 288 | 7 | 0 | 2.4% |
| `get_check_runs` | 177 | 5 | 0 | 2.8% |
| `get_pr` | 156 | 0 | 0 | 0% |
| `commit_and_push` | 150 | 10 | 0 | 6.7% |
| `check_merge_readiness` | 148 | 0 | 0 | 0% |
| `get_issue` | 127 | 0 | 0 | 0% |
| `load_skill` | 124 | 0 | 0 | 0% |
| `list` | 121 | 2 | 0 | 1.7% |
| `glob` | 114 | 0 | 0 | 0% |
| `create_pr` | 105 | 5 | 0 | 4.8% |
| `get_issue_comments` | 101 | 0 | 0 | 0% |
| `get_pr_diff` | 96 | 0 | 0 | 0% |
| `get_pr_reviews` | 91 | 0 | 0 | 0% |
| `get_branch` | 88 | 0 | 0 | 0% |
| `merge_pr` | 74 | 0 | 0 | 0% |
| `create_sub_issue` | 69 | 2 | 0 | 2.9% |
| `list_pr_review_comments` | 63 | 0 | 0 | 0% |
| `request_close_issue` | 52 | 1 | 0 | 1.9% |
| `launch_sub_agent` | 50 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `search_issues` | 30 | 0 | 0 | 0% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `delegate_readonly` | 14 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 5 | 0 | 41.7% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `sync_branch` | 10 | 6 | 0 | 60% |
| `delegate` | 8 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 6 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,765 | 69.9% |
| `edit` | 686 | 17.3% |
| `search` | 247 | 6.2% |
| `open` | 156 | 3.9% |
| `verify` | 100 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 101 | 81.5% |
| `web-search` | 8 | 6.5% |
| `vector-design` | 6 | 4.8% |
| `environment` | 2 | 1.6% |
| `invariant-shape` | 2 | 1.6% |
| `pipeline-setup` | 2 | 1.6% |
| `visual-design` | 2 | 1.6% |
| `secrets-in-a-check` | 1 | 0.8% |

## Last 30 days

230 sessions.

**Ran to an end without a report:** 60 of 221 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**393,215,157 tokens** over 259 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 258 of 259 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 818,296 | 3,707,772 | 10,453,945 | 11,126,683 | 393,215,157 |
| messages per session | 129 | 219 | 352 | 473 | 29,879 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 78 | 33.9% |
| `reviewer` | 78 | 33.9% |
| `atomaton` | 62 | 27% |
| `designer` | 11 | 4.8% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,783 | 192 | 109 | 4% |
| `read` | 2,445 | 37 | 0 | 1.5% |
| `grep` | 808 | 10 | 2 | 1.2% |
| `edit` | 599 | 9 | 0 | 1.5% |
| `fetch` | 494 | 65 | 0 | 13.2% |
| `write` | 459 | 7 | 0 | 1.5% |
| `get_check_runs` | 183 | 5 | 0 | 2.7% |
| `commit_and_push` | 168 | 12 | 0 | 7.1% |
| `get_pr` | 166 | 0 | 0 | 0% |
| `check_merge_readiness` | 152 | 0 | 0 | 0% |
| `get_issue` | 145 | 0 | 0 | 0% |
| `load_skill` | 142 | 0 | 0 | 0% |
| `list` | 137 | 2 | 0 | 1.5% |
| `glob` | 121 | 0 | 0 | 0% |
| `get_issue_comments` | 117 | 0 | 0 | 0% |
| `create_pr` | 110 | 5 | 0 | 4.5% |
| `get_pr_diff` | 102 | 0 | 0 | 0% |
| `get_branch` | 98 | 0 | 0 | 0% |
| `get_pr_reviews` | 95 | 0 | 0 | 0% |
| `merge_pr` | 78 | 0 | 0 | 0% |
| `create_sub_issue` | 69 | 2 | 0 | 2.9% |
| `list_pr_review_comments` | 65 | 0 | 0 | 0% |
| `request_close_issue` | 57 | 1 | 0 | 1.8% |
| `launch_sub_agent` | 50 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `update_pr` | 46 | 3 | 0 | 6.5% |
| `search_issues` | 30 | 0 | 0 | 0% |
| `list_prs` | 23 | 0 | 0 | 0% |
| `delegate_readonly` | 14 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 5 | 0 | 38.5% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `delegate` | 9 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 6 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,300 | 69% |
| `edit` | 955 | 20% |
| `search` | 254 | 5.3% |
| `open` | 163 | 3.4% |
| `verify` | 111 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 118 | 83.1% |
| `web-search` | 8 | 5.6% |
| `vector-design` | 6 | 4.2% |
| `pipeline-setup` | 3 | 2.1% |
| `environment` | 2 | 1.4% |
| `invariant-shape` | 2 | 1.4% |
| `visual-design` | 2 | 1.4% |
| `secrets-in-a-check` | 1 | 0.7% |

## Last year

230 sessions.

**Ran to an end without a report:** 60 of 221 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**393,215,157 tokens** over 259 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 258 of 259 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 818,296 | 3,707,772 | 10,453,945 | 11,126,683 | 393,215,157 |
| messages per session | 129 | 219 | 352 | 473 | 29,879 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 78 | 33.9% |
| `reviewer` | 78 | 33.9% |
| `atomaton` | 62 | 27% |
| `designer` | 11 | 4.8% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,783 | 192 | 109 | 4% |
| `read` | 2,445 | 37 | 0 | 1.5% |
| `grep` | 808 | 10 | 2 | 1.2% |
| `edit` | 599 | 9 | 0 | 1.5% |
| `fetch` | 494 | 65 | 0 | 13.2% |
| `write` | 459 | 7 | 0 | 1.5% |
| `get_check_runs` | 183 | 5 | 0 | 2.7% |
| `commit_and_push` | 168 | 12 | 0 | 7.1% |
| `get_pr` | 166 | 0 | 0 | 0% |
| `check_merge_readiness` | 152 | 0 | 0 | 0% |
| `get_issue` | 145 | 0 | 0 | 0% |
| `load_skill` | 142 | 0 | 0 | 0% |
| `list` | 137 | 2 | 0 | 1.5% |
| `glob` | 121 | 0 | 0 | 0% |
| `get_issue_comments` | 117 | 0 | 0 | 0% |
| `create_pr` | 110 | 5 | 0 | 4.5% |
| `get_pr_diff` | 102 | 0 | 0 | 0% |
| `get_branch` | 98 | 0 | 0 | 0% |
| `get_pr_reviews` | 95 | 0 | 0 | 0% |
| `merge_pr` | 78 | 0 | 0 | 0% |
| `create_sub_issue` | 69 | 2 | 0 | 2.9% |
| `list_pr_review_comments` | 65 | 0 | 0 | 0% |
| `request_close_issue` | 57 | 1 | 0 | 1.8% |
| `launch_sub_agent` | 50 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `update_pr` | 46 | 3 | 0 | 6.5% |
| `search_issues` | 30 | 0 | 0 | 0% |
| `list_prs` | 23 | 0 | 0 | 0% |
| `delegate_readonly` | 14 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 5 | 0 | 38.5% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `delegate` | 9 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 6 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,300 | 69% |
| `edit` | 955 | 20% |
| `search` | 254 | 5.3% |
| `open` | 163 | 3.4% |
| `verify` | 111 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 118 | 83.1% |
| `web-search` | 8 | 5.6% |
| `vector-design` | 6 | 4.2% |
| `pipeline-setup` | 3 | 2.1% |
| `environment` | 2 | 1.4% |
| `invariant-shape` | 2 | 1.4% |
| `visual-design` | 2 | 1.4% |
| `secrets-in-a-check` | 1 | 0.7% |

## All time

241 sessions.

**Ran to an end without a report:** 60 of 221 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 11 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**393,215,157 tokens** over 259 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 258 of 259 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 818,296 | 3,707,772 | 10,453,945 | 11,126,683 | 393,215,157 |
| messages per session | 124 | 213 | 352 | 473 | 29,937 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 88 | 36.5% |
| `reviewer` | 78 | 32.4% |
| `atomaton` | 62 | 25.7% |
| `designer` | 12 | 5% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,783 | 192 | 109 | 4% |
| `read` | 2,445 | 37 | 0 | 1.5% |
| `grep` | 808 | 10 | 2 | 1.2% |
| `edit` | 599 | 9 | 0 | 1.5% |
| `fetch` | 494 | 65 | 0 | 13.2% |
| `write` | 459 | 7 | 0 | 1.5% |
| `get_check_runs` | 183 | 5 | 0 | 2.7% |
| `commit_and_push` | 168 | 12 | 0 | 7.1% |
| `get_pr` | 166 | 0 | 0 | 0% |
| `check_merge_readiness` | 152 | 0 | 0 | 0% |
| `get_issue` | 145 | 0 | 0 | 0% |
| `load_skill` | 142 | 0 | 0 | 0% |
| `list` | 137 | 2 | 0 | 1.5% |
| `glob` | 121 | 0 | 0 | 0% |
| `get_issue_comments` | 117 | 0 | 0 | 0% |
| `create_pr` | 110 | 5 | 0 | 4.5% |
| `get_pr_diff` | 102 | 0 | 0 | 0% |
| `get_branch` | 98 | 0 | 0 | 0% |
| `get_pr_reviews` | 95 | 0 | 0 | 0% |
| `merge_pr` | 78 | 0 | 0 | 0% |
| `create_sub_issue` | 69 | 2 | 0 | 2.9% |
| `list_pr_review_comments` | 65 | 0 | 0 | 0% |
| `request_close_issue` | 57 | 1 | 0 | 1.8% |
| `launch_sub_agent` | 50 | 0 | 0 | 0% |
| `publish_draft` | 50 | 0 | 0 | 0% |
| `update_pr` | 46 | 3 | 0 | 6.5% |
| `search_issues` | 30 | 0 | 0 | 0% |
| `list_prs` | 23 | 0 | 0 | 0% |
| `delegate_readonly` | 14 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 5 | 0 | 38.5% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `delegate` | 9 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 6 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,300 | 69% |
| `edit` | 955 | 20% |
| `search` | 254 | 5.3% |
| `open` | 163 | 3.4% |
| `verify` | 111 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 118 | 83.1% |
| `web-search` | 8 | 5.6% |
| `vector-design` | 6 | 4.2% |
| `pipeline-setup` | 3 | 2.1% |
| `environment` | 2 | 1.4% |
| `invariant-shape` | 2 | 1.4% |
| `visual-design` | 2 | 1.4% |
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
- `gh-actions-surface`
- `on-demand-audit`
