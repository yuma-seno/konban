# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-15.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,433 | 1.5% | 71 | 1,848 | 4 | 16.8 |
| Last 30 days | 2,244 | 2.8% | 72 | 2,070 | 4 | 18.0 |
| Last year | 2,244 | 2.8% | 72 | 2,070 | 4 | 18.0 |
| All time | 2,244 | 2.8% | 72 | 2,070 | 4 | 18.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,181 |
| `failed` | 44 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

167 sessions.

**Ran to an end without a report:** 52 of 167 sessions whose last run the core recorded as `completed` — 31.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**328,583,624 tokens** over 212 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.4% of that prompt was served from cache**, over the 211 of 212 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 848,740 | 3,739,363 | 10,453,945 | 11,126,683 | 328,583,624 |
| messages per session | 145 | 237 | 535 | 604 | 24,620 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 58 | 34.7% |
| `atomaton` | 50 | 29.9% |
| `engineer` | 50 | 29.9% |
| `designer` | 8 | 4.8% |
| `architect` | 1 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,715 | 133 | 93 | 3.6% |
| `read` | 1,923 | 27 | 0 | 1.4% |
| `grep` | 679 | 12 | 0 | 1.8% |
| `edit` | 577 | 12 | 0 | 2.1% |
| `fetch` | 413 | 59 | 0 | 14.3% |
| `write` | 194 | 4 | 0 | 2.1% |
| `get_check_runs` | 147 | 5 | 0 | 3.4% |
| `commit_and_push` | 138 | 10 | 0 | 7.2% |
| `check_merge_readiness` | 130 | 0 | 0 | 0% |
| `get_pr` | 122 | 0 | 0 | 0% |
| `list` | 106 | 3 | 0 | 2.8% |
| `glob` | 96 | 1 | 0 | 1% |
| `get_issue` | 94 | 0 | 0 | 0% |
| `create_pr` | 92 | 4 | 0 | 4.3% |
| `load_skill` | 92 | 0 | 0 | 0% |
| `get_issue_comments` | 83 | 0 | 0 | 0% |
| `get_pr_diff` | 67 | 0 | 0 | 0% |
| `get_branch` | 66 | 0 | 0 | 0% |
| `get_pr_reviews` | 66 | 0 | 0 | 0% |
| `create_sub_issue` | 54 | 1 | 0 | 1.9% |
| `merge_pr` | 54 | 0 | 0 | 0% |
| `update_pr` | 50 | 4 | 0 | 8% |
| `request_close_issue` | 44 | 1 | 0 | 2.3% |
| `launch_sub_agent` | 41 | 0 | 0 | 0% |
| `publish_draft` | 41 | 0 | 0 | 0% |
| `list_pr_review_comments` | 37 | 0 | 0 | 0% |
| `search_issues` | 26 | 0 | 0 | 0% |
| `list_prs` | 17 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 1 | 0 | 9.1% |
| `search_remote_code` | 11 | 5 | 0 | 45.5% |
| `sync_branch` | 9 | 5 | 0 | 55.6% |
| `delegate` | 8 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `create_root_issue` | 6 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `delegate_readonly_large` | 3 | 0 | 0 | 0% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,425 | 65.3% |
| `search` | 529 | 14.2% |
| `edit` | 439 | 11.8% |
| `open` | 218 | 5.9% |
| `verify` | 104 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 73 | 79.3% |
| `web-search` | 7 | 7.6% |
| `vector-design` | 3 | 3.3% |
| `environment` | 2 | 2.2% |
| `invariant-shape` | 2 | 2.2% |
| `visual-design` | 2 | 2.2% |
| `gh-actions-surface` | 1 | 1.1% |
| `pipeline-setup` | 1 | 1.1% |
| `secrets-in-a-check` | 1 | 1.1% |

## Last 30 days

256 sessions.

**Ran to an end without a report:** 68 of 247 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**444,201,859 tokens** over 290 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91% of that prompt was served from cache**, over the 289 of 290 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 862,441 | 3,707,772 | 10,453,945 | 11,126,683 | 444,201,859 |
| messages per session | 129 | 221 | 473 | 604 | 34,058 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 89 | 34.8% |
| `engineer` | 88 | 34.4% |
| `atomaton` | 67 | 26.2% |
| `designer` | 11 | 4.3% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,749 | 218 | 124 | 3.8% |
| `read` | 2,920 | 41 | 0 | 1.4% |
| `grep` | 965 | 13 | 2 | 1.3% |
| `edit` | 765 | 12 | 0 | 1.6% |
| `fetch` | 537 | 72 | 0 | 13.4% |
| `write` | 488 | 7 | 0 | 1.4% |
| `get_check_runs` | 220 | 7 | 0 | 3.2% |
| `commit_and_push` | 190 | 14 | 0 | 7.4% |
| `get_pr` | 189 | 0 | 0 | 0% |
| `check_merge_readiness` | 177 | 0 | 0 | 0% |
| `list` | 172 | 3 | 0 | 1.7% |
| `get_issue` | 160 | 0 | 0 | 0% |
| `load_skill` | 156 | 0 | 0 | 0% |
| `glob` | 147 | 1 | 0 | 0.7% |
| `get_issue_comments` | 133 | 0 | 0 | 0% |
| `create_pr` | 124 | 5 | 0 | 4% |
| `get_pr_diff` | 120 | 0 | 0 | 0% |
| `get_branch` | 109 | 0 | 0 | 0% |
| `get_pr_reviews` | 107 | 0 | 0 | 0% |
| `merge_pr` | 87 | 0 | 0 | 0% |
| `create_sub_issue` | 74 | 2 | 0 | 2.7% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `request_close_issue` | 70 | 1 | 0 | 1.4% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `launch_sub_agent` | 54 | 0 | 0 | 0% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate` | 10 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,789 | 65.9% |
| `edit` | 1,009 | 17.6% |
| `search` | 562 | 9.8% |
| `open` | 251 | 4.4% |
| `verify` | 138 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 131 | 84% |
| `web-search` | 8 | 5.1% |
| `vector-design` | 6 | 3.8% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.3% |
| `invariant-shape` | 2 | 1.3% |
| `visual-design` | 2 | 1.3% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## Last year

256 sessions.

**Ran to an end without a report:** 68 of 247 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**444,201,859 tokens** over 290 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91% of that prompt was served from cache**, over the 289 of 290 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 862,441 | 3,707,772 | 10,453,945 | 11,126,683 | 444,201,859 |
| messages per session | 129 | 221 | 473 | 604 | 34,058 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 89 | 34.8% |
| `engineer` | 88 | 34.4% |
| `atomaton` | 67 | 26.2% |
| `designer` | 11 | 4.3% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,749 | 218 | 124 | 3.8% |
| `read` | 2,920 | 41 | 0 | 1.4% |
| `grep` | 965 | 13 | 2 | 1.3% |
| `edit` | 765 | 12 | 0 | 1.6% |
| `fetch` | 537 | 72 | 0 | 13.4% |
| `write` | 488 | 7 | 0 | 1.4% |
| `get_check_runs` | 220 | 7 | 0 | 3.2% |
| `commit_and_push` | 190 | 14 | 0 | 7.4% |
| `get_pr` | 189 | 0 | 0 | 0% |
| `check_merge_readiness` | 177 | 0 | 0 | 0% |
| `list` | 172 | 3 | 0 | 1.7% |
| `get_issue` | 160 | 0 | 0 | 0% |
| `load_skill` | 156 | 0 | 0 | 0% |
| `glob` | 147 | 1 | 0 | 0.7% |
| `get_issue_comments` | 133 | 0 | 0 | 0% |
| `create_pr` | 124 | 5 | 0 | 4% |
| `get_pr_diff` | 120 | 0 | 0 | 0% |
| `get_branch` | 109 | 0 | 0 | 0% |
| `get_pr_reviews` | 107 | 0 | 0 | 0% |
| `merge_pr` | 87 | 0 | 0 | 0% |
| `create_sub_issue` | 74 | 2 | 0 | 2.7% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `request_close_issue` | 70 | 1 | 0 | 1.4% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `launch_sub_agent` | 54 | 0 | 0 | 0% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate` | 10 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,789 | 65.9% |
| `edit` | 1,009 | 17.6% |
| `search` | 562 | 9.8% |
| `open` | 251 | 4.4% |
| `verify` | 138 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 131 | 84% |
| `web-search` | 8 | 5.1% |
| `vector-design` | 6 | 3.8% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.3% |
| `invariant-shape` | 2 | 1.3% |
| `visual-design` | 2 | 1.3% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## All time

268 sessions.

**Ran to an end without a report:** 68 of 247 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 12 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**444,201,859 tokens** over 290 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91% of that prompt was served from cache**, over the 289 of 290 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 862,441 | 3,707,772 | 10,453,945 | 11,126,683 | 444,201,859 |
| messages per session | 124 | 221 | 473 | 604 | 34,119 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 99 | 36.9% |
| `reviewer` | 89 | 33.2% |
| `atomaton` | 67 | 25% |
| `designer` | 12 | 4.5% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,749 | 218 | 124 | 3.8% |
| `read` | 2,920 | 41 | 0 | 1.4% |
| `grep` | 965 | 13 | 2 | 1.3% |
| `edit` | 765 | 12 | 0 | 1.6% |
| `fetch` | 537 | 72 | 0 | 13.4% |
| `write` | 488 | 7 | 0 | 1.4% |
| `get_check_runs` | 220 | 7 | 0 | 3.2% |
| `commit_and_push` | 190 | 14 | 0 | 7.4% |
| `get_pr` | 189 | 0 | 0 | 0% |
| `check_merge_readiness` | 177 | 0 | 0 | 0% |
| `list` | 172 | 3 | 0 | 1.7% |
| `get_issue` | 160 | 0 | 0 | 0% |
| `load_skill` | 156 | 0 | 0 | 0% |
| `glob` | 147 | 1 | 0 | 0.7% |
| `get_issue_comments` | 133 | 0 | 0 | 0% |
| `create_pr` | 124 | 5 | 0 | 4% |
| `get_pr_diff` | 120 | 0 | 0 | 0% |
| `get_branch` | 109 | 0 | 0 | 0% |
| `get_pr_reviews` | 107 | 0 | 0 | 0% |
| `merge_pr` | 87 | 0 | 0 | 0% |
| `create_sub_issue` | 74 | 2 | 0 | 2.7% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `request_close_issue` | 70 | 1 | 0 | 1.4% |
| `update_pr` | 57 | 5 | 0 | 8.8% |
| `launch_sub_agent` | 54 | 0 | 0 | 0% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 33 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `delegate` | 10 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `search_code` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,789 | 65.9% |
| `edit` | 1,009 | 17.6% |
| `search` | 562 | 9.8% |
| `open` | 251 | 4.4% |
| `verify` | 138 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 131 | 84% |
| `web-search` | 8 | 5.1% |
| `vector-design` | 6 | 3.8% |
| `pipeline-setup` | 3 | 1.9% |
| `environment` | 2 | 1.3% |
| `invariant-shape` | 2 | 1.3% |
| `visual-design` | 2 | 1.3% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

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
