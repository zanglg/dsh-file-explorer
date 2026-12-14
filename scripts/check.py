"""Validate repository records and extract notes for a stable release."""

import datetime
import json
from pathlib import Path
import re
import sys


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def release_notes(version, tag, log):
    require(tag == f"v{version}", "Tag does not match VERSION")
    heading = rf"^## \[{re.escape(version)}\] - (\d{{4}}-\d{{2}}-\d{{2}})$"
    matches = list(re.finditer(heading, log, re.M))
    require(len(matches) == 1, "Expected one dated release heading")
    datetime.date.fromisoformat(matches[0][1])
    notes = re.split(r"^## ", log[matches[0].end():], maxsplit=1, flags=re.M)[0]
    require(notes.strip(), "Missing release notes")
    return notes.strip()


def check():
    version = Path("VERSION").read_text().strip()
    require(re.fullmatch(r"(?:0|[1-9][0-9]*)(?:\.(?:0|[1-9][0-9]*)){2}", version),
            "Expected a stable SemVer version")
    if Path("package.json").exists():
        package = json.loads(Path("package.json").read_text())
        lock = json.loads(Path("package-lock.json").read_text())
        require(package["version"] == lock["version"] == lock["packages"][""]["version"]
                == version, "Package version mismatch")

    index = Path("specs/README.md").read_text()
    require("Current feature:" in index, "Missing current feature")
    for path in Path("specs").rglob("spec.md"):
        require(str(path.relative_to("specs")) in index, f"Unindexed {path}")
        body = path.read_text()
        if sys.argv[1:] == ["--accepted-only"]:
            require(body.startswith("---\nstatus: accepted\n---\n"),
                    f"Main requires accepted specifications: {path}")
        sections = re.findall(r"^## (.+)$", body, re.M)
        require(sections[:4] == ["Objective", "Scope", "Requirements", "Acceptance Criteria"],
                f"Missing core sections in {path}")
        requirements, acceptance = body.split("## Acceptance Criteria", 1)
        ids = re.findall(r"^- \*\*(REQ-\d+)\*\*", requirements, re.M)
        covered = set(re.findall(r"REQ-\d+", acceptance.split("\n## ")[0]))
        require(ids and len(ids) == len(set(ids)) and set(ids) == covered,
                f"Check requirement coverage in {path}")

    for path in [*Path().glob("*.md"), *Path("specs").rglob("*.md")]:
        for link in re.findall(r"\]\(([^)]+)\)", path.read_text()):
            if not link.startswith(("https://", "http://", "#")):
                require((path.parent / link.split("#")[0]).exists(), f"{path}: {link}")

    log = Path("CHANGELOG.md").read_text()
    require("## [Unreleased]" in log, "Missing Unreleased section")
    if sys.argv[1:] == ["--accepted-only"]:
        print("Integration checks passed")
    elif len(sys.argv) == 2:
        print(release_notes(version, sys.argv[1], log))
    else:
        require(len(sys.argv) == 1, "Usage: python3 scripts/check.py [--accepted-only | vX.Y.Z]")
        print("Repository checks passed")


if __name__ == "__main__":
    check()
