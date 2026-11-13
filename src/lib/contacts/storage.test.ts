import { describe, expect, it } from "vitest";
import { createContact, isContact, validateContact } from "./storage";

describe("contacts storage", () => {
  it("validates required fields and phone format", () => {
    expect(validateContact({ name: "A", phone: "+911234567890", relationship: "Friend" }).ok).toBe(false);
    expect(validateContact({ name: "Ana", phone: "abc", relationship: "Friend" }).ok).toBe(false);
    expect(validateContact({ name: "Ana", phone: "+91 98765 43210", relationship: "F" }).ok).toBe(false);
    expect(validateContact({ name: "Ana", phone: "+91 98765 43210", relationship: "Friend", notes: "ok" }).ok).toBe(true);
  });

  it("creates contacts with id and timestamp", () => {
    const c = createContact({ name: "Ana", phone: "+911234567890", relationship: "Friend", notes: "" });
    expect(c.id).toBeTruthy();
    expect(c.name).toBe("Ana");
    expect(new Date(c.updatedAt).toString()).not.toBe("Invalid Date");
    expect(isContact(c)).toBe(true);
  });
});
