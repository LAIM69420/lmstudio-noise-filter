import { createConfigSchematics } from "@lmstudio/sdk";

export function buildConfigSchematics() {
  return createConfigSchematics()
    .field("aggressiveness", "select", {
      options: [
        { displayName: "Mild", value: "mild" },
        { displayName: "Moderate", value: "moderate" },
        { displayName: "Aggressive", value: "aggressive" },
      ],
    }, "moderate")
    .field(
      "customPhrases",
      "string",
      {},
      "",
    )
    .build();
}
