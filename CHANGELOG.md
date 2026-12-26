# mkdocs-material-linter changelog

## 1.5.5 (Unreleased)

- [Fix] `material-blank-lines-spacing` now reports as a warning under tag-based severity settings (e.g. `"warning": "warning"`) and is disabled by `"warning": false`, matching its Warning severity in the README

## 1.5.4 (2026-11-02)

- [Fix] `material-code-block-syntax` and `material-blank-lines-spacing` no longer flag code fence examples nested inside a longer fence (e.g. a ` ``` ` block shown inside a ` ```` ` block). A fence now only closes with at least as many backticks as the one that opened it, matching CommonMark behavior ([#24](https://github.com/mensfeld/mkdocs-material-linter/issues/24))
- [Fix] `material-meta-tags` now reads YAML front matter from `params.frontMatterLines` (markdownlint strips it out of `params.lines`), so pages that do have front matter are no longer always reported as missing it ([#80](https://github.com/mensfeld/mkdocs-material-linter/issues/80))
- [Fix] `material-mermaid-syntax` checks bracket/brace balance across the whole block instead of per line, so multi-line `classDiagram`/`stateDiagram` bodies no longer produce false "unmatched braces" errors; edges like `A --> B` now count as node definitions ([#80](https://github.com/mensfeld/mkdocs-material-linter/issues/80))
- [Fix] `material-footnotes-syntax` no longer counts a definition's own label as a reference to itself, fixing missed "definition never referenced" reports and spurious "reference has no definition" errors ([#80](https://github.com/mensfeld/mkdocs-material-linter/issues/80))
- [Enhancement] Wired the previously orphaned `code-block-syntax` and `blank-lines-spacing` test suites into the test runner so their cases actually execute
- [Enhancement] Failures in the `icons`, `meta-tags`, `mermaid`, and `footnotes` rule test suites now fail the `npm test` exit code instead of only printing to the console ([#80](https://github.com/mensfeld/mkdocs-material-linter/issues/80))

## 1.5.3 (2025-09-01)

- [Feature] `material-blank-lines-spacing` rule ensures blank lines before and after headers and after code blocks
- [Feature] `material-code-block-syntax` rule ensures code blocks have proper syntax - no type on closing tag and all blocks must be closed
- [Enhancement] Enhanced rule count from 11 to 13 rules with comprehensive spacing and syntax validation
- [Fix] Improved code block validation with proper handling of nested blocks in admonitions

## 1.5.2 (2025-08-31)

- [Fix] Updated ESLint from v8.50.0 to v9.0.0 and migrated to new flat config format (eslint.config.js)
- [Enhancement] Added globals dependency for ESLint v9 compatibility
- [Fix] Removed deprecated .eslintrc.js in favor of eslint.config.js

## 1.5.1 (2025-08-31)

- [Breaking] Minimum Node.js version is now 20.0.0 (was 16.0.0) due to markdownlint v0.38.0 ESM requirements
- [Fix] Updated dependencies to support markdownlint v0.38.0 and markdownlint-rule-helpers v0.29.0
- [Enhancement] Added markdown-it dependency to support new markdownItFactory requirement in markdownlint v0.38.0
- [Fix] Updated test framework to use sync API instead of deprecated callback API

## 1.5.0 (2025-08-31)

- [Enhancement] `material-navigation-structure` rule increased character limit from 100 to 200 characters for heading titles
- [Enhancement] `material-navigation-structure` rule no longer flags vague headings like "Overview" and "Introduction"
- [Enhancement] `material-navigation-structure` rule no longer flags ALL CAPS headings to support technical terms like "TSTP", "API", etc.

## 1.4.0 (2025-08-31)

- [Enhancement] `material-navigation-structure` rule no longer flags headings with punctuation (colons, etc.) to better support technical documentation with code snippets and error messages in headings

## 1.3.0 (2025-08-31)

- [Breaking] Removed `material-math-blocks` rule due to excessive false positives and aggressive validation
- [Fix] `material-footnotes-syntax` rule now properly ignores footnote patterns inside code blocks to prevent false positives
- [Enhancement] `material-navigation-structure` rule now allows heading level 5 (increased from max level 3)
- [Enhancement] `material-navigation-structure` rule now allows longer heading titles (up to 100 characters, increased from 50)
- [Enhancement] Reduced rule count from 14 to 13 rules for better usability

## 1.2.0 (2025-08-31)

- [Fix] `material-admonition-indentation` rule now properly handles code blocks and nested content with flexible indentation
- [Enhancement] `material-admonition-indentation` rule now allows even number spacing (4, 6, 8, etc.) instead of only multiples of 4
- [Fix] `material-admonition-indentation` rule no longer stops processing files early when encountering nested content

## 1.1.0 (2025-08-31)

- [Fix] `material-navigation-structure` rule now ignores comments inside code blocks (both fenced and indented)
- [Feature] `material-shell-language-standardization` rule enforces using "shell" instead of "bash" or "sh" for shell code blocks
- [Feature] `material-bundle-exec-shell-type` rule ensures code blocks starting with "bundle exec" use shell language type
- [Feature] `material-admonition-empty-title` rule prevents empty title quotes in admonitions
- [Enhancement] README now uses table format for rule overview with better organization

## 1.0.0 (2024-08-31)

- [Feature] Initial release of mkdocs-material-linter
- [Feature] `material-admonition-types` rule for validating supported admonition types
- [Feature] `material-admonition-indentation` rule for enforcing 4-space indentation
- [Feature] `material-admonition-empty` rule for detecting admonitions with no content
- [Feature] `material-code-annotations` rule for validating comment style matches language
- [Feature] `material-content-tabs` rule for validating tab structure and syntax
- [Feature] `material-navigation-structure` rule for navigation best practices
- [Feature] Support for both regular (`!!!`) and collapsible (`???`, `???+`) admonitions
- [Feature] Compatible with markdownlint-cli2 `customRules` system
- [Feature] Comprehensive test suite with valid/invalid fixtures
- [Feature] GitHub Actions CI/CD pipeline with multi-Node version testing
- [Feature] VS Code integration support through markdownlint extension
- [Enhancement] Smart suggestions for common admonition type typos
- [Enhancement] Detailed error messages with context and suggestions
- [Enhancement] ESLint configuration for code quality
- [Maintenance] Node.js 16+ compatibility
- [Maintenance] Zero runtime dependencies except markdownlint peer dependency
