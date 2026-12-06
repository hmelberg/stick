import { assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { userHasAiAccess } from "./auth.ts";

const NOW = Date.parse("2026-12-06T00:00:00Z");

Deno.test("userHasAiAccess: free / missing category denied", () => {
  assertEquals(userHasAiAccess({ category: "free" }, NOW), false);
  assertEquals(userHasAiAccess({ email: "x@y.z" }, NOW), false);
  assertEquals(userHasAiAccess(null, NOW), false);
});

Deno.test("userHasAiAccess: whitelisted category allowed", () => {
  assertEquals(userHasAiAccess({ category: "internal", expires_at: null }, NOW), true);
});

Deno.test("userHasAiAccess: admin / superuser allowed even if free", () => {
  assertEquals(userHasAiAccess({ category: "free", is_admin: true }, NOW), true);
  assertEquals(userHasAiAccess({ category: "free", is_superuser: true }, NOW), true);
});

Deno.test("userHasAiAccess: expired denied", () => {
  assertEquals(userHasAiAccess({ category: "internal", expires_at: "2026-12-01T00:00:00+00:00" }, NOW), false);
  assertEquals(userHasAiAccess({ category: "internal", expires_at: "2027-01-01T00:00:00+00:00" }, NOW), true);
});
