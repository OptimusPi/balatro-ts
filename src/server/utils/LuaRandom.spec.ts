import { LuaRandom, pseudohash } from "./LuaRandom";

describe("LuaRandom PRNG verification", () => {
  it("should generate consistent random sequence from seed", () => {
    const rng = new LuaRandom(123456);
    const values = [];
    for (let i = 0; i < 10; i++) {
      values.push(rng.random());
    }
    // 0.0 < random() < 1.0
    for (const val of values) {
      expect(val).toBeGreaterThanOrEqual(0);
      expect(val).toBeLessThan(1);
    }
    expect(values.length).toBe(10);
  });

  it("should produce same sequence with same seed", () => {
    const rng1 = new LuaRandom(999);
    const rng2 = new LuaRandom(999);
    for (let i = 0; i < 20; i++) {
      expect(rng1.random()).toBe(rng2.random());
    }
  });

  it("should handle pseudohash correctly", () => {
    const hash1 = pseudohash("ALEEB");
    const hash2 = pseudohash("ALEEB");
    expect(hash1).toBe(hash2);
    expect(typeof hash1).toBe("number");
  });
});
