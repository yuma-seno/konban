# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2027-01-02.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 12 | 8.3% | 191 | 674 | 23 | 7.9 |
| Last 30 days | 2,346 | 2.7% | 71 | 2,070 | 4 | 17.4 |
| Last year | 2,346 | 2.7% | 71 | 2,070 | 4 | 17.4 |
| All time | 2,346 | 2.7% | 71 | 2,070 | 4 | 17.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,282 |
| `failed` | 45 |
| `context_limit` | 18 |
| `stopped` | 1 |

## Last 7 days

12 sessions.

**Ran to an end without a report:** 3 of 11 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**10,600,748 tokens** over 7 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**67.1% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,418,121 | 2,417,840 | 2,417,840 | 2,417,840 | 10,600,748 |
| messages per session | 60 | 91 | 114 | 114 | 758 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 6 | 50% |
| `reviewer` | 6 | 50% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `read` | 190 | 0 | 0 | 0% |
| `bash` | 55 | 7 | 0 | 12.7% |
| `grep` | 35 | 0 | 0 | 0% |
| `fetch` | 12 | 0 | 0 | 0% |
| `get_issue_comments` | 9 | 0 | 0 | 0% |
| `load_skill` | 8 | 0 | 0 | 0% |
| `commit_and_push` | 7 | 0 | 0 | 0% |
| `edit` | 6 | 0 | 0 | 0% |
| `check_merge_readiness` | 5 | 0 | 0 | 0% |
| `get_pr` | 4 | 0 | 0 | 0% |
| `hand_off_after_ci` | 3 | 0 | 0 | 0% |
| `search_issues` | 3 | 0 | 0 | 0% |
| `delegate` | 2 | 0 | 0 | 0% |
| `glob` | 2 | 0 | 0 | 0% |
| `list` | 2 | 0 | 0 | 0% |
| `list_workflow_runs` | 2 | 0 | 0 | 0% |
| `read_public_thread` | 2 | 0 | 0 | 0% |
| `update_pr` | 2 | 0 | 0 | 0% |
| `delegate_readonly` | 1 | 0 | 0 | 0% |
| `get_check_runs` | 1 | 0 | 0 | 0% |
| `get_issue` | 1 | 0 | 0 | 0% |
| `get_pr_diff` | 1 | 0 | 0 | 0% |
| `search_remote_code` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 36 | 65.5% |
| `edit` | 5 | 9.1% |
| `open` | 5 | 9.1% |
| `search` | 5 | 9.1% |
| `verify` | 4 | 7.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 8 | 100% |

## Last 30 days

316 sessions.

**Ran to an end without a report:** 78 of 306 sessions whose last run the core recorded as `completed` — 25.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**466,792,253 tokens** over 334 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 333 of 334 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 771,411 | 3,482,260 | 9,636,881 | 11,126,683 | 466,792,253 |
| messages per session | 109 | 218 | 388 | 620 | 36,879 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 117 | 37% |
| `engineer` | 109 | 34.5% |
| `atomaton` | 75 | 23.7% |
| `designer` | 12 | 3.8% |
| `architect` | 3 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,222 | 244 | 138 | 3.9% |
| `read` | 3,189 | 41 | 0 | 1.3% |
| `grep` | 1,071 | 15 | 2 | 1.4% |
| `edit` | 785 | 12 | 0 | 1.5% |
| `fetch` | 563 | 72 | 0 | 12.8% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 233 | 7 | 0 | 3% |
| `commit_and_push` | 219 | 14 | 0 | 6.4% |
| `check_merge_readiness` | 208 | 0 | 0 | 0% |
| `get_pr` | 206 | 0 | 0 | 0% |
| `list` | 196 | 5 | 0 | 2.6% |
| `load_skill` | 171 | 0 | 0 | 0% |
| `get_issue` | 170 | 0 | 0 | 0% |
| `glob` | 159 | 1 | 0 | 0.6% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `get_issue_comments` | 147 | 0 | 0 | 0% |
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
| `hand_off_after_ci` | 3 | 0 | 0 | 0% |
| `list_workflow_runs` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `read_public_thread` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,996 | 64.2% |
| `edit` | 1,090 | 17.5% |
| `search` | 685 | 11% |
| `open` | 298 | 4.8% |
| `verify` | 153 | 2.5% |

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

316 sessions.

**Ran to an end without a report:** 78 of 306 sessions whose last run the core recorded as `completed` — 25.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**466,792,253 tokens** over 334 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 333 of 334 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 771,411 | 3,482,260 | 9,636,881 | 11,126,683 | 466,792,253 |
| messages per session | 109 | 218 | 388 | 620 | 36,879 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 117 | 37% |
| `engineer` | 109 | 34.5% |
| `atomaton` | 75 | 23.7% |
| `designer` | 12 | 3.8% |
| `architect` | 3 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,222 | 244 | 138 | 3.9% |
| `read` | 3,189 | 41 | 0 | 1.3% |
| `grep` | 1,071 | 15 | 2 | 1.4% |
| `edit` | 785 | 12 | 0 | 1.5% |
| `fetch` | 563 | 72 | 0 | 12.8% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 233 | 7 | 0 | 3% |
| `commit_and_push` | 219 | 14 | 0 | 6.4% |
| `check_merge_readiness` | 208 | 0 | 0 | 0% |
| `get_pr` | 206 | 0 | 0 | 0% |
| `list` | 196 | 5 | 0 | 2.6% |
| `load_skill` | 171 | 0 | 0 | 0% |
| `get_issue` | 170 | 0 | 0 | 0% |
| `glob` | 159 | 1 | 0 | 0.6% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `get_issue_comments` | 147 | 0 | 0 | 0% |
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
| `hand_off_after_ci` | 3 | 0 | 0 | 0% |
| `list_workflow_runs` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `read_public_thread` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,996 | 64.2% |
| `edit` | 1,090 | 17.5% |
| `search` | 685 | 11% |
| `open` | 298 | 4.8% |
| `verify` | 153 | 2.5% |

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

346 sessions.

**Ran to an end without a report:** 78 of 306 sessions whose last run the core recorded as `completed` — 25.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 30 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**466,792,253 tokens** over 334 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 333 of 334 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 771,411 | 3,482,260 | 9,636,881 | 11,126,683 | 466,792,253 |
| messages per session | 91 | 212 | 388 | 620 | 37,030 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 135 | 39% |
| `engineer` | 120 | 34.7% |
| `atomaton` | 75 | 21.7% |
| `designer` | 13 | 3.8% |
| `architect` | 3 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,222 | 244 | 138 | 3.9% |
| `read` | 3,189 | 41 | 0 | 1.3% |
| `grep` | 1,071 | 15 | 2 | 1.4% |
| `edit` | 785 | 12 | 0 | 1.5% |
| `fetch` | 563 | 72 | 0 | 12.8% |
| `write` | 491 | 7 | 0 | 1.4% |
| `get_check_runs` | 233 | 7 | 0 | 3% |
| `commit_and_push` | 219 | 14 | 0 | 6.4% |
| `check_merge_readiness` | 208 | 0 | 0 | 0% |
| `get_pr` | 206 | 0 | 0 | 0% |
| `list` | 196 | 5 | 0 | 2.6% |
| `load_skill` | 171 | 0 | 0 | 0% |
| `get_issue` | 170 | 0 | 0 | 0% |
| `glob` | 159 | 1 | 0 | 0.6% |
| `create_pr` | 157 | 15 | 0 | 9.6% |
| `get_issue_comments` | 147 | 0 | 0 | 0% |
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
| `hand_off_after_ci` | 3 | 0 | 0 | 0% |
| `list_workflow_runs` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 0 | 0 | 0% |
| `read_public_thread` | 2 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,996 | 64.2% |
| `edit` | 1,090 | 17.5% |
| `search` | 685 | 11% |
| `open` | 298 | 4.8% |
| `verify` | 153 | 2.5% |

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
| `atomaton-github-mcp/get_issue_comments` | 8 | 24 | 3.0 | `api graphql` 16, `issue view` 8 |
| `atomaton-github-mcp/update_pr` | 2 | 16 | 8.0 | `api repos/:repo/issues/:n` 6, `api repos/:repo/issues/:n/comments` 4, `api repos/:repo/collaborators` 2, `pr edit` 2, `pr view` 2 |
| `atomaton-github-mcp/hand_off_after_ci` | 2 | 10 | 5.0 | `api repos/:repo/issues/:n` 4, `api repos/:repo/issues/:n/comments` 2, `issue comment` 2, `pr view` 2 |
| `atomaton-github-mcp/get_pr_diff` | 6 | 7 | 1.2 | `api repos/:repo/pulls/:n` 6, `api repos/:repo/pulls/:n/files` 1 |
| `atomaton-github-mcp/get_pr` | 6 | 6 | 1.0 | `pr view` 6 |
| `atomaton-github-mcp/get_pr_reviews` | 4 | 4 | 1.0 | `pr view` 4 |
| `atomaton-github-mcp/get_issue` | 1 | 3 | 3.0 | `api graphql` 2, `issue view` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 2 | 2 | 1.0 | `api repos/:repo/actions/runs` 1, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 1 |
| `atomaton-github-mcp/search_remote_code` | 1 | 2 | 2.0 | `api rate_limit` 1, `search code` 1 |
| `atomaton-github-mcp/get_check_runs` | 1 | 1 | 1.0 | `api repos/:repo/commits/atomaton/update-v0.46.5/check-runs` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 1 | 1 | 1.0 | `api repos/:repo/pulls/:n/comments` 1 |
| `atomaton-files-mcp/read` | 650 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 64 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 58 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 34 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 33 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 11 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 4 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 2 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 2 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 2 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/list@untrusted` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Validate PR** | (all) | 119 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 26 |
| Atomaton Validate PR | `release download` | 15 |
| Atomaton Validate PR | `pr view` | 12 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/04d97831df933be26410649785e346d84b3edf98/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Validate PR | `issue list` | 5 |
| Atomaton Validate PR | `api graphql` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/a54ab0f1dfda6fac4ee9cf08fe3a8f5afa8c293d/check-runs` | 4 |
| Atomaton Validate PR | `workflow run` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/67833b2f493ddb00dad2b29695124232f4683cc0...04d97831df933be26410649785e346d84b3edf98` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/67833b2f493ddb00dad2b29695124232f4683cc0...a54ab0f1dfda6fac4ee9cf08fe3a8f5afa8c293d` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/04d97831df933be26410649785e346d84b3edf98/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a54ab0f1dfda6fac4ee9cf08fe3a8f5afa8c293d/statuses` | 1 |
| **Atomaton Patrol** | (all) | 43 |
| Atomaton Patrol | `api graphql` | 14 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 3 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |

Total: 162 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2027-01-02 04:00 | 3 | 67 | 0 | Atomaton Patrol: 65, Atomaton New Release: 2 |
| 2027-01-02 05:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2027-01-02 06:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2027-01-02 07:00 | 3 | 55 | 0 | Atomaton Patrol: 53, Atomaton New Release: 2 |
| 2027-01-02 08:00 | 3 | 56 | 0 | Atomaton Patrol: 54, Atomaton New Release: 2 |
| 2027-01-02 09:00 | 6 | 141 | 24 | Atomaton Patrol: 22, Atomaton Validate PR: 119 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2027-01-02 04:00 | 4821 / 5000 | 4957 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-02 05:00 | 4973 / 5000 | 4992 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-02 06:00 | 4988 / 5000 | 4994 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-02 07:00 | 4985 / 5000 | 4990 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-02 08:00 | 4988 / 5000 | 4996 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-02 09:00 | 4996 / 5000 | 4992 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **53245902061#1** |  |  | 2 | 0 |  |  |
| 53245902061 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53245902061 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53248687531#1** |  |  | 20 | 0 | 6 | 0 |
| 53248687531 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53248687531 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53248687531 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53248687531 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53248687531 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53248687531 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53248687531 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53248687531 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53248687531 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53248687531 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53251718586#1** |  |  | 33 | 0 | 5 | 8 |
| 53251718586 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53251718586 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53251718586 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53251718586 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53251718586 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53251718586 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53251718586 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53251718586 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53251718586 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53251718586 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53251718586 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53251842910#1** |  |  | 2 | 0 |  |  |
| 53251842910 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53251842910 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53254670136#1** |  |  | 20 | 0 | 8 | 2 |
| 53254670136 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53254670136 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53254670136 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53254670136 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53254670136 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53254670136 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53254670136 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53254670136 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53254670136 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53254670136 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53257954890#1** |  |  | 34 | 0 | 8 | 6 |
| 53257954890 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53257954890 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53257954890 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53257954890 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53257954890 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53257954890 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53257954890 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53257954890 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53257954890 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53257954890 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53257954890 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53258111973#1** |  |  | 2 | 0 |  |  |
| 53258111973 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53258111973 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53261208407#1** |  |  | 19 | 0 | 3 | 1 |
| 53261208407 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53261208407 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53261208407 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53261208407 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53261208407 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53261208407 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53261208407 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53261208407 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53261208407 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53261208407 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53263806477#1** |  |  | 33 | 0 | 5 | 4 |
| 53263806477 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53263806477 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53263806477 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53263806477 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53263806477 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53263806477 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53263806477 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53263806477 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53263806477 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53263806477 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53263806477 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53263879053#1** |  |  | 2 | 0 |  |  |
| 53263879053 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53263879053 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53266702705#1** |  |  | 20 | 0 | 8 | 0 |
| 53266702705 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53266702705 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53266702705 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53266702705 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53266702705 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53266702705 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53266702705 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53266702705 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 53266702705 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53266702705 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53269894521#1** |  |  | 33 | 0 | 6 | 4 |
| 53269894521 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53269894521 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53269894521 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53269894521 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53269894521 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53269894521 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53269894521 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53269894521 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 53269894521 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53269894521 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53269894521 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53270033557#1** |  |  | 2 | 0 |  |  |
| 53270033557 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53270033557 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53272748726#1** |  |  | 21 | 0 | -12 | 0 |
| 53272748726 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53272748726 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53272748726 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53272748726 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53272748726 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53272748726 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |  |  |
| 53272748726 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53272748726 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53272748726 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53272748726 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53275917698#1** |  |  | 22 | 0 | 4 | 4 |
| 53275917698 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53275917698 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53275917698 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 53275917698 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53275917698 | Atomaton Patrol / dashboard | `api graphql` | 14 |  |  |  |
| 53275917698 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53276038177#1** |  |  | 15 | 1 |  |  |
| 53276038177 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53276038177 | Atomaton Validate PR / validate | `api repos/:repo/commits/a54ab0f1dfda6fac4ee9cf08fe3a8f5afa8c293d/check-runs` | 2 |  |  |  |
| 53276038177 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53276038177 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53276038177 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 53276038177 | Atomaton Validate PR / validate | `api repos/:repo/compare/67833b2f493ddb00dad2b29695124232f4683cc0...a54ab0f1dfda6fac4ee9cf08fe3a8f5afa8c293d` | 1 |  |  |  |
| 53276038177 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53276038177 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53276038177 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53276038177 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 53276038177 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **53276334961#1** |  |  | 30 | 8 |  |  |
| 53276334961 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 11 |  |  |  |
| 53276334961 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 53276334961 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53276334961 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53276334961 | Atomaton Validate PR / validate | `api repos/:repo/commits/a54ab0f1dfda6fac4ee9cf08fe3a8f5afa8c293d/check-runs` | 2 |  |  |  |
| 53276334961 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 53276334961 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53276334961 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53276334961 | Atomaton Validate PR / validate | `api repos/:repo/commits/a54ab0f1dfda6fac4ee9cf08fe3a8f5afa8c293d/statuses` | 1 |  |  |  |
| 53276334961 | Atomaton Validate PR / validate | `api repos/:repo/compare/67833b2f493ddb00dad2b29695124232f4683cc0...a54ab0f1dfda6fac4ee9cf08fe3a8f5afa8c293d` | 1 |  |  |  |
| 53276334961 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53276334961 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53276334961 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **53276818797#1** |  |  | 15 | 1 |  |  |
| 53276818797 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53276818797 | Atomaton Validate PR / validate | `api repos/:repo/commits/04d97831df933be26410649785e346d84b3edf98/check-runs` | 2 |  |  |  |
| 53276818797 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53276818797 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53276818797 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 53276818797 | Atomaton Validate PR / validate | `api repos/:repo/compare/67833b2f493ddb00dad2b29695124232f4683cc0...04d97831df933be26410649785e346d84b3edf98` | 1 |  |  |  |
| 53276818797 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53276818797 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53276818797 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53276818797 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 53276818797 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **53276928097#1** |  |  | 14 | 1 |  |  |
| 53276928097 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53276928097 | Atomaton Validate PR / validate | `api repos/:repo/commits/04d97831df933be26410649785e346d84b3edf98/check-runs` | 2 |  |  |  |
| 53276928097 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53276928097 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53276928097 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53276928097 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53276928097 | Atomaton Validate PR / validate | `api repos/:repo/compare/67833b2f493ddb00dad2b29695124232f4683cc0...04d97831df933be26410649785e346d84b3edf98` | 1 |  |  |  |
| 53276928097 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53276928097 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53276928097 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| **53277098298#1** |  |  | 45 | 13 |  |  |
| 53277098298 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 12 |  |  |  |
| 53277098298 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 53277098298 | Atomaton Validate PR / validate | `api graphql` | 4 |  |  |  |
| 53277098298 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 53277098298 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 53277098298 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53277098298 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 53277098298 | Atomaton Validate PR / validate | `api repos/:repo/commits/04d97831df933be26410649785e346d84b3edf98/check-runs` | 2 |  |  |  |
| 53277098298 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53277098298 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53277098298 | Atomaton Validate PR / validate | `api repos/:repo/commits/04d97831df933be26410649785e346d84b3edf98/statuses` | 1 |  |  |  |
| 53277098298 | Atomaton Validate PR / validate | `api repos/:repo/compare/67833b2f493ddb00dad2b29695124232f4683cc0...04d97831df933be26410649785e346d84b3edf98` | 1 |  |  |  |
| 53277098298 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53277098298 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 53277098298 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
