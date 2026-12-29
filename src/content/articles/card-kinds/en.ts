import type { ArticleCopy } from "@/lib/articles";

export const cardKindsEn: ArticleCopy = {
  slug: "card-kinds",
  title: "Pokémon, Trainer, and Energy cards",
  description: "The three kinds of card in a set list, how I tell them apart, and why Trainers and Energy keep their numbered pockets.",
  h1: "The three kinds of card in a binder",
  lede: "A set list is not only creatures. It also holds Trainer cards and Energy cards, and those are the lines people skip. I used to skip them too. Then the binder looked full and the checklist said otherwise. This note is how I tell the three kinds apart, and why every kind keeps the pocket its number names.",
  faqSchema: false,
  sections: [
    {
      id: "three",
      heading: "Three kinds, one list",
      paragraphs: [
        "Bulbapedia's page on [[card types|https://bulbapedia.bulbagarden.net/wiki/Card_types]] names the three kinds used to build a deck: Pokémon cards, Trainer cards, and Energy cards. A set binder on this site follows the set list, and the set list uses those same kinds. [[Base|/collections/set/base1]] is the example I open. The public list has 102 cards: 69 Pokémon, 26 Trainers, and 7 Energy cards. If I file only the creatures, 33 lines stay empty and the binder is not finished.",
        "[[The binder guide|/guides/collecting-binders]] says the list includes trainers and energy. This note is the slower look at what those words mean. [[How I read a card|/guides/read-a-card]] finds the number. The kind of card tells me what I am holding while I find it.",
      ],
    },
    {
      id: "pokemon",
      heading: "A Pokémon card shows a creature",
      paragraphs: [
        "A Pokémon card has the creature's name, hit points, and usually an attack. [[Pokémon Support|https://support.pokemon.com/hc/en-us/articles/360001025274-How-do-I-use-the-Trading-Card-Game-database]] puts the Energy type icon in the top-right corner of a Pokémon card, and the hit points there as well. That icon is how a child sorts a play pile by type. [[Organizing a binder|/guides/organize-binder]] already says type is the wrong order for a set binder. I mention the icon so the card can be recognized, not so the binder can be rearranged.",
        "Pokémon cards can be Basic, or a Stage that evolves from another card. The set list does not care. Card 1 is card 1 whether it is a Basic or a Stage 2. [[Pikachu|/pokedex/25]] is a Basic Pokémon that appears in many sets. In a set binder I file the printing whose number matches that set. In a generation binder I need only one Pikachu of any printing.",
        "Some Pokémon cards have extra rules in the name, such as ex or V. Those are still Pokémon cards. They still have a collector number. [[The rarity symbols|/guides/rarity-symbols]] explain why they often wear a scarcer mark. The pocket is still the number.",
      ],
    },
    {
      id: "trainer",
      heading: "A Trainer card is not a creature",
      paragraphs: [
        "A Trainer card has no hit points and no Energy type icon of the Pokémon kind. Bulbapedia's [[Trainer card|https://bulbapedia.bulbagarden.net/wiki/Trainer_card_(TCG)]] page divides Trainers into Item, Pokémon Tool, Supporter, and Stadium. Items are the old general Trainer cards. Supporters usually show a person. Stadiums stay in play and change the field. Tools attach to a Pokémon. A child does not need those four names on the first day. I need them only so I do not call a Trainer 'a broken Pokémon card' because it has no creature.",
        "On the Base list, Trainer cards sit in the numbered run with everything else. Bill is a Trainer. A binder that skips Bill because Bill is not a Pokémon is a binder with a hole. I sleeve Trainer cards the same way I sleeve creatures. [[Protecting cards|/guides/protect-cards]] does not have a lesser sleeve for a card with no face.",
        "Later sets print the Trainer subtype in the corner so it is easier to see in a hand. I still file by number. A page of Supporters looks tidy and hides the missing Item. Tidy is not the checklist.",
      ],
    },
    {
      id: "energy",
      heading: "Energy cards power attacks, and they still have numbers",
      paragraphs: [
        "Energy cards are the third kind. Bulbapedia's [[Energy card|https://bulbapedia.bulbagarden.net/wiki/Energy_card_(TCG)]] page splits them into Basic and Special. Basic Energy provides one unit of its type and nothing else. Special Energy adds an effect. From Base through the early sets there were six Basic types: Grass, Fire, Water, Lightning, Psychic, and Fighting. Darkness and Metal Basic Energy arrived with Diamond & Pearl. Fairy Basic Energy arrived with the Kalos Starter Set. There is no Basic Colorless Energy and no Basic Dragon Energy. Colorless costs can be paid with any type, and Dragon attacks use other types.",
        "Basic Energy cards do not carry a printed rarity mark. That surprises people who have just learned the circle, the diamond, and the star. [[The rarity note|/guides/rarity-symbols]] covers the mark. On the Base list, the six Basic Energy cards have no rarity in the public data. A Basic Energy is still a numbered card when it appears on a set list. On Base, the Energy cards sit at the end of the 102. I do not leave them in a rubber band because they look plain.",
        "Some later sets print Basic Energy on a separate short list. [[Scarlet & Violet Energies|/collections/set/sve]] is that kind of list on this site, 16 cards. I do not stuff those cards into the Scarlet & Violet main list unless the main list actually includes them. The set page is the authority. A separate Energy list gets its own small stack, the same way a promo list does.",
      ],
    },
    {
      id: "binder",
      heading: "Every kind keeps its pocket",
      paragraphs: [
        "When I sort bulk, I can make three piles for a moment: Pokémon, Trainer, Energy. That is only a pause. Then each card goes to its set stack, and from the set stack to its number. [[Bulk|/guides/bulk-cards]] is the set sort. Three piles by kind are a way to see the box. They are not three binders.",
        "A child often wants only the creatures. I let them place the creatures first if that keeps the sitting happy, and then I place the Trainers and the Energy with them, one card at a time. [[Collecting with a child|/guides/collecting-with-a-child]] is still one job. The job includes the cards that do not have faces. A finished Base binder has Bill and the Energy cards in it. A binder of only Charizard and friends is a gallery.",
        "The [[collections hub|/collections]] shows the set list in number order, all kinds together. I mark a line when that card is in the pocket. I do not mark a Trainer line because I own 'a Trainer.' The name and the number have to match. When they match, the line closes, and the binder is one card nearer to leaving as a finished thing rather than a pile of favorite faces.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do Trainer and Energy cards count toward a finished set?",
      a: "Yes. If the set list has the card, the binder has a pocket for it. Base is 102 cards, including 26 Trainers and 7 Energy cards.",
    },
    {
      q: "Why does a Basic Energy card have no rarity symbol?",
      a: "Basic Energy cards do not carry a printed rarity mark. They can still have a collector number on a set list, and that number is the pocket.",
    },
  ],
};
