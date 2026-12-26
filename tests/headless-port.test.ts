import { describe, expect, it } from "bun:test";
import { compile, compileRanked } from "../src/core/summarize";
import { assistantText, userMsg } from "./fixtures";

describe("headless Pi Roam port", () => {
  it("strips sender attribution from user messages before sections and brief", () => {
    const text = compile({
      messages: [
        userMsg('<sender from="operator"/> Fix the login race.'),
        assistantText("Done."),
      ],
    });
    expect(text).not.toContain("<sender");
    expect(text).toContain("[User Messages]\n- Fix the login race.");
    expect(text).toContain("Fix the login race.");
  });

  it("keeps Pi Roam messages usable by ranked compaction without coding-agent runtime imports", () => {
    const text = compileRanked({
      messages: [
        userMsg("Repair the parser."),
        assistantText("Looking."),
      ],
    });
    expect(text).toContain("Repair the parser.");
    expect(text).toContain("Use `vcc_recall` to search for prior work, decisions, and context from before this summary.");
  });
});
