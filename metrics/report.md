# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2027-01-02.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 10 | 10% | 191 | 674 | 25 | 7.9 |
| Last 30 days | 2,344 | 2.7% | 71 | 2,070 | 4 | 17.4 |
| Last year | 2,344 | 2.7% | 71 | 2,070 | 4 | 17.4 |
| All time | 2,344 | 2.7% | 71 | 2,070 | 4 | 17.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,280 |
| `failed` | 45 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

10 sessions.

**Ran to an end without a report:** 2 of 9 sessions whose last run the core recorded as `completed` — 22.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**10,600,748 tokens** over 7 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**67.1% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,418,121 | 2,417,840 | 2,417,840 | 2,417,840 | 10,600,748 |
| messages per session | 60 | 114 | 114 | 114 | 632 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 5 | 50% |
| `reviewer` | 5 | 50% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 162 | 0 | 0 | 0% |
| `bash` | 45 | 3 | 0 | 6.7% |
| `grep` | 30 | 0 | 0 | 0% |
| `fetch` | 11 | 0 | 0 | 0% |
| `load_skill` | 8 | 0 | 0 | 0% |
| `commit_and_push` | 6 | 0 | 0 | 0% |
| `get_issue_comments` | 6 | 0 | 0 | 0% |
| `check_merge_readiness` | 4 | 0 | 0 | 0% |
| `search_issues` | 3 | 0 | 0 | 0% |
| `delegate` | 2 | 0 | 0 | 0% |
| `edit` | 2 | 0 | 0 | 0% |
| `get_pr` | 2 | 0 | 0 | 0% |
| `hand_off_after_ci` | 2 | 0 | 0 | 0% |
| `list` | 2 | 0 | 0 | 0% |
| `list_workflow_runs` | 2 | 0 | 0 | 0% |
| `update_pr` | 2 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `get_check_runs` | 1 | 0 | 0 | 0% |
| `get_issue` | 1 | 0 | 0 | 0% |
| `get_pr_diff` | 1 | 0 | 0 | 0% |
| `glob` | 1 | 0 | 0 | 0% |
| `search_remote_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27 | 60% |
| `edit` | 5 | 11.1% |
| `open` | 5 | 11.1% |
| `search` | 5 | 11.1% |
| `verify` | 3 | 6.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 8 | 100% |

## Last 30 days

314 sessions.

**Ran to an end without a report:** 77 of 304 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**466,792,253 tokens** over 334 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 333 of 334 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 771,411 | 3,482,260 | 9,636,881 | 11,126,683 | 466,792,253 |
| messages per session | 110 | 218 | 388 | 620 | 36,753 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 116 | 36.9% |
| `engineer` | 108 | 34.4% |
| `atomaton` | 75 | 23.9% |
| `designer` | 12 | 3.8% |
| `architect` | 3 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,212 | 240 | 138 | 3.9% |
| `read` | 3,161 | 41 | 0 | 1.3% |
| `grep` | 1,066 | 15 | 2 | 1.4% |
| `edit` | 781 | 12 | 0 | 1.5% |
| `fetch` | 562 | 72 | 0 | 12.8% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 233 | 7 | 0 | 3% |
| `commit_and_push` | 218 | 14 | 0 | 6.4% |
| `check_merge_readiness` | 207 | 0 | 0 | 0% |
| `get_pr` | 204 | 0 | 0 | 0% |
| `list` | 196 | 5 | 0 | 2.6% |
| `load_skill` | 171 | 0 | 0 | 0% |
| `get_issue` | 170 | 0 | 0 | 0% |
| `glob` | 158 | 1 | 0 | 0.6% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `get_issue_comments` | 144 | 0 | 0 | 0% |
| `get_pr_diff` | 125 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 104 | 0 | 0 | 0% |
| `request_close_issue` | 93 | 1 | 0 | 1.1% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `update_pr` | 59 | 5 | 0 | 8.5% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 37 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 21 | 0 | 0 | 0% |
| `search_remote_code` | 16 | 6 | 0 | 37.5% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
| `delegate` | 13 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate_readonly_large` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `hand_off_after_ci` | 2 | 0 | 0 | 0% |
| `list_workflow_runs` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,987 | 64.2% |
| `edit` | 1,090 | 17.5% |
| `search` | 685 | 11% |
| `open` | 298 | 4.8% |
| `verify` | 152 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 146 | 85.4% |
| `web-search` | 8 | 4.7% |
| `vector-design` | 6 | 3.5% |
| `pipeline-setup` | 3 | 1.8% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## Last year

314 sessions.

**Ran to an end without a report:** 77 of 304 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**466,792,253 tokens** over 334 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 333 of 334 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 771,411 | 3,482,260 | 9,636,881 | 11,126,683 | 466,792,253 |
| messages per session | 110 | 218 | 388 | 620 | 36,753 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 116 | 36.9% |
| `engineer` | 108 | 34.4% |
| `atomaton` | 75 | 23.9% |
| `designer` | 12 | 3.8% |
| `architect` | 3 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,212 | 240 | 138 | 3.9% |
| `read` | 3,161 | 41 | 0 | 1.3% |
| `grep` | 1,066 | 15 | 2 | 1.4% |
| `edit` | 781 | 12 | 0 | 1.5% |
| `fetch` | 562 | 72 | 0 | 12.8% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 233 | 7 | 0 | 3% |
| `commit_and_push` | 218 | 14 | 0 | 6.4% |
| `check_merge_readiness` | 207 | 0 | 0 | 0% |
| `get_pr` | 204 | 0 | 0 | 0% |
| `list` | 196 | 5 | 0 | 2.6% |
| `load_skill` | 171 | 0 | 0 | 0% |
| `get_issue` | 170 | 0 | 0 | 0% |
| `glob` | 158 | 1 | 0 | 0.6% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `get_issue_comments` | 144 | 0 | 0 | 0% |
| `get_pr_diff` | 125 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 104 | 0 | 0 | 0% |
| `request_close_issue` | 93 | 1 | 0 | 1.1% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `update_pr` | 59 | 5 | 0 | 8.5% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 37 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 21 | 0 | 0 | 0% |
| `search_remote_code` | 16 | 6 | 0 | 37.5% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
| `delegate` | 13 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate_readonly_large` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `hand_off_after_ci` | 2 | 0 | 0 | 0% |
| `list_workflow_runs` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,987 | 64.2% |
| `edit` | 1,090 | 17.5% |
| `search` | 685 | 11% |
| `open` | 298 | 4.8% |
| `verify` | 152 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 146 | 85.4% |
| `web-search` | 8 | 4.7% |
| `vector-design` | 6 | 3.5% |
| `pipeline-setup` | 3 | 1.8% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
| `gh-actions-surface` | 1 | 0.6% |
| `secrets-in-a-check` | 1 | 0.6% |

## All time

343 sessions.

**Ran to an end without a report:** 77 of 304 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 29 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**466,792,253 tokens** over 334 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 333 of 334 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 771,411 | 3,482,260 | 9,636,881 | 11,126,683 | 466,792,253 |
| messages per session | 91 | 212 | 388 | 620 | 36,899 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 133 | 38.8% |
| `engineer` | 119 | 34.7% |
| `atomaton` | 75 | 21.9% |
| `designer` | 13 | 3.8% |
| `architect` | 3 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,212 | 240 | 138 | 3.9% |
| `read` | 3,161 | 41 | 0 | 1.3% |
| `grep` | 1,066 | 15 | 2 | 1.4% |
| `edit` | 781 | 12 | 0 | 1.5% |
| `fetch` | 562 | 72 | 0 | 12.8% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 233 | 7 | 0 | 3% |
| `commit_and_push` | 218 | 14 | 0 | 6.4% |
| `check_merge_readiness` | 207 | 0 | 0 | 0% |
| `get_pr` | 204 | 0 | 0 | 0% |
| `list` | 196 | 5 | 0 | 2.6% |
| `load_skill` | 171 | 0 | 0 | 0% |
| `get_issue` | 170 | 0 | 0 | 0% |
| `glob` | 158 | 1 | 0 | 0.6% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `get_issue_comments` | 144 | 0 | 0 | 0% |
| `get_pr_diff` | 125 | 0 | 0 | 0% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `merge_pr` | 104 | 0 | 0 | 0% |
| `request_close_issue` | 93 | 1 | 0 | 1.1% |
| `create_sub_issue` | 85 | 2 | 0 | 2.4% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `update_pr` | 59 | 5 | 0 | 8.5% |
| `publish_draft` | 51 | 0 | 0 | 0% |
| `search_issues` | 37 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `delegate_readonly` | 21 | 0 | 0 | 0% |
| `search_remote_code` | 16 | 6 | 0 | 37.5% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
| `delegate` | 13 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `merge_base_into_branch` | 12 | 1 | 0 | 8.3% |
| `delegate_readonly_large` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `render` | 4 | 0 | 0 | 0% |
| `search_code` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `hand_off_after_ci` | 2 | 0 | 0 | 0% |
| `list_workflow_runs` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,987 | 64.2% |
| `edit` | 1,090 | 17.5% |
| `search` | 685 | 11% |
| `open` | 298 | 4.8% |
| `verify` | 152 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 146 | 85.4% |
| `web-search` | 8 | 4.7% |
| `vector-design` | 6 | 3.5% |
| `pipeline-setup` | 3 | 1.8% |
| `environment` | 2 | 1.2% |
| `invariant-shape` | 2 | 1.2% |
| `visual-design` | 2 | 1.2% |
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
- `diagram`
- `explainer-video`
- `object-design`
- `on-demand-audit`
- `project-bootstrap`
- `reference-repos`
- `screenshot`
- `testing`

## GitHub API calls

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-github-mcp/commit_and_push` | 6 | 68 | 11.3 | `api repos/:repo/issues/:n` 20, `api repos/:repo/issues/:n/comments` 20, `api repos/:repo/pulls/:n/files` 8, `pr list` 6, `run list` 6, `workflow run` 6, `api repos/:repo/actions/runs/:n/jobs` 2 |
| `atomaton-search-mcp/search_issues` | 4 | 43 | 10.8 | `api repos/:repo/issues/comments` 18, `api repos/:repo/issues` 11, `api repos/:repo/issues/:n` 6, `api repos/:repo/issues/:n/comments` 6, `api rate_limit` 2 |
| `atomaton-github-mcp/check_merge_readiness` | 5 | 42 | 8.4 | `api repos/:repo/pulls/:n/files` 7, `api repos/:repo/actions/runs` 5, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/rules/branches/main` 5, `pr view` 5, `api repos/:repo/commits/b51bf666f1a38694b6ff286fa7ded23ae08e601b/check-runs` 2, `api repos/:repo/compare/main...b51bf666f1a38694b6ff286fa7ded23ae08e601b` 2, `api repos/:repo/commits/266aaaab3882e1542250880af687a2120d1811da/check-runs` 1, `api repos/:repo/commits/51dcb0b77527ddc52c3b7cef9196d290ca581002/check-runs` 1, `api repos/:repo/commits/fad9abd0ff7ecb6b258293db27e157ba56418d5a/check-runs` 1, `api repos/:repo/compare/main...266aaaab3882e1542250880af687a2120d1811da` 1, `api repos/:repo/compare/main...51dcb0b77527ddc52c3b7cef9196d290ca581002` 1, `api repos/:repo/compare/main...fad9abd0ff7ecb6b258293db27e157ba56418d5a` 1 |
| `atomaton-github-mcp/get_issue_comments` | 6 | 18 | 3.0 | `api graphql` 12, `issue view` 6 |
| `atomaton-github-mcp/update_pr` | 2 | 16 | 8.0 | `api repos/:repo/issues/:n` 6, `api repos/:repo/issues/:n/comments` 4, `api repos/:repo/collaborators` 2, `pr edit` 2, `pr view` 2 |
| `atomaton-github-mcp/hand_off_after_ci` | 2 | 10 | 5.0 | `api repos/:repo/issues/:n` 4, `api repos/:repo/issues/:n/comments` 2, `issue comment` 2, `pr view` 2 |
| `atomaton-github-mcp/get_pr` | 5 | 5 | 1.0 | `pr view` 5 |
| `atomaton-github-mcp/get_pr_diff` | 5 | 5 | 1.0 | `api repos/:repo/pulls/:n` 5 |
| `atomaton-github-mcp/get_pr_reviews` | 3 | 3 | 1.0 | `pr view` 3 |
| `atomaton-files-mcp/read` | 462 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 64 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 47 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 34 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 33 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 11 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 2 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 2 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 2 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/list@untrusted` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Validate PR** | (all) | 133 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 24 |
| Atomaton Validate PR | `release download` | 23 |
| Atomaton Validate PR | `pr view` | 16 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/61540ee03fa5442daca1042b45ccdf7df1a1df34/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/04c9828792ed0549fa3ea7c622d6eb0e12ab0504...61540ee03fa5442daca1042b45ccdf7df1a1df34` | 5 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Validate PR | `issue list` | 5 |
| Atomaton Validate PR | `api graphql` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/946874f256b0e33e94e3a8a0224cb13d2ac094f1/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/04c9828792ed0549fa3ea7c622d6eb0e12ab0504...946874f256b0e33e94e3a8a0224cb13d2ac094f1` | 4 |
| Atomaton Validate PR | `workflow run` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/61540ee03fa5442daca1042b45ccdf7df1a1df34/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/946874f256b0e33e94e3a8a0224cb13d2ac094f1/statuses` | 1 |
| **Atomaton Runner** | (all) | 109 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 27 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 24 |
| Atomaton Runner | `run list` | 12 |
| Atomaton Runner | `pr view` | 9 |
| Atomaton Runner | `api graphql` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Runner | `api rate_limit` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Runner | `api repos/:repo/commits/61540ee03fa5442daca1042b45ccdf7df1a1df34/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Runner | `workflow run` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 1 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/collaborators` | 1 |
| Atomaton Runner | `api repos/:repo/commits/946874f256b0e33e94e3a8a0224cb13d2ac094f1/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...61540ee03fa5442daca1042b45ccdf7df1a1df34` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| Atomaton Runner | `issue view` | 1 |
| Atomaton Runner | `label create` | 1 |
| Atomaton Runner | `pr list` | 1 |
| **Atomaton Patrol** | (all) | 102 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 31 |
| Atomaton Patrol | `api graphql` | 17 |
| Atomaton Patrol | `api rate_limit` | 14 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/61540ee03fa5442daca1042b45ccdf7df1a1df34/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 1 |
| Atomaton Patrol | `pr view` | 1 |
| **Atomaton Update** | (all) | 21 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Update | `pr list` | 3 |
| Atomaton Update | `api repos/:repo/issues/:n` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api rate_limit` | 1 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Check** | (all) | 10 |
| Atomaton Check | `api repos/:repo/issues/:n` | 2 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |
| Atomaton Check | `api repos/:repo/commits/946874f256b0e33e94e3a8a0224cb13d2ac094f1/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `run list` | 1 |
| Atomaton Check | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 6 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 2 |
| Atomaton New Release | `api rate_limit` | 1 |
| Atomaton New Release | `issue list` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 0 |

Total: 381 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2027-01-01 22:00 | 7 | 110 | 2 | Atomaton Validate PR: 16, Atomaton PR Closed: 14, Atomaton Patrol: 76, Atomaton Deploy: 1, Atomaton Deploy Entry: 1, Atomaton New Release: 2 |
| 2027-01-01 23:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2027-01-02 00:00 | 8 | 101 | 2 | Atomaton Patrol: 54, Atomaton New Release: 6, Atomaton Validate PR: 19, Atomaton Check: 0, Atomaton Update: 22, Atomaton Deploy Entry: 0 |
| 2027-01-02 01:00 | 8 | 146 | 9 | Atomaton Validate PR: 43, Atomaton PR Closed: 14, Atomaton Deploy: 1, Atomaton Check: 10, Atomaton Deploy Entry: 1, Atomaton Patrol: 75, Atomaton New Release: 2 |
| 2027-01-02 02:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2027-01-02 03:00 | 14 | 381 | 61 | Atomaton Patrol: 102, Atomaton Validate PR: 133, Atomaton Check: 10, Atomaton Deploy Entry: 0, Atomaton Update: 21, Atomaton New Release: 6, Atomaton Runner: 109 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2027-01-01 22:00 | 4944 / 5000 | 4986 / 5000 | 30 / 30 | 10 / 10 | 4926 / 5000 | 4883 / 5000 |
| 2027-01-01 23:00 | 4962 / 5000 | 4993 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-02 00:00 | 4987 / 5000 | 4996 / 5000 | 30 / 30 | 10 / 10 | 4959 / 5000 | 4963 / 5000 |
| 2027-01-02 01:00 | 4924 / 5000 | 4978 / 5000 | 30 / 30 | 10 / 10 | 4938 / 5000 | 4909 / 5000 |
| 2027-01-02 02:00 | 4979 / 5000 | 4994 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-02 03:00 | 4868 / 5000 | 4975 / 5000 | 30 / 30 | 10 / 10 | 4789 / 5000 | 4905 / 5000 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **53226934846#1** |  |  | 50 | 0 | 27 | 5 |
| 53226934846 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53226934846 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53226934846 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53226934846 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53226934846 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53226934846 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 18 |  |  |  |
| 53226934846 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53226934846 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53226934846 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53226934846 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53226934846 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53227020459#1** |  |  | 2 | 0 |  |  |
| 53227020459 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53227020459 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53230103211#1** |  |  | 25 | 0 | 18 | 0 |
| 53230103211 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53230103211 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53230103211 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53230103211 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53230103211 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53230103211 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 7 |  |  |  |
| 53230103211 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53230103211 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53230103211 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53230103211 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53233423457#1** |  |  | 33 | 0 | 4 | 5 |
| 53233423457 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53233423457 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53233423457 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53233423457 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53233423457 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53233423457 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53233423457 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53233423457 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53233423457 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53233423457 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53233423457 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53233584942#1** |  |  | 2 | 0 |  |  |
| 53233584942 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53233584942 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53236385528#1** |  |  | 20 | 0 | 6 | 2 |
| 53236385528 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53236385528 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53236385528 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53236385528 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53236385528 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53236385528 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53236385528 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53236385528 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53236385528 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53236385528 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53239617236#1** |  |  | 33 | 0 | 3 | 4 |
| 53239617236 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53239617236 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53239617236 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53239617236 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53239617236 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53239617236 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53239617236 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53239617236 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53239617236 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53239617236 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53239617236 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53239754734#1** |  |  | 2 | 0 |  |  |
| 53239754734 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53239754734 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53241540789#1** |  |  | 4 | 0 |  |  |
| 53241540789 | Atomaton New Release / notify | `api rate_limit` | 1 |  |  |  |
| 53241540789 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53241540789 | Atomaton New Release / notify | `pr list` | 1 |  |  |  |
| 53241540789 | Atomaton New Release / notify | `workflow run` | 1 |  |  |  |
| **53241632153#1** |  |  | 0 | 0 |  |  |
| **53241558836#1** |  |  | 21 | 1 |  |  |
| 53241558836 | Atomaton Update / update | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 53241558836 | Atomaton Update / update | `pr list` | 3 |  |  |  |
| 53241558836 | Atomaton Update / update | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 53241558836 | Atomaton Update / update | `release download` | 2 |  |  |  |
| 53241558836 | Atomaton Update / update | `api rate_limit` | 1 |  |  |  |
| 53241558836 | Atomaton Update / update | `api repos/:repo` | 1 |  |  |  |
| 53241558836 | Atomaton Update / update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |  |  |  |
| 53241558836 | Atomaton Update / update | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 53241558836 | Atomaton Update / update | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53241558836 | Atomaton Update / update | `issue comment` | 1 |  |  |  |
| 53241558836 | Atomaton Update / update | `issue list` | 1 |  |  |  |
| 53241558836 | Atomaton Update / update | `pr create` | 1 |  |  |  |
| 53241558836 | Atomaton Update / update | `pr view` | 1 |  |  |  |
| 53241558836 | Atomaton Update / update | `run list` | 1 |  |  |  |
| 53241558836 | Atomaton Update / update | `workflow run` | 1 |  |  |  |
| **53241644012#1** |  |  | 19 | 1 |  |  |
| 53241644012 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 53241644012 | Atomaton Validate PR / machinery | `api repos/:repo/compare/04c9828792ed0549fa3ea7c622d6eb0e12ab0504...946874f256b0e33e94e3a8a0224cb13d2ac094f1` | 1 |  |  |  |
| 53241644012 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 53241644012 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53241644012 | Atomaton Validate PR / validate | `api repos/:repo/commits/946874f256b0e33e94e3a8a0224cb13d2ac094f1/check-runs` | 2 |  |  |  |
| 53241644012 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53241644012 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53241644012 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 53241644012 | Atomaton Validate PR / validate | `api repos/:repo/compare/04c9828792ed0549fa3ea7c622d6eb0e12ab0504...946874f256b0e33e94e3a8a0224cb13d2ac094f1` | 1 |  |  |  |
| 53241644012 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53241644012 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53241644012 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53241644012 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 53241644012 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **53241746038#1** |  |  | 10 | 1 |  |  |
| 53241746038 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 53241746038 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 53241746038 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 53241746038 | Atomaton Check / signal-validation | `api repos/:repo/commits/946874f256b0e33e94e3a8a0224cb13d2ac094f1/check-runs` | 1 |  |  |  |
| 53241746038 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 53241746038 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 53241746038 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 53241746038 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **53241933472#1** |  |  | 33 | 8 |  |  |
| 53241933472 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 53241933472 | Atomaton Validate PR / machinery | `api repos/:repo/compare/04c9828792ed0549fa3ea7c622d6eb0e12ab0504...946874f256b0e33e94e3a8a0224cb13d2ac094f1` | 1 |  |  |  |
| 53241933472 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 53241933472 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 53241933472 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 53241933472 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53241933472 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53241933472 | Atomaton Validate PR / validate | `api repos/:repo/commits/946874f256b0e33e94e3a8a0224cb13d2ac094f1/check-runs` | 2 |  |  |  |
| 53241933472 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 53241933472 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53241933472 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53241933472 | Atomaton Validate PR / validate | `api repos/:repo/commits/946874f256b0e33e94e3a8a0224cb13d2ac094f1/statuses` | 1 |  |  |  |
| 53241933472 | Atomaton Validate PR / validate | `api repos/:repo/compare/04c9828792ed0549fa3ea7c622d6eb0e12ab0504...946874f256b0e33e94e3a8a0224cb13d2ac094f1` | 1 |  |  |  |
| 53241933472 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53241933472 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53241933472 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **53242387702#1** |  |  | 19 | 1 |  |  |
| 53242387702 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 53242387702 | Atomaton Validate PR / machinery | `api repos/:repo/compare/04c9828792ed0549fa3ea7c622d6eb0e12ab0504...61540ee03fa5442daca1042b45ccdf7df1a1df34` | 1 |  |  |  |
| 53242387702 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 53242387702 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53242387702 | Atomaton Validate PR / validate | `api repos/:repo/commits/61540ee03fa5442daca1042b45ccdf7df1a1df34/check-runs` | 2 |  |  |  |
| 53242387702 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53242387702 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53242387702 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 53242387702 | Atomaton Validate PR / validate | `api repos/:repo/compare/04c9828792ed0549fa3ea7c622d6eb0e12ab0504...61540ee03fa5442daca1042b45ccdf7df1a1df34` | 1 |  |  |  |
| 53242387702 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53242387702 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53242387702 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53242387702 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 53242387702 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **53242524857#1** |  |  | 0 | 0 |  |  |
| **53242514379#1** |  |  | 18 | 1 |  |  |
| 53242514379 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 53242514379 | Atomaton Validate PR / machinery | `api repos/:repo/compare/04c9828792ed0549fa3ea7c622d6eb0e12ab0504...61540ee03fa5442daca1042b45ccdf7df1a1df34` | 1 |  |  |  |
| 53242514379 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 53242514379 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53242514379 | Atomaton Validate PR / validate | `api repos/:repo/commits/61540ee03fa5442daca1042b45ccdf7df1a1df34/check-runs` | 2 |  |  |  |
| 53242514379 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53242514379 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53242514379 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53242514379 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53242514379 | Atomaton Validate PR / validate | `api repos/:repo/compare/04c9828792ed0549fa3ea7c622d6eb0e12ab0504...61540ee03fa5442daca1042b45ccdf7df1a1df34` | 1 |  |  |  |
| 53242514379 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53242514379 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53242514379 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| **53242080072#1** |  |  | 109 | 26 | 36 | 8 |
| 53242080072 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 27 |  |  |  |
| 53242080072 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 24 |  |  |  |
| 53242080072 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 53242080072 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 53242080072 | Atomaton Runner / run | `api graphql` | 5 |  |  |  |
| 53242080072 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 53242080072 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 53242080072 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 53242080072 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 53242080072 | Atomaton Runner / run | `api repos/:repo/commits/61540ee03fa5442daca1042b45ccdf7df1a1df34/check-runs` | 2 |  |  |  |
| 53242080072 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 53242080072 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 53242080072 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 53242080072 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53242080072 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53242080072 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 53242080072 | Atomaton Runner / run | `api repos/:repo/commits/946874f256b0e33e94e3a8a0224cb13d2ac094f1/check-runs` | 1 |  |  |  |
| 53242080072 | Atomaton Runner / run | `api repos/:repo/compare/main...61540ee03fa5442daca1042b45ccdf7df1a1df34` | 1 |  |  |  |
| 53242080072 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 53242080072 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 53242080072 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 53242080072 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 53242080072 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 53242080072 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 53242080072 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **53242593522#1** |  |  | 69 | 9 | 45 | 6 |
| 53242593522 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53242593522 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 53242593522 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53242593522 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 53242593522 | Atomaton Patrol / patrol | `api graphql` | 3 |  |  |  |
| 53242593522 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53242593522 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 53242593522 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53242593522 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53242593522 | Atomaton Patrol / patrol | `api repos/:repo/commits/61540ee03fa5442daca1042b45ccdf7df1a1df34/check-runs` | 1 |  |  |  |
| 53242593522 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 53242593522 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 53242593522 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| 53242593522 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 30 |  |  |  |
| 53242593522 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53242593522 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53242593522 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| **53242773745#1** |  |  | 44 | 13 |  |  |
| 53242773745 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 11 |  |  |  |
| 53242773745 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 53242773745 | Atomaton Validate PR / validate | `api graphql` | 4 |  |  |  |
| 53242773745 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 53242773745 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 53242773745 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53242773745 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53242773745 | Atomaton Validate PR / validate | `api repos/:repo/commits/61540ee03fa5442daca1042b45ccdf7df1a1df34/check-runs` | 2 |  |  |  |
| 53242773745 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53242773745 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53242773745 | Atomaton Validate PR / validate | `api repos/:repo/commits/61540ee03fa5442daca1042b45ccdf7df1a1df34/statuses` | 1 |  |  |  |
| 53242773745 | Atomaton Validate PR / validate | `api repos/:repo/compare/04c9828792ed0549fa3ea7c622d6eb0e12ab0504...61540ee03fa5442daca1042b45ccdf7df1a1df34` | 1 |  |  |  |
| 53242773745 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53242773745 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53242773745 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
