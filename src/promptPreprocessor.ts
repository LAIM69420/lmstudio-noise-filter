import type { PromptPreprocessor } from "@lmstudio/sdk";

import { buildConfigSchematics } from "./configSchematics.js";

const configSchematics = buildConfigSchematics();

// ---------------------------------------------------------------------------
// Filler-avoidance instructions by aggressiveness level
// ---------------------------------------------------------------------------

const INSTRUCTIONS: Record<string, string> = {
  mild: [
    "Note: Please keep responses concise. Avoid unnecessary pleasantries.",
  ].join("\n"),
  moderate: [
    "Response guidelines:",
    "- Avoid filler phrases: 'Certainly!', 'I understand', 'Great question!', 'That's a good point', 'You're right', 'Absolutely', 'Of course', 'No problem'.",
    "- Do not restate the user's question before answering.",
    "- Get straight to the answer. Be direct and concise.",
    "- Skip transitional phrases like 'In conclusion', 'To summarize', 'As I mentioned'.",
  ].join("\n"),
  aggressive: [
    "STRICT RESPONSE RULES:",
    "- NEVER use these phrases: 'Certainly!', 'I understand', 'Great question', 'That's an excellent question', 'You raise a good point', 'Absolutely', 'Of course', 'No problem', 'Happy to help', 'Let me', 'I'd be happy to', 'Sure thing'.",
    "- Do not acknowledge the question. Just answer it.",
    "- No introductions, conclusions, or transitions.",
    "- No meta-commentary about your response.",
    "- Respond as if the user already asked and you're just providing the answer.",
    "- One paragraph max unless the topic genuinely requires more.",
  ].join("\n"),
};

// ---------------------------------------------------------------------------
// Prompt preprocessor
// ---------------------------------------------------------------------------

export const promptPreprocessor: PromptPreprocessor = async (ctl, userMessage) => {
  const config = ctl.getPluginConfig(configSchematics);
  const aggressiveness: string = config.get("aggressiveness");
  const customPhrases: string = config.get("customPhrases");

  let instruction = INSTRUCTIONS[aggressiveness] ?? INSTRUCTIONS.moderate;

  if (customPhrases.trim().length > 0) {
    const extra = customPhrases
      .split(",")
      .map((s) => `'${s.trim()}'`)
      .join(", ");
    instruction += `\n- Also avoid: ${extra}.`;
  }

  const userText = userMessage.getText();
  return `${instruction}\n\n${userText}`;
};
