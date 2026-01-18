import { Game } from "./Game";
import { DeckType } from "./enum/Deck";

describe("Deck draw order", () => {
  const seed = "ALEEB";
  
  it("should generate RED_DECK first 8 cards", () => {
    const order = Game.getDeckDrawOrder(seed, DeckType.RED_DECK);
    const first8 = order.slice(0, 8);
    console.log("RED_DECK first 8 cards for seed ALEEB:", first8);
    expect(first8.length).toBe(8);
    expect(order.length).toBe(52);
  });

  it("should generate RED_DECK draw order", () => {
    const order = Game.getDeckDrawOrder(seed, DeckType.RED_DECK);
    expect(order).toMatchSnapshot();
  });

  it("should generate ERRATIC_DECK draw order", () => {
    const order = Game.getDeckDrawOrder(seed, DeckType.ERRATIC_DECK);
    expect(order).toMatchSnapshot();
  });

  it("should generate ABANDONED_DECK draw order", () => {
    const order = Game.getDeckDrawOrder(seed, DeckType.ABANDONED_DECK);
    expect(order).toMatchSnapshot();
  });

  it("should match the expected order for seed 'ALEEB'", () => {
    const deck = Game.getDeckDrawOrder(seed, DeckType.RED_DECK);
    const expectedOrder = [
      '8 of Spades',
      '5 of Hearts',
      '5 of Spades',
      'Jack of Hearts',
      'Jack of Spades',
      '3 of Spades',
      '7 of Spades',
      '6 of Spades'
    ];
    console.log("DEBUG: First 8 cards:", deck.slice(0, 8));
    console.log("DEBUG: Expected:", expectedOrder);
    expect(deck.slice(0, 8)).toEqual(expectedOrder);
  });
});


