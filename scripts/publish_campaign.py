#!/usr/bin/env python3
"""Publish campaign drafts by moving them into the site.

Drafts live in <campaign>/drafts, laid out like site/. They stay out of site/
until they go live, because Quarto links to draft pages from the previous and
next buttons of the pages around them.

Every scheduled post in posts.json has a date. --through publishes the posts
dated on or before a day. Posts without a date are the bench: publish one by
naming it, together with the date it should carry.

Usage:
    python scripts/publish_campaign.py campaigns/merge-into-2027 --through 2027-01-10
    python scripts/publish_campaign.py campaigns/merge-into-2027 --slug zerobus-kafka --date 2027-01-12
    Add --dry-run to list the changes without making them.
"""

import argparse
import datetime
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent


def publish(draft, page, date, dry_run):
    """Move a draft to its page and set it live. Return False if it already is."""
    if not draft.exists():
        return False
    if page.exists():
        raise SystemExit(f"{page} already exists, so {draft} was not published")
    text = draft.read_text()
    text = re.sub(r"^draft: true$", "draft: false", text, count=1, flags=re.M)
    text = re.sub(r'^date: ".*"$', f'date: "{date}"', text, count=1, flags=re.M)
    if not dry_run:
        page.parent.mkdir(parents=True, exist_ok=True)
        page.write_text(text)
        draft.unlink()
    return True


def main():
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    parser.add_argument("campaign", type=pathlib.Path)
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--through", type=datetime.date.fromisoformat)
    group.add_argument("--slug")
    parser.add_argument("--date", type=datetime.date.fromisoformat)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    manifest = json.loads((args.campaign / "posts.json").read_text())
    if args.slug:
        post = next((p for p in manifest["posts"] if p["slug"] == args.slug), None)
        if post is None:
            parser.error(f"unknown slug: {args.slug}")
        date = str(args.date) if args.date else post["date"]
        if not date:
            parser.error("a bench post needs --date")
        due = [(f"tips/{post['path']}.qmd", date)]
    else:
        pages = [(manifest["landing"], manifest["start"])]
        pages += [(f"tips/{p['path']}.qmd", p["date"]) for p in manifest["posts"]]
        due = [(page, d) for page, d in pages if d and d <= str(args.through)]

    changed = 0
    for page, date in due:
        draft = args.campaign / "drafts" / page
        if publish(draft, ROOT / "site" / page, date, args.dry_run):
            changed += 1
            print(f"{date} site/{page}")
    print(f"{changed} page(s) {'would be ' if args.dry_run else ''}published")


if __name__ == "__main__":
    main()
