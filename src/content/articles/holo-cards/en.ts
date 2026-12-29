import type { ArticleCopy } from "@/lib/articles";

export const holoCardsEn: ArticleCopy = {
  slug: "holo-cards",
  title: "Holo, reverse holo, and a plain Pokémon card",
  description: "How I tell a holofoil picture from a reverse holofoil background, and why both still share one collector number.",
  h1: "How I tell a holo from a reverse holo",
  lede: "Shine is the question I get after the rarity mark. A child holds up a card that sparkles and wants to know if it is the special one. I tilt it under the lamp and I look at where the sparkle sits. Foil on the picture is one printing. Foil on the rest of the card, with a plainer picture, is another. Neither printing changes the pocket.",
  faqSchema: false,
  sections: [
    {
      id: "plain",
      heading: "A plain card is still the card",
      paragraphs: [
        "Most cards in a bulk box do not shine. The picture is ink on card, the border is flat, and the collector number is the only thing I need. [[How I read a card|/guides/read-a-card]] is that reading. A plain Common fills a set line. A plain Rare fills a set line. I say that first, because the shine is what makes people skip the dull copy, and the dull copy is often the copy I actually have.",
        "[[The binder guide|/guides/collecting-binders]] files by number. If the list says card 58 is Pikachu, a plain Pikachu with that number closes the line. I do not leave the pocket empty while I wait for a shinier twin. Waiting is how a binder stays almost finished for a year.",
      ],
    },
    {
      id: "holo",
      heading: "A holo shines on the picture",
      paragraphs: [
        "Bulbapedia's page on [[holofoil cards|https://bulbapedia.bulbagarden.net/wiki/Holofoil_card]] describes a holofoil card as one with a shiny, light-scattering effect on the artwork or, in the reverse case, on the background. The ordinary holo is the first of those. I tilt the card and the picture throws light back. The border and the text box stay quieter. That is the card people mean when they say 'I pulled a holo.'",
        "The pattern of that foil has changed by era. Base, Jungle, and Fossil used a starlight pattern of different-sized stars. Later sets used other patterns, including cosmos dots, tinsel stripes, and the mirage foil of Scarlet & Violet. I do not sort by the pattern. I mention it only so a child knows why two holos from different years do not sparkle in the same way. Both are still holos, and both still have a collector number.",
        "From the Scarlet & Violet expansion onward, Rare cards pulled from booster packs are holofoil. Older sets also printed non-holo Rares, cards with a star and a plain picture. [[The rarity symbols|/guides/rarity-symbols]] cover the star. Here I only need the shine: if the picture foils and the number matches the list, the card can take the pocket. A non-holo Rare with the same number could have taken it too.",
      ],
    },
    {
      id: "reverse",
      heading: "A reverse holo shines around the picture",
      paragraphs: [
        "A reverse holofoil is the other way round. The foil sits on the background of the card, and the picture itself is usually left plain, or given a different foil. Bulbapedia dates the start of reverse holofoil prints to [[Legendary Collection|/collections/set/base6]], released on 24 May 2002. From that expansion, booster packs included a reverse holofoil card. The same page says Scarlet & Violet raised that to two reverse holofoil cards in a pack. Bulbapedia's page on the Scarlet & Violet expansion says booster packs from that expansion hold three holofoil cards.",
        "I show the difference with two cards of the same name when I have them. One has a foil picture. One has a foil frame and a quieter picture. A child can see that in a second. Then I turn both cards over to the number. If the numbers match, they are two printings of one line. The set binder has one pocket for that line. I pick the copy with the cleaner corners, sleeve it, and put the other back in bulk.",
        "Reverse holofoil patterns changed too. Legendary Collection used a fireworks pattern. Later sets used a flat foil, then type symbols in the background, then tile patterns. Again, the pattern is a date stamp for people who enjoy dates. It is not a second checklist. The [[collections hub|/collections]] lists one line per collector number. I mark that line when a card with that number is in the pocket, foil or not.",
      ],
    },
    {
      id: "same-number",
      heading: "Same number, one pocket",
      paragraphs: [
        "This is the part that saves an argument. A reverse holo Pikachu and a plain Pikachu with the same set and the same number are not two lines. They are two copies. [[Bulk|/guides/bulk-cards]] already treats a second copy as a duplicate for the set binder. The shine does not promote a duplicate into a new slot. If I kept every printing, a modern set would need a second binder just for the reverses, and the checklist on the set page would no longer match the pockets.",
        "A generation binder is even simpler. It wants one card of the species, any printing. A reverse holo, a holo, and a plain card are equal for that slot. I use the copy I have. [[The Pokédex binder|/guides/pokedex-binder]] is the note on that rule. Shine is welcome. Shine is not required.",
        "Secret cards and full-art cards often have no reverse twin. Bulbapedia says a reverse counterpart is usually available for the cards in a set, excluding Ultra Rare and Secret Rare cards and full-art cards. I do not invent a reverse that the set never printed. If I have only the plain copy, that copy is the line.",
      ],
    },
    {
      id: "table",
      heading: "What I do when a child prefers the shiny one",
      paragraphs: [
        "I let them hold it. Holding is the point of a Saturday. Then the card goes in a sleeve, because foil scratches, and a scratched holo is a sad pocket. [[Protecting cards|/guides/protect-cards]] is the sleeve note. The pocket is still the numbered pocket. I do not move the holo to the front of the binder so it can be admired first. The front of the binder is card 1, even when card 1 is plain.",
        "If the shiny copy is bent and the plain copy is clean, the clean copy takes the pocket. A child can keep the bent holo in a spare sleeve to look at. The checklist wants a card that matches the list, not a card that wins a contest. [[Collecting with a child|/guides/collecting-with-a-child]] stays one job. The shine can be the treat after the line is closed.",
        "I also watch the lamp. Foil is easier to see when the card moves. A photograph flattens it, which is why I do not argue about shine from a picture on a phone. I tilt the real card. If I cannot see foil, I treat the card as plain and I file it by number. A missed sparkle does not open a hole. A missed number does.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does a reverse holo need its own pocket?",
      a: "Not in my set binders. It shares the collector number with the plain printing. One number, one pocket. The other copy goes back to bulk.",
    },
    {
      q: "Is a non-holo Rare a lesser card for the checklist?",
      a: "No. If the number and the name match the list, it fills the line. The foil is a printing. The checklist is the number.",
    },
  ],
};
