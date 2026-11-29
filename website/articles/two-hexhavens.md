I hadn’t played Magic in well over a decade. I opened two [Hexhaven Invigorators][hexhaven], tried to build a deck around them, and ended up with a computer playing thousands of games for me. The testing ledger reached **25,510 games** across several versions and studies.

The result I keep coming back to was one card.

## First, Teach Me the Game Again

I remembered [Tarmogoyf][tarmogoyf-future-sight] from the Ravnica days. It cost two mana and grew as different kinds of cards went into the graveyards. [Tarmogoyf][tarmogoyf] came back alongside [Hexhaven Invigorator][hexhaven], a creature that finds lands when it takes damage. Could I use the big creature I remembered to hit the new one on purpose? [Reality Fracture release notes](https://magic.wizards.com/en/news/feature/reality-fracture-release-notes)

I used AI to catch up on Standard’s 60-card decks and Commander’s 100-card decks. I asked where older cards fit in Modern and Pioneer. I could stop at any word I didn’t know, then check the official rules before changing a list. [Wizards’ guide to Magic formats](https://magic.wizards.com/en/formats)

## Give the Deck a Test Bench

The deck had a trick where hitting my own [Hexhaven][hexhaven] could pull lands into play and make [Tarmogoyf][tarmogoyf] huge. The harder question was what to do with the other slots. How could I tell whether a new card made the deck better?

With AI, I picked swaps, wrote scripts to run games, and put the rules for passing each test in writing before Forge played a game. I kept the old list as a baseline. I’d test one change, look at what happened in the logs, and use that to decide what question to ask next. [Forge simulation docs](https://github.com/Card-Forge/forge/blob/master/docs/AI.md)

One swap was a fourth [Earthbender Ascension][ascension] in place of a [Close Encounter][close-encounter]. In the first test, I wanted more wins and at least as many games where the deck tried to cast both key creatures by turn six. The swap won **22 more games** but came up three short on that second count. Under the rule I’d set, it stayed out of the saved list.

That gave me a narrower question for a fresh test. Did the deck win more games with the swap? I wrote down that wins would decide this round and kept the early-turn numbers to help explain what I saw. Both versions faced the same 64 published decks, with matched starting positions and fresh shuffle seeds. Each played 1,024 games. The old list won **598**. The new one won **616**, a gain of about **1.8 percentage points**.

How much of that could be luck? We used a bootstrap. Think of drawing groups of games from the results and adding them up again, 10,000 times, keeping the two versions paired. The one-sided 95% lower bound was a gain of **0.68 percentage points**. I’d set the bar at zero before the run. The swap cleared it and earned a try in Arena.

After the Forge simulations, I got the cards in MTG Arena and playtested the Standard deck myself. The numbers told me which swap was worth bringing to the table. Playing the deck gave me another question to test. Could I make better decisions with the hands it actually dealt me?

## Build the Scene You Want to See

I’ve always loved RPGs, especially *Final Fantasy*. I love picking a party and finding out what those characters can do together. Commander gave me a way to bring some of that role-playing to a table at Rune & Board, a local card shop in Beaverton. I wanted to sit down with other people and play a deck that felt like a party I’d put together myself. [Rune & Board on Cardboard](https://cardboard.trading/shops/44_-124/node-14071346588)

I started with [Bartz Klauser][bartz], a *Final Fantasy* printing of [Winota, Joiner of Forces][bartz]. Every non-Human that attacks gives me a chance to find a Human in my top six cards and send them straight into the fight. I could picture the scene. A tiny [Ornithopter][ornithopter] goes in. [Éowyn][eowyn] comes charging in behind it. I wanted a deck that could set up that entrance often enough for the table to actually see it. [Bartz and Winota rules](https://magic.wizards.com/en/news/feature/final-fantasy-release-notes)

I talked through the list with AI while I learned how Commander decks fit together. How many cheap flyers do I need to get an attack going? How many Humans give me a good shot at finding one in six cards? What can the deck do if someone takes out [Bartz][bartz]? We went card by card. A bird, a bat, or a flying machine could get out early and start the attack. A Human needed to change the fight as soon as they showed up. When a slot was weak, I looked for another card that could do the job and still feel like part of the party.

I have hundreds of days of playtime in *Final Fantasy XI*. So when I saw [Absolute Virtue][absolute-virtue] on a Magic card, I remembered the boss that went about three years without a widely accepted player win. Square Enix eventually made the fight easier in 2008. I wanted to put that card down and see somebody across the table go, *Oh. That fight.* [Square Enix’s 2005 timeline](https://we-are-vanadiel.finalfantasyxi.com/history/?id=9&lang=en&year=2005) · [The 2008 changes](https://we-are-vanadiel.finalfantasyxi.com/history/?id=5&lang=en&year=2008) · [Square Enix’s account of the fight](https://www.square-enix-games.com/en_GB/news/final-fantasy-bosses)

This time I wanted to play the boss. Build up to eight mana, cast [Virtue][absolute-virtue], and give it the [Genji Glove][genji-glove] so it can strike twice and attack in a second combat. I worked with AI to write a short play guide that started with turn one. What do I put down while I’m waiting? How do I get past a blocker? What do I keep in my hand to save the creature once it’s out? I wanted the whole table to feel the moment the boss arrived. [Absolute Virtue and Genji Glove rules](https://magic.wizards.com/en/news/feature/final-fantasy-release-notes)

## I Built the Deck Tool I Wanted to Use

My [Bartz][bartz] list says **[Winota, Joiner of Forces][bartz]**. The card I want says **[Bartz Klauser][bartz]**. I love that about Magic. Now imagine checking a hundred Commander cards for the versions you actually want.

I built my own deck builder on Cardboard. Now I can paste a list, check how the names match, change quantities, and pick the art and finish I want. When I’m ready to shop, I can copy the purchase list into Card Kingdom’s builder and check the exact versions, stock, and prices there. A list I make with AI can go straight into the same review, line by line. [Cardboard](https://cardboard.trading/) · [Magic deck builder](https://mtg.cardboard.trading/deck)

I already used Card Kingdom, so I emailed them my site with AI’s help. They replied and set me up with affiliate links. That was a cool email to get. I can earn a commission on qualifying purchases through those links.

## A Rust Web Server at the Edge

Building Magic decks with AI gave me a rhythm. Talk through an idea, try it, come back with a better question. I brought my third love, Rust, into that loop and built Cardboard, a website for trading card games.

The part that felt like the bleeding edge was compiling the Leptos server to WebAssembly and running it inside `workerd`, the engine behind Cloudflare Workers. Paste a hundred cards and a Worker runs the Rust code at the edge, looks up cards in batches in D1, and sends back HTML. R2 holds the images and media. [Leptos](https://www.leptos.dev/) · [workerd](https://github.com/cloudflare/workerd) · [D1](https://developers.cloudflare.com/d1/) · [R2](https://developers.cloudflare.com/r2/)

AI helped me read WebAssembly build errors, trace how the Worker talks to D1, and figure out why a lookup was slow. I could change the code, run it, and see what happened.

Here’s one week of production, November 22–28, 2026 UTC. I wanted to see how much work came in, how long it took, and how much room the stack had to grow. At P95, about 95 out of 100 operations finished within that time. [The four golden signals](https://sre.google/sre-book/monitoring-distributed-systems/#xref_monitoring_golden-signals)

| Production service | Traffic | Latency | Resource use |
| --- | --- | --- | --- |
| **Workers / workerd** | 1.55 million invocations | 381 ms median and 927 ms P95 for HTTP 2xx–3xx responses | 36 MB isolate memory at P99, with a 128 MB limit |
| **D1 / Magic catalog** | 6.93 million read queries and 194 million rows read | 0.63 ms median and 4.86 ms P95 per query batch | 2.12 GB of the 10 GB database limit |
| **R2 / Card images** | 1.19 million operations and 37.5 GB returned | 140 ms median and 501 ms P95 per operation | 39.2 GB stored across about 487,000 objects |
| **R2 / Site assets** | 49,264 operations and 6.3 GB returned | 108 ms median and 421 ms P95 per operation | 2.9 GB stored across about 2,900 objects |

Every printing gets its own page. A sitemap helps search engines find those pages, and D1 uses indexes to find the exact edition. The image library grows as cards get looked up. When a picture is missing from R2, Cardboard can fetch it from Scryfall, save it, and serve that copy on the next request.

## Open Another Pack

I wanted to get better at Draft. You open a pack, pick one card, and pass the rest. I built Cardboard’s 3D opener so I could practice the first pick on my own. Open another pack from the same set. See if I’d stick with my first choice. The opener labels boosters with estimated odds. [How Booster Draft works](https://magic.wizards.com/en/formats/booster-draft) · [Cardboard’s pack opener](https://mtg.cardboard.trading/pack-opening)

I watched ASMR videos of real Magic packs being opened and broke them down frame by frame. Where does the wrapper bend? When does the foil tear? How long does the hand wait before it turns over the next card? I used AI to turn those notes into a script for the motion and sound. I modeled the wrapper and cards in Blender through MCP, which let the AI work with Blender. Then I made the foley in ElevenLabs and matched each sound to a movement. The crinkle goes with the bend. The rip lands when the seam gives way. That little pause before the next card is half the fun. [Blender](https://www.blender.org/) · [ElevenLabs Sound Effects](https://elevenlabs.io/sound-effects)

## Can Cardboard Pay for Itself?

I want Cardboard near the top of Google when someone asks which version of a card they’re holding. I’m learning AEO and GEO to understand how answer engines and AI search find pages they can cite. A guide to reading the set code at the bottom of a card is a place to start. [Google’s guide to AI in search](https://developers.google.com/search/docs/appearance/ai-features)

The first business test is the deck builder. I want to market it to Commander players who already need to buy cards and see how often a finished list leads to an affiliate sale. I also want to pitch Secret Lair on letting fans rip open a digital preview before a drop goes on sale. They could see the cards, hear the wrapper tear, and click through to the official drop. I’d want to see whether that experience helps sell the release. [Secret Lair](https://secretlair.wizards.com/us/en/about-us)

I still want to find more ways for a site this big to pay its way. I’ll watch what people come back for, what earns enough to keep building, and what they ask me to make next. There’s more to come.

<details>
<summary>The 60-card Standard list from Forge</summary>

This is the [four-Ascension][ascension] list from the 2,048-game comparison.

- 4 [Llanowar Elves][llanowar-elves]
- 4 [Tarmogoyf][tarmogoyf]
- 4 [Mossborn Hydra][mossborn-hydra]
- 4 [Hexhaven Invigorator][hexhaven]
- 3 [Icetill Explorer][icetill-explorer]
- 1 [Formidable Speaker][formidable-speaker]
- 4 [Earthbender Ascension][ascension]
- 4 [Self-Destruct][self-destruct]
- 1 [Close Encounter][close-encounter]
- 1 [Monstrous Emergence][monstrous-emergence]
- 3 [Something Worth Saving][something-worth-saving]
- 1 [Defend the Rider][defend-the-rider]
- 4 [Stomping Ground][stomping-ground]
- 2 [Commercial District][commercial-district]
- 3 [Roiling Canopy][roiling-canopy]
- 4 [Elven Passage][elven-passage]
- 12 [Forest][forest]
- 1 [Mountain][mountain]

</details>

<details>
<summary>Copy the deck for Arena</summary>

```text
Deck
4 Llanowar Elves
4 Tarmogoyf
4 Mossborn Hydra
4 Hexhaven Invigorator
3 Icetill Explorer
1 Formidable Speaker
4 Earthbender Ascension
4 Self-Destruct
1 Close Encounter
1 Monstrous Emergence
3 Something Worth Saving
1 Defend the Rider
4 Stomping Ground
2 Commercial District
3 Roiling Canopy
4 Elven Passage
12 Forest
1 Mountain
```

</details>

[absolute-virtue]: https://mtg.cardboard.trading/card/fin/212/absolute-virtue
[ascension]: https://mtg.cardboard.trading/card/tla/175/earthbender-ascension
[bartz]: https://mtg.cardboard.trading/card/fca/19/winota-joiner-of-forces
[close-encounter]: https://mtg.cardboard.trading/card/eoe/176/close-encounter
[commercial-district]: https://mtg.cardboard.trading/card/mkm/259/commercial-district
[defend-the-rider]: https://mtg.cardboard.trading/card/dft/157/defend-the-rider
[elven-passage]: https://mtg.cardboard.trading/card/hob/181/elven-passage
[eowyn]: https://mtg.cardboard.trading/card/ltr/201/eowyn-fearless-knight
[forest]: https://mtg.cardboard.trading/card/fra/289/forest
[formidable-speaker]: https://mtg.cardboard.trading/card/ecl/176/formidable-speaker
[genji-glove]: https://mtg.cardboard.trading/card/fin/258/genji-glove
[hexhaven]: https://mtg.cardboard.trading/card/fra/106/hexhaven-invigorator
[icetill-explorer]: https://mtg.cardboard.trading/card/eoe/192/icetill-explorer
[llanowar-elves]: https://mtg.cardboard.trading/card/fdn/227/llanowar-elves
[monstrous-emergence]: https://mtg.cardboard.trading/card/dsk/191/monstrous-emergence
[mossborn-hydra]: https://mtg.cardboard.trading/card/fdn/107/mossborn-hydra
[mountain]: https://mtg.cardboard.trading/card/fra/287/mountain
[ornithopter]: https://mtg.cardboard.trading/card/aer/167/ornithopter
[roiling-canopy]: https://mtg.cardboard.trading/card/fra/187/roiling-canopy
[self-destruct]: https://mtg.cardboard.trading/card/fin/157/self-destruct
[something-worth-saving]: https://mtg.cardboard.trading/card/fra/114/something-worth-saving
[stomping-ground]: https://mtg.cardboard.trading/card/eoe/258/stomping-ground
[tarmogoyf-future-sight]: https://mtg.cardboard.trading/card/fut/153/tarmogoyf
[tarmogoyf]: https://mtg.cardboard.trading/card/fra/116/tarmogoyf
