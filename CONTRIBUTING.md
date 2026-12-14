# Contributing

Use English unless the owner explicitly requests another language. Read [AGENTS.md](AGENTS.md) and the [EngFlow index](specs/README.md).

```sh
git fetch origin
git switch -c chore/update-checks origin/main
python3 scripts/check.py
python3 -m unittest discover -s scripts
```

Use feature/, fix/, docs/ or chore/ with a short English slug. Draft product changes on the feature branch. Obtain owner acceptance before implementation. Cite applicable feature and requirement IDs in the PR. For routine maintenance, describe the scope and verification directly. Temporary commits are welcome on development branches. Use Conventional Commits such as `chore: update repository checks`. Keep the PR title suitable for the squash commit.

Run the checks above with Python 3.9+. Before requesting integration, run `python3 scripts/check.py --accepted-only` to match the main branch CI policy. When the Node package returns, run npm ci, npm run build and npm test as well. Verify UI changes in an isolated workspace. Resolve review threads and wait for explicit owner confirmation of the final revision before squash merging. Delete the merged branch.

## Releases

VERSION holds the planned stable version. The initial 0.1.0 matches the demo manifest. Bootstrap alone does not warrant a release. Keep package.json and package-lock.json synchronized when present.

Classify changes to the launcher, supported hosts and observable file behavior with semver-bump. Increment patch for compatible fixes and minor for new capabilities. Breaking changes increment minor before 1.0 and major thereafter. Reset lower fields to zero. Document migration steps for breaking changes. Routine maintenance needs no bump.

In a release PR, move the applicable Unreleased notes into a heading such as `## [0.1.0] - YYYY-MM-DD`. Run `python3 scripts/check.py v0.1.0` with the intended tag. After approved integration and release authorization, push the matching annotated vX.Y.Z tag at the verified main tip. The release workflow creates a GitHub draft for review. Publication and npm distribution are separate decisions.
