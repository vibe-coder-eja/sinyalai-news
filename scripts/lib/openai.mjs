/**
 * Shared OpenAI Chat Completions JSON helper.
 */

export const OPENAI_ENDPOINT = "https://api.openai.com/v1/chat/completions";
export const DEFAULT_MODEL = "gpt-6-luna";

/**
 * Extracts and parses a JSON object from raw LLM text, handling markdown code fences.
 * @param {string} rawText
 * @returns {Record<string, unknown>}
 */
export function parseJsonObject(rawText) {
  if (typeof rawText !== "string") {
    throw new Error("Invalid LLM response: empty or non-string output");
  }

  let cleaned = rawText.trim();
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
  }

  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }

  return JSON.parse(cleaned);
}

/**
 * Sends a JSON-mode Chat Completions request to OpenAI.
 * @param {object} params
 * @param {string} params.apiKey
 * @param {string} [params.model]
 * @param {"none"|"minimal"|"low"|"medium"|"high"|"xhigh"} [params.reasoningEffort]
 * @param {Array<{ role: string, content: string }>} params.messages
 * @param {number} [params.timeoutMs=120000]
 * @returns {Promise<{ rawContent: string, parsed: Record<string, unknown> }>}
 */
export async function requestOpenAIJson({
  apiKey,
  model = DEFAULT_MODEL,
  reasoningEffort,
  messages,
  timeoutMs = 120000,
  parseFallback,
}) {
  if (!apiKey) {
    throw new Error("OpenAI API key is required");
  }

  const payload = {
    model,
    ...(reasoningEffort ? { reasoning_effort: reasoningEffort } : {}),
    response_format: { type: "json_object" },
    messages,
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(OPENAI_ENDPOINT, {
      method: "POST",
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`OpenAI API error (HTTP ${res.status}): ${errText.slice(0, 300)}`);
    }

    const data = await res.json();
    const rawContent = data.choices?.[0]?.message?.content;
    if (!rawContent) {
      throw new Error("Empty response choice received from OpenAI");
    }

    let parsed;
    try {
      parsed = parseJsonObject(rawContent);
    } catch (err) {
      if (typeof parseFallback === "function") {
        parsed = parseFallback(rawContent, err);
      } else {
        throw new Error(`Failed to parse AI JSON response: ${rawContent.slice(0, 300)}`);
      }
    }

    return { rawContent, parsed };
  } finally {
    clearTimeout(timer);
  }
}
