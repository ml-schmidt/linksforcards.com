import type { ArticleCopy } from "@/lib/articles";

export const raritySymbolsFi: ArticleCopy = {
  slug: "rarity-symbols",
  title: "Mitä Pokémon-korttien harvinaisuusmerkit tarkoittavat",
  description: "Ympyrä, vinoneliö ja tähti, myöhemmät merkit, ja miksi laitan kansion silti keräilynumeron mukaan.",
  h1: "Mitä harvinaisuusmerkit Pokémon-kortissa tarkoittavat",
  lede: "Lapsi pöydän ääressä kysyy, mikä kulman pieni merkki on. Vastaan ensin kolmella vanhalla muodolla: ympyrä, vinoneliö, tähti. Sitten sanon osan, joka merkitsee kansiossa. Merkki kertoo, miten kortti oli boosterissa. Keräilynumero kertoo, mihin taskuun kortti kuuluu. Ne ovat kaksi tehtävää, enkä anna kiiltävämmän varastaa toista.",
  faqSchema: false,
  sections: [
    {
      id: "where",
      heading: "Missä merkki on",
      paragraphs: [
        "[[Pokémonin ohje|https://support.pokemon.com/hc/en-us/articles/360001025274-How-do-I-use-the-Trading-Card-Game-database]] panee harvinaisuusmerkin oikeaan alakulmaan, yhdessä laajennuskuvakkeen kanssa. Katson sinne, kun olen lukenut nimen ja numeron. [[Miten luen kortin|/guides/read-a-card]] on se ensimmäinen kierros. Harvinaisuusmerkki on toinen vilkaisu, ei lajitteluavain.",
        "Merkki on pieni. Sekalaisessa pinossa olen jo luullut vinoneliötä tähdeksi, kun valo oli huono, joten kallistan korttia sen sijaan että arvaisin. Jos en vieläkään näe sitä, kortti menee kysymyspinoon. Arvattu harvinaisuus on tapa, jolla tavallista korttia kohdellaan palkintona ja oikea Rare menee suojaan liian nopeasti. Kumpikaan virhe ei auta tarkistuslistaa.",
        "Perus-Energy-korteissa ei ole painettua harvinaisuutta. Bulbapedian muistiinpano [[harvinaisuudesta|https://bulbapedia.bulbagarden.net/wiki/Rarity_(TCG)]] sanoo sen selvästi. [[Basen|/collections/set/base1]] julkisella listalla kuudella perus-Energyllä ei ole harvinaisuuskenttää, muulla listalla on. Puuttuva merkki perus-Energyssä on normaalia. Puuttuva merkki pääsetin Pokémon-kortissa on syy katsoa uudestaan ja tarkistaa numero silti.",
      ],
    },
    {
      id: "three",
      heading: "Ympyrä, vinoneliö ja tähti",
      paragraphs: [
        "Sama Bulbapedia-sivu nimeää kolme päaharvinaisuutta ja kunkin merkin. Ympyrä on Common. Vinoneliö on Uncommon. Tähti on Rare. Common-kortit ovat usein perus-Pokémoneja, joita ei ole vielä kehitetty. Uncommon-kortit voivat olla kehitettyjä tai eivät, ja useimmat Trainer-kortit ovat sillä harvinaisuudella. Rare-kortit ovat usein kehitettyjä tai legendaarisia Pokémoneja. Ne ovat boosterien tapoja, eivät kansion lakeja. Common Charizardia ei ole Basessa, mutta Common Pikachu on: [[Pikachu|/pokedex/25]] Basessa on kortti 58, ja julkinen lista merkitsee sen Commoniksi.",
        "Englanninkielinen booster, sanoo sivu, takaa vähintään yhden Raren ja yleensä kolme Uncommonia, ja loput ovat tavallisesti Commoneja. En avaa boostereita täyttääkseni kansioita. Mainitsen boosterin vain, jotta sanoilla Common, Uncommon ja Rare on lähde. [[Bulk|/guides/bulk-cards]] on yhä pino, joka sulkee rivin, ja se pino on enimmäkseen ympyrää ja vinoneliötä.",
        "Rare ei ole aina kiiltävä. Ennen Scarlet & Violet -laajennusta kortti saattoi kantaa tähteä ilman holofoilia. Bulbapedia kutsuu sitä Regular Rareksi, Holofoil Raren vieressä, jolla on sama tähti ja folio kuvassa. Opin sen hitaasti, kun panin himmeän tähtikortin pinoon «erityinen» ja löysin myöhemmin saman numeron kiiltävästä kopiosta. Numero oli sama rivi. Kiilto oli painos, ja siitä kertoo [[muistiinpano holo-korteista|/guides/holo-cards]].",
      ],
    },
    {
      id: "later",
      heading: "Merkit, jotka tulivat myöhemmin",
      paragraphs: [
        "Scarlet & Violet -laajennus, julkaistu englanniksi 31. maaliskuuta 2023, muutti asteikon japanilaisen mukaiseksi ja piti merkit kirjainten sijaan. Bulbapedian harvinaisuussivu on taulukko, johon luotan uusissa merkeissä. Kaksi tähteä merkitsee Double Rarea, jota käytetään Pokémon ex -korteissa. Kaksi hopeatähteä merkitsee tuona aikana Ultra Rarea, full art -Pokémon ex- ja Supporter-korteissa. Yksi kultatähti merkitsee Illustration Rarea. Kaksi kultatähteä merkitsee Special Illustration Rarea. Kolme kultatähteä merkitsee Hyper Rarea.",
        "En pyydä lasta opettelemaan sitä listaa ulkoa. Osoitan kulmaa ja sanon, onko merkki yksi kolmesta vanhasta muodosta vai jotain uudempaa. Jos lapsi haluaa nimen, luen sen settisivulta. [[Scarlet & Violet|/collections/set/sv1]] on lista, jolla nuo myöhemmät merkit oikeasti näkyvät: julkinen aineisto käyttää Double Rarea, Illustration Rarea, Ultra Rarea, Special Illustration Rarea ja Hyper Rarea tuossa setissä. Setin painettu koko on 198. Kortit, joiden numero ylittää tuon koon, kuten 199/198, ovat salaisia kortteja, jotka Bulbapedia kuvaa numeroiduiksi painetun settikoon ulkopuolelle.",
        "Japanilaiset kortit Black Collectionista ja White Collectionista alkaen käyttävät kirjaimia näiden merkkien sijaan: C, U ja R, ja lisää kirjaimia harvinaisemmille korteille. Japanilainen kortti bulkkilaatikossa on yhä oikea kortti. Vertaan numeroa ja settiä. Kansio ei välitä, mitä aakkosia kulma käytti.",
      ],
    },
    {
      id: "promo",
      heading: "Promo-tähti ei ole harvinaisuustähti",
      paragraphs: [
        "Promokorteissa on usein musta tähti ja sana PROMO siinä, missä settisymboli muuten olisi, ja Bulbapedia sanoo, että niissä on tuo Black Star Promo -merkki harvinaisuusmerkin sijaan. En lue PROMOa Rareksi. Luen sen kortiksi, joka kuuluu promolistalle. [[Mikä promokortti on|/guides/promo-cards]] on pidempi muistiinpano. [[Wizards Black Star Promos|/collections/set/basep]] on ensimmäinen noista listoista tällä sivustolla, 53 korttia, Base-sarjan vieressä olematta Base.",
        "Jotkut tuotteet jättävät harvinaisuusmerkin pois toisesta syystä. Trainer Kit -korteissa voi olla siluetti harvinaisuuden sijaan, ja [[Kalos Starter Set|/collections/set/xy0]] on lyhyt 39 kortin lista, jolla julkisessa aineistossa ei ole harvinaisuutta yhdelläkään rivillä. Laitan ne numeron mukaan kuten minkä tahansa muun listan. Puuttuva merkki ei tee kortista epävirallista eikä palkintoa.",
      ],
    },
    {
      id: "binder",
      heading: "Mitä teen merkillä pöydän ääressä",
      paragraphs: [
        "Panen kortin suojaan. Löydän numeron. Panen kortin taskuun, jonka numero nimeää. Harvinaisuusmerkki voi kertoa lapselle, miksi yksi kortti boosterissa tuntui harvinaisemmalta kuin toinen. Se ei voi kertoa minulle, onko rivi 58 tyhjä. [[Kansio-opas|/guides/collecting-binders]] on järjestelmä: ensin settirivit, sitten lajirivit. Common sulkee rivin yhtä rehellisesti kuin Hyper Rare.",
        "Jos lapsi haluaa kiiltävän kortin kansion eteen, sanon ei uudelle järjestykselle ja kyllä katsomiselle. Lapsi saa pitää korttia. Sitten se palaa numeroonsa. Tähtiä täynnä oleva sivu piilottaa puuttuvan ympyrän, ja puuttuva ympyrä on usein kortti, joka tekee sivusta valmiin. [[Kerääminen lapsen kanssa|/guides/collecting-with-a-child]] on yhä yksi kansio ja lupa lopettaa. Harvinaisuusopetus mahtuu yhteen lauseeseen, kun tasku on täynnä, ei ennen.",
        "En myöskään pidä toista kansiota vain Rareille. Se olisi galleria, ja galleria on sallittu, mutta se ei ole tarkistuslista. Tarkistuslista on settisivu. Jos myöhempi merkki näkyy kortissa, jonka numero on jo täytetty yksinkertaisemmalla painoksella, yksinkertaisempi painos jää taskuun. Yksi numero, yksi tasku, settikansiossa. Kiiltävä ylimääräinen kopio palaa bulkkiin, jossa se voi täyttää lajirivin, jos se rivi on tyhjä.",
      ],
    },
  ],
  faqs: [
    {
      q: "Tarkoittaako tähti aina, että kortti on holofoil?",
      a: "Ei. Ennen Scarlet & Violetia Rare saattoi kantaa tähteä ilman foliota. Scarlet & Violetista alkaen boosterien Rare-kortit ovat holofoil. Keräilynumero päättää yhä taskun.",
    },
    {
      q: "Pitäisikö lapsen kansion ohittaa Common-kortit?",
      a: "Ei. Common-kortit ovat suurin osa settilistaa. Kansio, joka pitää vain tähdet, on galleria, jossa on reikiä siellä, missä tarkistuslistan pitäisi olla.",
    },
  ],
};
