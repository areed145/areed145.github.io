#!/usr/bin/env python3
"""Write data/activity.json for the home page: the contribution calendar for the
last year, the language mix across my own repos, and the most recently pushed
repos. Read-only: it only calls GET endpoints and the GraphQL query below.

Run by .github/workflows/activity.yml once a day. Needs GITHUB_TOKEN.
"""
import json
import os
import sys
import urllib.request
from datetime import datetime, timezone

USER = os.environ.get("GH_USER", "areed145")
TOKEN = os.environ["GITHUB_TOKEN"]
API = "https://api.github.com"
OUT = os.path.join(os.path.dirname(__file__), "..", "data", "activity.json")
# Languages that measure generated output or markup more than code written.
SKIP_LANGS = {"Jupyter Notebook", "HTML", "CSS", "SCSS", "Makefile", "Dockerfile", "Procfile"}


def call(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None)
    req.add_header("Authorization", f"Bearer {TOKEN}")
    req.add_header("Accept", "application/vnd.github+json")
    req.add_header("User-Agent", "activity-json")
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def calendar():
    q = """query($login:String!){ user(login:$login){ contributionsCollection{ contributionCalendar{
      totalContributions weeks{ contributionDays{ date contributionCount } } } } } }"""
    data = call(f"{API}/graphql", {"query": q, "variables": {"login": USER}})
    if "errors" in data:
        sys.exit(f"GraphQL error: {data['errors']}")
    cal = data["data"]["user"]["contributionsCollection"]["contributionCalendar"]
    days = [[d["date"], d["contributionCount"]] for w in cal["weeks"] for d in w["contributionDays"]]
    return {"total": cal["totalContributions"], "days": days}


def repos():
    out, page = [], 1
    while True:
        batch = call(f"{API}/users/{USER}/repos?type=owner&per_page=100&page={page}")
        out += batch
        if len(batch) < 100:
            return [r for r in out if not r["fork"] and not r["private"]]
        page += 1


def main():
    rs = repos()
    langs = {}
    for r in rs:
        if r["archived"] or r["size"] == 0:
            continue
        for name, n in call(r["languages_url"]).items():
            if name not in SKIP_LANGS:
                langs[name] = langs.get(name, 0) + n
    total = sum(langs.values()) or 1
    top = sorted(langs.items(), key=lambda kv: -kv[1])
    languages = [{"name": k, "share": round(v / total, 4)} for k, v in top[:7]]
    rest = 1 - sum(l["share"] for l in languages)
    if rest > 0.001:
        languages.append({"name": "Other", "share": round(rest, 4)})

    user = call(f"{API}/users/{USER}")
    stats = {
        "repos": len(rs),
        "stars": sum(r["stargazers_count"] for r in rs),
        "forks": sum(r["forks_count"] for r in rs),
        "since": user["created_at"][:10],
        "followers": user["followers"],
    }

    recent = sorted((r for r in rs if not r["archived"]), key=lambda r: r["pushed_at"], reverse=True)[:5]
    data = {
        "updated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%MZ"),
        "stats": stats,
        "calendar": calendar(),
        "languages": languages,
        "recent": [{"name": r["name"], "url": r["html_url"], "pushed": r["pushed_at"][:10],
                    "language": r["language"], "description": r["description"]} for r in recent],
    }
    with open(OUT, "w") as f:
        json.dump(data, f, separators=(",", ":"))
        f.write("\n")
    print(f"{data['calendar']['total']} contributions, {len(languages)} languages, {len(recent)} recent repos")


if __name__ == "__main__":
    main()
