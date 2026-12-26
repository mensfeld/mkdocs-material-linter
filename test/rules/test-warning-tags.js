/**
 * Tests that the README severity table and the rules' `warning` tags agree,
 * and that tag-based severity settings reach the Warning rules.
 */
const fs = require('fs');
const path = require('path');
const { lint: markdownlint } = require('markdownlint/sync');
const markdownIt = require('markdown-it');
const allRules = require('../../index');
const blankLinesSpacingRule = require('../../lib/rules/blank-lines-spacing');

function primaryName(rule) {
  return Array.isArray(rule.names) ? rule.names[0] : rule.names;
}

function runWarningTagTests() {
  console.log('Testing warning tags against README severities...');

  const readme = fs.readFileSync(path.join(__dirname, '..', '..', 'README.md'), 'utf8');
  const readmeSeverities = new Map();
  for (const [, name, severity] of readme.matchAll(/^\|\s*`(material-[^`]+)`\s*\|\s*(Error|Warning)\s*\|/gm)) {
    readmeSeverities.set(name, severity);
  }

  const tests = [];

  for (const [name, severity] of readmeSeverities) {
    if (severity !== 'Warning') {
      continue;
    }
    const rule = allRules.find(r => primaryName(r) === name);
    tests.push({
      name: `${name}: listed as Warning in the README, so it carries the warning tag`,
      pass: rule !== undefined && rule.tags.includes('warning')
    });
  }

  for (const rule of allRules) {
    if (!rule.tags.includes('warning')) {
      continue;
    }
    tests.push({
      name: `${primaryName(rule)}: carries the warning tag, so the README lists it as Warning`,
      pass: readmeSeverities.get(primaryName(rule)) === 'Warning'
    });
  }

  // markdownlint applies a `config` key naming a tag to every rule carrying
  // that tag, so the README's Warning label only holds if the tag is there.
  const violationsUnder = config => markdownlint({
    strings: { test: 'Text\n# Header\n\nContent\n' },
    customRules: [blankLinesSpacingRule],
    config,
    markdownItFactory: () => markdownIt()
  }).test || [];

  const asWarning = violationsUnder({ default: false, warning: 'warning' });
  tests.push({
    name: 'material-blank-lines-spacing: a "warning": "warning" tag setting reports it as a warning',
    pass: asWarning.length === 1 &&
      asWarning[0].ruleNames[0] === 'material-blank-lines-spacing' &&
      asWarning[0].severity === 'warning'
  });

  tests.push({
    name: 'material-blank-lines-spacing: a "warning": false tag setting disables it',
    pass: !violationsUnder({ default: true, warning: false })
      .some(v => v.ruleNames.includes('material-blank-lines-spacing'))
  });

  let passed = 0;
  for (const test of tests) {
    if (test.pass) {
      console.log(`  ✅ ${test.name}`);
      passed++;
    } else {
      console.log(`  ❌ ${test.name}`);
    }
  }

  console.log(`Warning Tag Consistency Tests: ${passed}/${tests.length} passed\n`);
  return tests.length - passed;
}

module.exports = { runWarningTagTests };

// Run if executed directly
if (require.main === module) {
  runWarningTagTests();
}
