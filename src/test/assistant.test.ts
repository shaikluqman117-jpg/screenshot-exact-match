import { describe, expect, it } from "vitest";

import { getAssistantReply, languages } from "@/lib/assistant";

describe("demonstration health assistant", () => {
  it("escalates emergency symptoms instead of continuing a consultation", () => {
    const reply = getAssistantReply("I have chest pain and can't breathe", "English");
    expect(reply.urgent).toBe(true);
    expect(reply.content).toContain("emergency");
    expect(reply.followUps).toEqual([]);
  });

  it("does not diagnose a common symptom", () => {
    const reply = getAssistantReply("I have a sore throat", "English");
    expect(reply.urgent).toBe(false);
    expect(reply.content).not.toContain("you have");
    expect(reply.summary.join(" ")).toContain("no diagnosis");
  });

  it("returns a response for every supported language", () => {
    for (const language of languages) {
      const reply = getAssistantReply("General health question", language);
      expect(reply.content.length).toBeGreaterThan(40);
      expect(reply.followUps).toHaveLength(3);
    }
  });
});
