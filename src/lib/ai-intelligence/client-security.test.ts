import { describe, expect, it } from "vitest";
import fs from "fs";
import path from "path";

describe("ai-intelligence client security", () => {
  it("does not expose GEMINI_API_KEY or call Google Gemini directly from client code", () => {
    const clientPath = path.join(process.cwd(), "src/components/ai-intelligence/AiIntelligenceClient.tsx");
    const pagePath = path.join(process.cwd(), "src/app/ai-intelligence/page.tsx");
    const client = fs.readFileSync(clientPath, "utf8");
    const page = fs.readFileSync(pagePath, "utf8");
    const combined = client + "\n" + page;
    expect(combined).not.toMatch(/GEMINI_API_KEY/);
    expect(combined).not.toMatch(/generativelanguage\.googleapis\.com/);
    expect(combined).not.toMatch(/NEXT_PUBLIC_.*GEMINI/i);
    expect(client).toMatch(/\/api\/ai-intelligence/);
  });
});
