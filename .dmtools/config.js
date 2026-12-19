// Machine loop wiring for this fork (dmtools-agents docs/machine-factory-integration.md §5a,
// same shape as IstiN/dmtools-agents .dmtools/config.js). The factory resolves leg → runner
// here; runner paths are repo-relative. Agents are NOT vendored: each runner's parent is a
// released pack (`<pack>@latest`, DMTOOLS_PACK_REGISTRY selects the release).
module.exports = {
  // #687: PRs authored by this login count as the machine's (auto rework, pr_approved arming).
  machineAuthor: 'GaDiaNN',
  sm: {
    runners: {
      bug: '.dmtools/runners/bug-dev.json',
      story: '.dmtools/runners/story-dev.json',
      review: '.dmtools/runners/review.json',
      rework: '.dmtools/runners/rework.json'
    }
  }
};
