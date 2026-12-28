#!/usr/bin/env python3
"""Write ops-os/roadmap.js for the Ops OS product page: each phase with how much of it is done, what is open in it,
what shipped lately and what comes next. The GitHub issues are the only source, so to change the roadmap, change an
issue. Read-only: it only calls GET endpoints.

Run by .github/workflows/activity.yml once a day. GITHUB_TOKEN is optional and raises the rate limit.
"""
import json
import os
import re
import urllib.request
from datetime import datetime, timedelta, timezone

OWNER, HUB = "areed145", "relay"
REPOS = [HUB, "lattice", "sigint", "dispatch", "helm", "seer", "conn"]
API = "https://api.github.com"
OUT = os.path.join(os.path.dirname(__file__), "..", "ops-os", "roadmap.js")
PROMISES = os.path.join(os.path.dirname(OUT), "promises.js")
# The page is about the product, so it says "the home" where an issue names one.
PLAIN = [(r"\bat the lake( house)?\b", "at home"), (r"(\b[Tt]he )?\blake house\b", "the home"), (r"\b[Tt]he lake\b", "the home"),
         (r"\bHewie\b", "the home")]
PRIVATE = "Home on Ops OS"  # work inside real homes: the page counts it and doesn't list it
KINDS = {"feature", "gap", "bug"}


def pages(path):
    out, page = [], 1
    while True:
        req = urllib.request.Request(f"{API}/{path}&per_page=100&page={page}")
        req.add_header("Accept", "application/vnd.github+json")
        req.add_header("User-Agent", "roadmap-js")
        if token := os.environ.get("GITHUB_TOKEN"):
            req.add_header("Authorization", f"Bearer {token}")
        with urllib.request.urlopen(req, timeout=30) as r:
            batch = json.load(r)
        out += batch
        if len(batch) < 100:
            return out
        page += 1


def plain(text):
    for pattern, word in PLAIN:
        text = re.sub(pattern, word, text or "")
    return re.sub(r"\*?\*?Done when:\*?\*?\s*", "", text.split("\n---")[0]).replace("`", "").strip()


def item(repo, issue):
    labels = {x["name"].split(":")[-1].strip().lower() for x in issue["labels"]}
    return {
        "id": f"{repo}#{issue['number']}",
        "number": issue["number"],
        "title": plain(issue["title"]),
        "kind": next((k for k in ("bug", "gap", "feature") if k in labels), ""),
        "priority": next((int(x[1]) for x in labels if re.fullmatch(r"p\d", x)), 9),
        "phase": (issue.get("milestone") or {}).get("number") if repo == HUB else None,
        "closed": issue.get("closed_at"),
    }


def build(milestones, open_issues, closed_issues, promised, now):
    """The roadmap from what GitHub says. ``open_issues`` and ``closed_issues`` are items of all seven repos, and
    ``promised`` is the issues that a promise on the page waits for, which go first among those of one priority."""
    def order(i):
        return i["priority"], i["id"] not in promised, i["kind"] != "feature", i["phase"] is None, i["number"]

    private = {m["number"] for m in milestones if m["title"] == PRIVATE}
    open_issues, closed_issues = ([i for i in some if i["phase"] not in private] for some in (open_issues, closed_issues))
    work = sorted((i for i in open_issues if i["kind"] in KINDS), key=order)
    slim = lambda i: {k: i[k] for k in ("id", "title", "kind")}  # noqa: E731
    phases = []
    for m in sorted(milestones, key=lambda m: m["title"]):
        total = m["open_issues"] + m["closed_issues"]
        if total:
            mine = [i for i in work if i["phase"] == m["number"]]
            phases.append({
                "name": plain(re.sub(r"^Phase \d+: ", "", m["title"])),
                "done_when": plain(m["description"]),
                "closed": m["closed_issues"], "total": total,
                "open": [slim(i) for i in mine[:8]],
                "url": None if m["number"] in private else m["html_url"],
            })  # fmt: skip
    phases.sort(key=lambda p: -p["closed"] / p["total"])
    since = (now - timedelta(days=30)).strftime("%Y-%m-%dT%H:%M:%SZ")
    shipped = sorted((i for i in closed_issues if i["kind"] == "feature" and (i["closed"] or "") > since),
                     key=lambda i: i["closed"], reverse=True)
    new = [i for i in work if i["kind"] != "bug"]
    return {
        "as_of": now.strftime("%Y-%m-%d"),
        "shipped": [slim(i) for i in shipped[:7]], "shipped_count": len(shipped),
        "now": [slim(i) for i in new if i["priority"] <= 1][:7],
        "next": [slim(i) for i in new if i["priority"] == 2][:7],
        "next_count": sum(i["priority"] == 2 for i in new),
        "later_count": sum(i["priority"] > 2 for i in new), "bugs": sum(i["kind"] == "bug" for i in work),
        "phases": phases,
    }  # fmt: skip


def main():
    now = datetime.now(timezone.utc)
    since = (now - timedelta(days=30)).strftime("%Y-%m-%dT%H:%M:%SZ")
    is_open, closed = [], []
    for repo in REPOS:
        base = f"repos/{OWNER}/{repo}/issues"
        is_open += [item(repo, i) for i in pages(f"{base}?state=open") if "pull_request" not in i]
        closed += [item(repo, i) for i in pages(f"{base}?state=closed&since={since}")
                   if "pull_request" not in i and i.get("state_reason") != "not_planned"]
    with open(PROMISES, encoding="utf-8") as f:
        promised = set(re.findall(r'"issue": "([\w-]+#\d+)"', f.read()))
    got = build(pages(f"repos/{OWNER}/{HUB}/milestones?state=all"), is_open, closed, promised, now)
    with open(OUT, "w", encoding="utf-8") as f:
        f.write("// Written each day from the GitHub issues by scripts/roadmap.py. To change it, change an issue.\n")
        f.write("const ROADMAP = " + json.dumps(got, indent=1, ensure_ascii=False) + ";\n")
    print(f"{len(got['phases'])} phases, {len(is_open)} open issues, {got['shipped_count']} features shipped in 30 days")


if __name__ == "__main__":
    main()
