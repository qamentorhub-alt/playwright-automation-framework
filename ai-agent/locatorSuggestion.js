// AI agent layer (Curriculum Sessions 25-26).
//
// Kept deliberately isolated from the core framework: nothing in pages/,
// fixtures/, or tests/ imports this directly during a normal run. It is a
// suggestion engine a human reviews, never an autopilot that changes what a
// test does. If OPENAI_API_KEY is not set, it falls back to an offline
// heuristic so the framework never requires an API key to install or run.
const { ai } = require('../config/env');

async function suggestAlternateLocator(brokenSelector, pageContext) {
  if (!ai.enabled) {
    return offlineSuggestion(brokenSelector, pageContext);
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${ai.apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'user',
            content:
              `The selector "${brokenSelector}" no longer matches any element. ` +
              `Page context: ${pageContext}. ` +
              `Suggest one alternate Playwright locator (prefer getByRole or getByText) ` +
              `as a single line of code, nothing else.`,
          },
        ],
        temperature: 0.2,
      }),
    });
    const data = await response.json();
    const suggestion = data.choices?.[0]?.message?.content?.trim() || offlineSuggestion(brokenSelector, pageContext);
    console.warn('[ai-agent] AI suggested a replacement locator. Review before trusting it:', suggestion);
    return suggestion;
  } catch (err) {
    console.warn('[ai-agent] AI suggestion request failed, falling back to offline heuristic:', err.message);
    return offlineSuggestion(brokenSelector, pageContext);
  }
}

// Zero dependency fallback: a human still reviews this, it is only meant to
// unblock local development when no API key is configured.
function offlineSuggestion(brokenSelector, pageContext) {
  const suggestion = `page.getByRole('button', { name: /${pageContext || 'submit'}/i })`;
  console.warn(
    '[ai-agent] OPENAI_API_KEY not set, returning an offline heuristic suggestion (review before trusting it):',
    suggestion
  );
  return suggestion;
}

module.exports = { suggestAlternateLocator };
