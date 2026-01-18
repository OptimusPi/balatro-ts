import { BalatroAnalyzer } from "./BalatroAnalyzer";
import { DeckType } from "./enum/Deck";

// Jest globals are available automatically

describe("BalatroAnalyzer output verification", () => {
  const seed = "ALEEB";

  Object.values(DeckType).forEach((deckType) => {
    it(`should match the analyzer output snapshot for ${deckType}`, () => {
      const result = BalatroAnalyzer.analyze(seed, deckType);
      expect(result).toMatchSnapshot();

      if (deckType === DeckType.ERRATIC_DECK) {
        expect(result.breakdown).toBeDefined();
        expect(result.breakdown.ranks).toBeDefined();
        expect(result.breakdown.suits).toBeDefined();
        console.log("ERRATIC_DECK Breakdown:", result.breakdown);
      }
    });
  });
});
