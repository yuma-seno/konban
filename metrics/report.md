# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,817 | 1.9% | 71 | 1,848 | 3 | 18.0 |
| Last 30 days | 2,129 | 3% | 72 | 2,070 | 3 | 18.1 |
| Last year | 2,129 | 3% | 72 | 2,070 | 3 | 18.1 |
| All time | 2,129 | 3% | 72 | 2,070 | 3 | 18.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,066 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

187 sessions.

**Ran to an end without a report:** 45 of 182 sessions whose last run the core recorded as `completed` — 24.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**343,599,488 tokens** over 219 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.5% of that prompt was served from cache**, over the 218 of 219 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 862,441 | 3,739,363 | 10,453,945 | 11,126,683 | 343,599,488 |
| messages per session | 130 | 220 | 388 | 473 | 24,749 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 67 | 35.8% |
| `engineer` | 57 | 30.5% |
| `atomaton` | 53 | 28.3% |
| `designer` | 9 | 4.8% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,488 | 125 | 82 | 3.6% |
| `read` | 2,048 | 27 | 0 | 1.3% |
| `grep` | 649 | 7 | 2 | 1.1% |
| `edit` | 485 | 8 | 0 | 1.6% |
| `fetch` | 411 | 64 | 0 | 15.6% |
| `write` | 281 | 7 | 0 | 2.5% |
| `get_check_runs` | 166 | 4 | 0 | 2.4% |
| `get_pr` | 140 | 0 | 0 | 0% |
| `check_merge_readiness` | 138 | 0 | 0 | 0% |
| `commit_and_push` | 137 | 9 | 0 | 6.6% |
| `load_skill` | 115 | 0 | 0 | 0% |
| `get_issue` | 111 | 0 | 0 | 0% |
| `list` | 103 | 2 | 0 | 1.9% |
| `glob` | 97 | 0 | 0 | 0% |
| `create_pr` | 92 | 4 | 0 | 4.3% |
| `get_issue_comments` | 89 | 0 | 0 | 0% |
| `get_pr_diff` | 89 | 0 | 0 | 0% |
| `get_pr_reviews` | 83 | 0 | 0 | 0% |
| `get_branch` | 77 | 0 | 0 | 0% |
| `merge_pr` | 66 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `list_pr_review_comments` | 61 | 0 | 0 | 0% |
| `launch_sub_agent` | 45 | 0 | 0 | 0% |
| `publish_draft` | 44 | 0 | 0 | 0% |
| `request_close_issue` | 43 | 1 | 0 | 2.3% |
| `update_pr` | 42 | 3 | 0 | 7.1% |
| `search_issues` | 28 | 0 | 0 | 0% |
| `list_prs` | 18 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `search_remote_code` | 10 | 4 | 0 | 40% |
| `delegate` | 7 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `sync_branch` | 7 | 3 | 0 | 42.9% |
| `delegate_readonly_large` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `render` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `search_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,433 | 69.8% |
| `edit` | 637 | 18.3% |
| `search` | 206 | 5.9% |
| `open` | 132 | 3.8% |
| `verify` | 80 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 94 | 81.7% |
| `web-search` | 8 | 7% |
| `vector-design` | 5 | 4.3% |
| `invariant-shape` | 2 | 1.7% |
| `pipeline-setup` | 2 | 1.7% |
| `visual-design` | 2 | 1.7% |
| `environment` | 1 | 0.9% |
| `secrets-in-a-check` | 1 | 0.9% |

## Last 30 days

210 sessions.

**Ran to an end without a report:** 47 of 201 sessions whose last run the core recorded as `completed` — 23.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**376,819,893 tokens** over 239 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 238 of 239 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,739,363 | 10,453,945 | 11,126,683 | 376,819,893 |
| messages per session | 129 | 220 | 352 | 473 | 27,578 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 72 | 34.3% |
| `reviewer` | 71 | 33.8% |
| `atomaton` | 57 | 27.1% |
| `designer` | 9 | 4.3% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,317 | 176 | 93 | 4.1% |
| `read` | 2,207 | 30 | 0 | 1.4% |
| `grep` | 694 | 7 | 2 | 1% |
| `edit` | 544 | 8 | 0 | 1.5% |
| `fetch` | 460 | 64 | 0 | 13.9% |
| `write` | 452 | 7 | 0 | 1.5% |
| `get_check_runs` | 172 | 4 | 0 | 2.3% |
| `commit_and_push` | 155 | 11 | 0 | 7.1% |
| `get_pr` | 150 | 0 | 0 | 0% |
| `check_merge_readiness` | 142 | 0 | 0 | 0% |
| `load_skill` | 133 | 0 | 0 | 0% |
| `get_issue` | 129 | 0 | 0 | 0% |
| `list` | 119 | 2 | 0 | 1.7% |
| `get_issue_comments` | 105 | 0 | 0 | 0% |
| `glob` | 104 | 0 | 0 | 0% |
| `create_pr` | 97 | 4 | 0 | 4.1% |
| `get_pr_diff` | 95 | 0 | 0 | 0% |
| `get_branch` | 87 | 0 | 0 | 0% |
| `get_pr_reviews` | 87 | 0 | 0 | 0% |
| `merge_pr` | 70 | 0 | 0 | 0% |
| `list_pr_review_comments` | 63 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `request_close_issue` | 48 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 45 | 0 | 0 | 0% |
| `publish_draft` | 44 | 0 | 0 | 0% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `search_issues` | 28 | 0 | 0 | 0% |
| `list_prs` | 20 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `sync_branch` | 9 | 4 | 0 | 44.4% |
| `delegate` | 8 | 0 | 0 | 0% |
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
| `other` | 2,968 | 68.8% |
| `edit` | 906 | 21% |
| `search` | 213 | 4.9% |
| `open` | 139 | 3.2% |
| `verify` | 91 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 111 | 83.5% |
| `web-search` | 8 | 6% |
| `vector-design` | 5 | 3.8% |
| `pipeline-setup` | 3 | 2.3% |
| `invariant-shape` | 2 | 1.5% |
| `visual-design` | 2 | 1.5% |
| `environment` | 1 | 0.8% |
| `secrets-in-a-check` | 1 | 0.8% |

## Last year

210 sessions.

**Ran to an end without a report:** 47 of 201 sessions whose last run the core recorded as `completed` — 23.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**376,819,893 tokens** over 239 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 238 of 239 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,739,363 | 10,453,945 | 11,126,683 | 376,819,893 |
| messages per session | 129 | 220 | 352 | 473 | 27,578 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 72 | 34.3% |
| `reviewer` | 71 | 33.8% |
| `atomaton` | 57 | 27.1% |
| `designer` | 9 | 4.3% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,317 | 176 | 93 | 4.1% |
| `read` | 2,207 | 30 | 0 | 1.4% |
| `grep` | 694 | 7 | 2 | 1% |
| `edit` | 544 | 8 | 0 | 1.5% |
| `fetch` | 460 | 64 | 0 | 13.9% |
| `write` | 452 | 7 | 0 | 1.5% |
| `get_check_runs` | 172 | 4 | 0 | 2.3% |
| `commit_and_push` | 155 | 11 | 0 | 7.1% |
| `get_pr` | 150 | 0 | 0 | 0% |
| `check_merge_readiness` | 142 | 0 | 0 | 0% |
| `load_skill` | 133 | 0 | 0 | 0% |
| `get_issue` | 129 | 0 | 0 | 0% |
| `list` | 119 | 2 | 0 | 1.7% |
| `get_issue_comments` | 105 | 0 | 0 | 0% |
| `glob` | 104 | 0 | 0 | 0% |
| `create_pr` | 97 | 4 | 0 | 4.1% |
| `get_pr_diff` | 95 | 0 | 0 | 0% |
| `get_branch` | 87 | 0 | 0 | 0% |
| `get_pr_reviews` | 87 | 0 | 0 | 0% |
| `merge_pr` | 70 | 0 | 0 | 0% |
| `list_pr_review_comments` | 63 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `request_close_issue` | 48 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 45 | 0 | 0 | 0% |
| `publish_draft` | 44 | 0 | 0 | 0% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `search_issues` | 28 | 0 | 0 | 0% |
| `list_prs` | 20 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `sync_branch` | 9 | 4 | 0 | 44.4% |
| `delegate` | 8 | 0 | 0 | 0% |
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
| `other` | 2,968 | 68.8% |
| `edit` | 906 | 21% |
| `search` | 213 | 4.9% |
| `open` | 139 | 3.2% |
| `verify` | 91 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 111 | 83.5% |
| `web-search` | 8 | 6% |
| `vector-design` | 5 | 3.8% |
| `pipeline-setup` | 3 | 2.3% |
| `invariant-shape` | 2 | 1.5% |
| `visual-design` | 2 | 1.5% |
| `environment` | 1 | 0.8% |
| `secrets-in-a-check` | 1 | 0.8% |

## All time

221 sessions.

**Ran to an end without a report:** 47 of 201 sessions whose last run the core recorded as `completed` — 23.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 11 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**376,819,893 tokens** over 239 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 238 of 239 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,739,363 | 10,453,945 | 11,126,683 | 376,819,893 |
| messages per session | 123 | 218 | 352 | 473 | 27,636 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 82 | 37.1% |
| `reviewer` | 71 | 32.1% |
| `atomaton` | 57 | 25.8% |
| `designer` | 10 | 4.5% |
| `architect` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,317 | 176 | 93 | 4.1% |
| `read` | 2,207 | 30 | 0 | 1.4% |
| `grep` | 694 | 7 | 2 | 1% |
| `edit` | 544 | 8 | 0 | 1.5% |
| `fetch` | 460 | 64 | 0 | 13.9% |
| `write` | 452 | 7 | 0 | 1.5% |
| `get_check_runs` | 172 | 4 | 0 | 2.3% |
| `commit_and_push` | 155 | 11 | 0 | 7.1% |
| `get_pr` | 150 | 0 | 0 | 0% |
| `check_merge_readiness` | 142 | 0 | 0 | 0% |
| `load_skill` | 133 | 0 | 0 | 0% |
| `get_issue` | 129 | 0 | 0 | 0% |
| `list` | 119 | 2 | 0 | 1.7% |
| `get_issue_comments` | 105 | 0 | 0 | 0% |
| `glob` | 104 | 0 | 0 | 0% |
| `create_pr` | 97 | 4 | 0 | 4.1% |
| `get_pr_diff` | 95 | 0 | 0 | 0% |
| `get_branch` | 87 | 0 | 0 | 0% |
| `get_pr_reviews` | 87 | 0 | 0 | 0% |
| `merge_pr` | 70 | 0 | 0 | 0% |
| `list_pr_review_comments` | 63 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `request_close_issue` | 48 | 1 | 0 | 2.1% |
| `launch_sub_agent` | 45 | 0 | 0 | 0% |
| `publish_draft` | 44 | 0 | 0 | 0% |
| `update_pr` | 44 | 3 | 0 | 6.8% |
| `search_issues` | 28 | 0 | 0 | 0% |
| `list_prs` | 20 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `sync_branch` | 9 | 4 | 0 | 44.4% |
| `delegate` | 8 | 0 | 0 | 0% |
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
| `other` | 2,968 | 68.8% |
| `edit` | 906 | 21% |
| `search` | 213 | 4.9% |
| `open` | 139 | 3.2% |
| `verify` | 91 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 111 | 83.5% |
| `web-search` | 8 | 6% |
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
