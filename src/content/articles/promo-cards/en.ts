import type { ArticleCopy } from "@/lib/articles";

export const promoCardsEn: ArticleCopy = {
  slug: "promo-cards",
  title: "What a promo Pokémon card is",
  description: "Promo cards sit beside a set without joining its numbers. How I spot the black star and file the card on its own list.",
  h1: "What I do with a promo Pokémon card",
  lede: "A promo is a real card that did not come out of an ordinary booster pack of a main set. It turned up in a tin, at an event, or in another product. The mistake I used to make was filing it in the set whose picture it resembled. The number and the stamp say otherwise. I keep promo lists separate, and the binder stays honest.",
  faqSchema: false,
  sections: [
    {
      id: "what",
      heading: "A promo is a card from outside the main pack",
      paragraphs: [
        "Bulbapedia's page on [[promotional cards|https://bulbapedia.bulbagarden.net/wiki/Promotional_cards_(TCG)]] says promotional cards are not available in booster packs of the regular expansions. They are given out as gifts or found in special products. That is the whole definition I use at the table. I do not need the story of every tin. I need to know that the card has its own list.",
        "[[The sets in order|/guides/sets-in-order]] already warns that promos sit next to an era without being the era's main list. This note is the slower version of that warning. A Jungle picture on a promo is not a Jungle card. A Pikachu promo is not automatically the Pikachu from Base. [[Pikachu|/pokedex/25]] has many printings. The collector number and the stamp tell me which list is open.",
      ],
    },
    {
      id: "black-star",
      heading: "The black star that says PROMO",
      paragraphs: [
        "Black Star Promos carry a black star with the word PROMO where the expansion symbol would normally sit. Bulbapedia uses that stamp as the name of the series. I look for it before I look for a rarity. The rarity page says those cards have the Black Star Promo symbol instead of a rarity symbol. A missing circle, diamond, or star is then expected, not a fault.",
        "The first English run is [[Wizards Black Star Promos|/collections/set/basep]]. The public list has 53 cards, and the set page dates the list from 1 July 1999. Later runs follow the series of their time: Nintendo, Diamond & Pearl, HeartGold & SoulSilver, Black & White, XY, Sun & Moon, Sword & Shield, and Scarlet & Violet. Each run has its own page on the [[collections hub|/collections]]. I open the page that matches the stamp and the number, not the page whose artwork feels familiar.",
        "Numbers on promos often carry a prefix, such as DP or BW, or they sit in a short count that does not match the main set of that year. [[How I read a card|/guides/read-a-card]] is how I find the number. If the number is SWSH001, I do not hunt for slot 1 in Sword & Shield. I hunt for the Sword & Shield promo list.",
      ],
    },
    {
      id: "other-lists",
      heading: "Not every odd list is a Black Star Promo",
      paragraphs: [
        "The public data also holds other short lists that are not a main expansion. POP Series packs, McDonald's Collection lists, and small sets gathered under Other all have collector numbers. I treat them the same way I treat a promo: find the list, match the number, do not force the card into the set next door. [[Detective Pikachu|/collections/set/det1]] is a special list of 18 cards. It is not a substitute for a Sun & Moon set, even though it sits in that series on the site.",
        "A generation binder can still use a promo. That binder wants one card of the species, any printing, any language. A promo Pikachu fills #025 if that line is empty. [[The Pokédex binder|/guides/pokedex-binder]] is the one-card rule. The set binder is stricter. A promo does not fill a hole in Base, because Base has its own 102 lines.",
      ],
    },
    {
      id: "sort",
      heading: "How I sort a promo out of bulk",
      paragraphs: [
        "[[Bulk|/guides/bulk-cards]] sorts by set first. A promo is a set for that purpose, even when the 'set' is a run of stamps rather than a booster expansion. I make a promo stack. I do not drop the card on the main-set stack because the picture matches. Matching pictures are how two lists get mixed, and a mixed list leaves a hole in both binders.",
        "If I cannot read the stamp, the card waits in the question stack. I would rather wait than guess. [[Spotting a fake|/guides/spot-fakes]] is the other reason a card waits: a stamp I do not trust is not a reason to invent a pocket. A real promo with a clear stamp can be sleeved and filed the same evening.",
        "Sleeves matter here because promos often arrive loose in a tin, already rubbed. [[Protecting cards|/guides/protect-cards]] is the sleeve. A promo that fills a generation line gets the same sleeve as a Common. I do not keep promos naked in a tin because they feel special. Special cards bend too.",
      ],
    },
    {
      id: "kids",
      heading: "A promo at the table with a child",
      paragraphs: [
        "A child often likes the promo because the picture is unusual. That is a fine reason to look at it. It is not a reason to give it the first pocket in a set binder. [[Collecting with a child|/guides/collecting-with-a-child]] keeps one job. If the job is a generation binder, the promo can fill a species line. If the job is Base, the promo waits in its own sleeve until the promo list is open, or it fills a species line in a different binder.",
        "I do not tell a child the promo is better than the Common that closes a line. Better is a word that starts a hunt. The line is the hunt. When the line is closed, the promo can sit in a four-pocket page and be looked at, which is the looking binder [[organizing a binder|/guides/organize-binder]] already allows. Looking is allowed. Skipping a number is not.",
        "When a finished binder leaves the house, I do not tuck loose promos in as extras. [[A finished binder|/guides/donating-cards]] is complete against its own list. Extras stay and fill the next binder. A promo that belongs on that finished list is in its pocket. A promo that does not belong stays here.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can a promo fill a line in a main set binder?",
      a: "No. A promo has its own list and its own numbers. It can fill a species line in a generation binder, because that binder accepts any printing of the species.",
    },
    {
      q: "Does a missing rarity mark mean the promo is fake?",
      a: "No. Black Star Promos use the PROMO stamp instead of a rarity symbol. I still check the number against the promo list, and I still use the fake-card checks if the card itself looks wrong.",
    },
  ],
};
