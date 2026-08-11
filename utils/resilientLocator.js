// Self healing locator strategy (Curriculum Session 14).
// A locator tied to one CSS class or a long XPath is one refactor away from
// breaking. This tries a short list of strategies, most stable first, with a
// retry budget for slow renders, and logs which strategy actually matched so
// a silent fallback never goes unnoticed.
async function resilientLocator(page, opts, timeoutMs = 5000) {
  const start = Date.now();

  while (Date.now() - start < timeoutMs) {
    if (opts.testId) {
      const el = page.getByTestId(opts.testId);
      if (await el.count()) {
        console.log(`[resilientLocator] matched via testId: ${opts.testId}`);
        return el;
      }
    }
    if (opts.role) {
      const el = page.getByRole(opts.role, { name: opts.name });
      if (await el.count()) {
        console.log(`[resilientLocator] matched via role: ${opts.role} / ${opts.name}`);
        return el;
      }
    }
    if (opts.text) {
      const el = page.getByText(opts.text);
      if (await el.count()) {
        console.log(`[resilientLocator] matched via text: ${opts.text}`);
        return el;
      }
    }
    await page.waitForTimeout(250);
  }

  throw new Error(
    `[resilientLocator] No strategy matched within ${timeoutMs}ms for ${JSON.stringify(opts)}`
  );
}

module.exports = { resilientLocator };
