# Contributing

Thank you for helping improve the TiDB fundamentals guide. Corrections to explanations, examples and diagrams are the most useful contributions.

## Report a problem

Open an issue for a wrong or unclear explanation, a broken example, or a diagram that disagrees with its lesson. Include the lesson ID (for example `isolation`), what you expected, and what you saw. For a saved exercise, paste the URL fragment.

## Make a change

1. Fork the repository and create a branch.
2. Edit `index.html`. It holds the lesson data, styles and browser logic. There is no build step or package to install.
3. Open `index.html` in a browser and check the lesson you changed.
4. Run the tests with Node.js 18 or newer:

   ```sh
   node --test tests/*.test.mjs
   ```

5. Open a pull request that says what changed and why.

## Guidelines

- **Keep lesson IDs stable.** Saved links use them in the URL fragment.
- **Match the TiDB version.** The guide describes TiDB 8.5. Check behavior claims against the [TiDB 8.5 documentation](https://docs.pingcap.com/tidb/v8.5/) and say which page supports a change.
- **Keep the example numbers consistent.** The transfer uses accounts 42 and 125 only. See the continuity notes in [diagram-prompts.md](diagram-prompts.md).
- **Keep the guide standalone.** Do not add a runtime dependency, a CDN script or a tracker. Only links to external documentation may need a network.
- **Add a test for model changes.** Changes to the transaction model should extend `tests/tidb-fundamentals.test.mjs`.
- **Keep images small.** Compress diagrams before adding them, and update the placement notes in `diagram-prompts.md`.

## Conduct

This project follows the [Code of Conduct](CODE_OF_CONDUCT.md). Be respectful and constructive in issues and reviews. Maintainers may edit or remove comments and contributions that are abusive or off topic.
