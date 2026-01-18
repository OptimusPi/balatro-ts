import { getStartingDeck } from "./Game";
import { Card } from "./enum/cards/Card";
import { Game } from "./Game";
import { DeckType } from "./enum/Deck";

describe("getStartingDeck", () => {
    it("should return a deck of 52 unique cards in deterministic order for a given seed", () => {
        const deck = getStartingDeck(12345);
        expect(deck).toHaveLength(52);
        // Check uniqueness
        const unique = new Set(deck.map((card: Card) => card.getName()));
        expect(unique.size).toBe(52);
        // Determinism: same seed yields same deck
        const deck2 = getStartingDeck(12345);
        expect(deck2).toEqual(deck);
        // Different seed yields different deck
        const deck3 = getStartingDeck(54321);
        expect(deck3).not.toEqual(deck);
    });

    it("should throw an error if the seed is not a number", () => {
        expect(() => getStartingDeck("invalidSeed" as any)).toThrow("Seed must be a number");
    });

    it("should return a deck with valid card properties", () => {
        const deck = getStartingDeck(12345);
        deck.forEach((card: Card) => {
            expect(card.getName()).toBeDefined();
        });
    });

    it("should produce different decks for seeds with similar values", () => {
        const deck1 = getStartingDeck(12345);
        const deck2 = getStartingDeck(12346);
        expect(deck1).not.toEqual(deck2);
    });
});

describe("getDeckDrawOrder - RED_DECK", () => {
    it("should return a normal deck of 52 cards", () => {
        const seed = "ALEEB";
        const deck = Game.getDeckDrawOrder(seed, DeckType.RED_DECK);

        // Verify deck contains 52 cards
        expect(deck).toHaveLength(52);

        // Verify all suits are present
        const suits = ["Hearts", "Diamonds", "Clubs", "Spades"];
        suits.forEach(suit => {
            expect(deck.some(card => card.includes(suit))).toBe(true);
        });
    });
});

describe("getDeckDrawOrder - CHECKERED_DECK", () => {
    it("should return a deck alternating between Hearts and Spades", () => {
        const seed = "ALEEB";
        const deck = Game.getDeckDrawOrder(seed, DeckType.CHECKERED_DECK);

        // Verify alternating suits
        for (let i = 0; i < deck.length; i++) {
            const suit = i % 2 === 0 ? "Hearts" : "Spades"; // Corrected alternating logic
            expect(deck[i]).toMatch(new RegExp(`${suit}$`));
        }

        // Verify deck length is 26 cards alternating between Hearts and Spades
        expect(deck).toHaveLength(26);
    });
});
