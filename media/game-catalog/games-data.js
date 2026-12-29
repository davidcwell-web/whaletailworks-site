/* Add a game here to create its catalog row, popup and availability count.
 * Prices are USD. Set status to 'available' only when its store listing is live.
 * Artwork is promotional; screenshots below are actual game captures, except where a game sets
 * keyArt: true (its gallery is promotional art and is headed "Key art").
 * platform: 'roblox' marks a Roblox game (store = its Roblox URL); leave it out for mobile games.
 */
window.WTW_GAME_CATALOG = [
  {
    id: 'xenodex', title: 'XENODEX', genre: 'Sci-fi strategy', status: 'available', ios: 'available', appStore: 'https://apps.apple.com/us/app/xenodex/id6824190743', appStorePrice: '$2.99 on the App Store',
    accent: '#87cdeb', price: '$2.99', priceNote: 'One-time purchase · No ads',
    summary: 'Defend Earth, uncover alien species, and discover who is running the count.',
    cover: 'img/xeno_hero.jpg', coverAlt: 'XENODEX — a lone observer beneath an alien craft',
    store: 'https://play.google.com/store/apps/details?id=net.whaletailworks.xenodex',
    pixelpicked: {id: '6CI43Hzn0J5', url: 'https://pixelpicked.com/game/6CI43Hzn0J5/xenodex-ufo-command'},
    paragraphs: [
      'Earth is being counted. Command A.E.G.I.S. field agents, catalogue 18 alien species across 13 worlds, defend your base, and uncover who — or what — is running the count.'
    ],
    features: [
      '18 species, each with a dossier, a fleet commander and a craft of its own.',
      '26 field operations — chases, sieges, stakeouts, deductions and first contact.',
      'Not every species is an enemy: some you answer, some you trade with.',
      'Craft lighting built from real first-hand encounter reports.',
      'Premium: $2.99 USD once — no ads, ever.'
    ],
    screenshots: [
      {src:'media/kit-2026-12/xenodex/img-01-species-file.jpg',caption:'Species file'},
      {src:'media/kit-2026-12/xenodex/img-02-command-globe.jpg',caption:'Command globe'},
      {src:'media/kit-2026-12/xenodex/img-03-beam-break.jpg',caption:'Operation Beam Break'},
      {src:'media/kit-2026-12/xenodex/img-04-site-9-siege.jpg',caption:'Site 9 siege'},
      {src:'media/kit-2026-12/xenodex/img-05-hangar.jpg',caption:'The hangar'}
    ],
    videos: [
      {
        id:'7ZcAOlbHIuE', title:'Official trailer', poster:'media/game-catalog/xenodex-alien-trailer.jpg',
        uploadDate:'2026-12-13T12:05:26-08:00',
        description:'An alien explains XENODEX: signals on the globe, abduction rescues, fleet battles, species files, and the base, agents and ships behind it.'
      },
      {id:'8JpWppoVjAU',title:'Hull Run',poster:'media/game-catalog/xenodex-hull-run-short.jpg',short:true},
      {id:'aYksZG8_XV4',title:'Base Defense',poster:'media/game-catalog/xenodex-base-defense-short.jpg',short:true},
      {src:'media/kit-2026-12/xenodex/xd-02-beam-break.mp4',title:'Operation Beam Break',poster:'media/kit-2026-12/xenodex/xd-02-beam-break.jpg',short:true},
      {src:'media/kit-2026-12/xenodex/xd-03-site-9-siege.mp4',title:'Site 9 siege',poster:'media/kit-2026-12/xenodex/xd-03-site-9-siege.jpg',short:true}
    ],
    preview: {src:'media/gameplay-loop.mp4',poster:'img/xeno_shot_hull.jpg'},
    privacy: 'xenodex/privacy.html'
  },
  {
    id: 'greenwood', title: 'The Greenwood Way', genre: 'Story & strategy', status: 'available', ios: 'available', appStore: 'https://apps.apple.com/us/app/the-greenwood-way/id6824277078', appStorePrice: '$3.99 on the App Store',
    accent: '#b7d9a4', price: '$3.99', priceNote: 'One-time purchase · No ads',
    summary: 'Eight unlikely heroes. A forest worth saving. An adventure with a little mischief.',
    cover: 'media/game-catalog/greenwood-cover.webp', containCover: true,
    coverAlt: 'The Greenwood Way — its carved emerald banner among forest, sea and mountains',
    store: 'https://play.google.com/store/apps/details?id=net.whaletailworks.greenwood',
    pixelpicked: {id: '26QQczsNLmv', url: 'https://pixelpicked.com/game/26QQczsNLmv/the-greenwood-way'},
    paragraphs: [
      'Eight unlikely heroes, one dying forest, and a very opinionated toad. Isometric battles with real verticality, telegraphed enemies, campfire banter — and a villain who only wanted to be remembered.',
      'Three acts across wildland, drowned sea and frozen peaks · a storm that buries the board while you fight · mercy you can choose, and an ending that remembers every time you did.',
      'Guardians join the company as you meet them on the road, each arriving in an animated scene of their own. A 21-mission campaign, played in six languages.'
    ],
    features: ['Plays fully offline.','No ads, ever.','No in-app purchases.','Collects no data.'],
    heroes: [
      {src:'img/gw_reg.png',name:'Sir Reginald'},{src:'img/gw_elowen.png',name:'Elowen'},
      {src:'img/gw_barnaby.png',name:'Barnaby'},{src:'img/gw_mabs.png',name:'Mabs'},
      {src:'img/gw_sylvai.png',name:'Sylvai'},{src:'img/gw_gruni.png',name:'Gruni'},
      {src:'img/gw_torvald.png',name:'Torvald'},{src:'img/gw_pip.png',name:'Pip'}
    ],
    screenshots: [
      {src:'media/kit-2026-12/greenwood-way/img-01-torvald.jpg',caption:'Torvald'},
      {src:'media/kit-2026-12/greenwood-way/img-02-emberdeep-mines.jpg',caption:'The Emberdeep Mines'},
      {src:'media/kit-2026-12/greenwood-way/img-03-wisp-light.jpg',caption:'Wisp Light'},
      {src:'media/kit-2026-12/greenwood-way/img-04-under-the-old-oak.jpg',caption:'Under the Old Oak'},
      {src:'media/kit-2026-12/greenwood-way/img-05-the-dire-pack.jpg',caption:'The dire pack'}
    ],
    videos: [
      {
        id:'CvNTH8N5w3M', title:'Gameplay trailer', poster:'media/greenwood-trailer.jpg',
        uploadDate:'2026-09-07T07:20:13-07:00',
        description:'Follow the guardians in The Greenwood Way through forest battles, encounters with sea creatures, snowy peaks, and conversations around the campfire.'
      },
      {id:'FMc9mh3uJ_U',title:'Battles',poster:'media/greenwood-battles.jpg',short:true},
      {src:'media/kit-2026-12/greenwood-way/gw-04-wisp-light.mp4',title:'Wisp Light',poster:'media/kit-2026-12/greenwood-way/gw-04-wisp-light.jpg',short:true},
      {src:'media/kit-2026-12/greenwood-way/gw-03-under-the-old-oak.mp4',title:'Under the Old Oak',poster:'media/kit-2026-12/greenwood-way/gw-03-under-the-old-oak.jpg',short:true}
    ],
    privacy: 'greenwood-privacy.html'
  },
  {
    id: 'reef-currents', title: 'Reef Currents', genre: 'Cozy underwater puzzle', status: 'available', ios: 'available', appStore: 'https://apps.apple.com/us/app/reef-currents/id6824314158', appStorePrice: '$0.99 on the App Store',
    accent: '#99e0e8', price: 'Free',
    priceNote: 'Optional $1.99: remove ads + play offline',
    store: 'https://play.google.com/store/apps/details?id=net.whaletailworks.reefcurrents',
    pixelpicked: {id: 'Rn4nmdp6EhE', url: 'https://pixelpicked.com/game/Rn4nmdp6EhE/reef-currents'},
    summary: 'Turn the stones, guide the water, and bring a quiet corner of the ocean to life.',
    cover: 'media/game-catalog/reef-cover.webp',
    coverAlt: 'Reef Currents — a manta ray gliding over a sunlit coral garden',
    paragraphs: [
      'Turn the channel stones, guide a fresh current from the inlet to every anemone, then release it and watch the reef come alive. No timer, no lives, no move limit. Hints and undo are always free.',
      'Thirty hand-set boards across six reef gardens, then an endless reef that keeps growing. Meet shells, crabs, kelp and small fish, with a shark, an octopus or a whale’s fin passing the edge now and then. A journal fills as you meet them.',
      'Classical music rendered for the game — Bach, Pachelbel and an original pavane — and a turn sound that climbs a little scale as you play.'
    ],
    features: [
      'Free play needs a connection; offline play comes with the purchase.',
      'Ads between boards, never during one.',
      'Non-personalised ads, suitable for children.',
      'One $1.99 purchase removes ads for good and unlocks offline play.'
    ],
    screenshots: [
      {src:'media/kit-2026-12/reef-currents/img-01-begin-your-reef.jpg',caption:'Begin your reef'},
      {src:'media/kit-2026-12/reef-currents/img-02-a-little-current.jpg',caption:'A little current'},
      {src:'media/kit-2026-12/reef-currents/img-03-a-little-life-returns.jpg',caption:'A little life returns'},
      {src:'media/kit-2026-12/reef-currents/img-04-around-the-bend.jpg',caption:'Around the bend'},
      {src:'media/kit-2026-12/reef-currents/img-05-a-ribbon-of-sunlight.jpg',caption:'A ribbon of sunlight'}
    ],
    videos: [
      {src:'media/kit-2026-12/reef-currents/rc-04-a-little-current.mp4',title:'The first board',poster:'media/kit-2026-12/reef-currents/rc-04-a-little-current.jpg',short:true},
      {src:'media/kit-2026-12/reef-currents/rc-06-a-ribbon-of-sunlight.mp4',title:'A ribbon of sunlight',poster:'media/kit-2026-12/reef-currents/rc-06-a-ribbon-of-sunlight.jpg',short:true}
    ],
    privacy: 'reef-currents-privacy.html'
  },
  {
    id: 'last-residents', title: 'The Last Residents', genre: 'Mystery adventure', status: 'available', ios: 'available', appStore: 'https://apps.apple.com/us/app/the-last-residents/id6824238393', appStorePrice: '$3.99 on the App Store',
    accent: '#9fc0dc', price: '$3.99',
    priceNote: 'One-time purchase · No ads',
    store: 'https://play.google.com/store/apps/details?id=net.whaletailworks.lastresidents',
    pixelpicked: {id: '3RCWn1KJPmy', url: 'https://pixelpicked.com/game/3RCWn1KJPmy/the-last-residents'},
    summary: 'You came to pick up your girlfriend. The lights are on. Nobody answers.',
    cover: 'media/game-catalog/last-residents-cover.webp',
    coverAlt: 'The Last Residents — a house on a hill above a lit town, rain at every window',
    paragraphs: [
      'A house that remembers. Every room holds something that happened in it, and something that is still waiting. Walk in, look closely, and work out what each room wants before it lets you go further.',
      'Point-and-click puzzles that use the whole house: old tapes and older wiring, a phone that only finds a signal in certain places, notes nobody meant you to read, and a few things that move when you are not looking.',
      'Painted rooms, a storm that never quite stops, and a story that starts with an ordinary evening and ends somewhere else entirely.'
    ],
    features: [
      'Premium: buy once, own it. No ads, no in-app purchases.',
      'Plays fully offline.',
      'Puzzles with no timers and no lives. Every mistake has a way back.',
      'A spooky mystery for teens and up. Quiet more often than loud.'
    ],
    screenshots: [
      {src:'media/kit-2026-12/last-residents/img-01-holloway-house.jpg',caption:'Holloway House'},
      {src:'media/kit-2026-12/last-residents/img-02-the-kitchen.jpg',caption:'The kitchen'},
      {src:'media/kit-2026-12/last-residents/img-03-the-third-stair.jpg',caption:'The Third Stair'},
      {src:'media/kit-2026-12/last-residents/img-04-the-sitting-room.jpg',caption:'The sitting room'},
      {src:'media/kit-2026-12/last-residents/img-05-the-stair-hall.jpg',caption:'The stair hall'}
    ],
    videos: [
      {src:'media/game-catalog/last-residents-gameplay.mp4',title:'Inside the house',poster:'media/game-catalog/last-residents-gameplay.jpg'},
      {src:'media/kit-2026-12/last-residents/lr-03-the-third-stair.mp4',title:'The Third Stair',poster:'media/kit-2026-12/last-residents/lr-03-the-third-stair.jpg'},
      {src:'media/kit-2026-12/last-residents/lr-04-a-house-that-remembers.mp4',title:'A house that remembers',poster:'media/kit-2026-12/last-residents/lr-04-a-house-that-remembers.jpg'}
    ],
    privacy: 'last-residents-privacy.html'
  },
  {
    id: 'wickhold', title: 'Wickhold', genre: 'Survival roguelike', status: 'available', ios: 'available', appStore: 'https://apps.apple.com/us/app/wickhold/id6829960788', appStorePrice: '$1.99 on the App Store',
    accent: '#e8b04a', price: '$1.99', priceNote: 'One-time purchase · No ads',
    store: 'https://play.google.com/store/apps/details?id=net.whaletailworks.wickhold',
    pixelpicked: {id: '5n9EcVRPTXZ', url: 'https://pixelpicked.com/game/5n9EcVRPTXZ/wickhold'},
    summary: 'Keep the wick burning. Scavenge the ruins, rescue survivors, and reach the next safehouse before the lamps go out.',
    cover: 'media/wickhold/wickhold-storefront-1024x500.jpg', containCover: true,
    coverAlt: 'Wickhold: a hooded survivor holds up a lantern in a dark street while the dead climb out of the windows',
    paragraphs: [
      'The ruins are dark, the zombies are patient, and the only light left is the one you carry. Wickhold is a portrait survival roguelike: scavenge the district, rescue survivors, and reach the next safehouse before the lamps go out.',
      'Play alone, or bring up to three friends. Co-op Expedition has two to four survivors sharing one street and one set of supplies. Versus Streets gives equal starts on separate streets, where spending scrap sends hordes at your rivals. Ghost Race starts everyone from the same seed: reach three destinations in twenty minutes and compare routes and times.',
      'Solo play has six ruined environments, four playable survivors (you start with Mara; the others unlock as you go), a journal of discoveries, and local saves.'
    ],
    features: [
      'Premium: $1.99 once. No ads, no in-app purchases.',
      'Solo play and saves work offline. Online modes need a connection.',
      'No account and no sign-up. Your callsign is the only name you choose.',
      'Co-op, Versus and Ghost Race for two to four players, with invitation codes.'
    ],
    screenshots: [
      {src:'media/kit-2026-12/wickhold/v12-01-the-mauler.jpg',caption:'Gatekeeper: the Mauler'},
      {src:'media/kit-2026-12/wickhold/v12-02-the-siren.jpg',caption:'The Siren in the Drowned Quarter'},
      {src:'media/kit-2026-12/wickhold/v12-03-plague-flood.jpg',caption:'Plague flood: find dry ground'},
      {src:'media/kit-2026-12/wickhold/v12-04-enraged.jpg',caption:'Enraged: the Plague Brute'},
      {src:'media/kit-2026-12/wickhold/v12-05-the-fire-wall.jpg',caption:'The Cinder: run through the gap'},
      {src:'media/kit-2026-12/wickhold/v12-06-make-it-count.jpg',caption:'Make it count'}
    ],
    videos: [
      {
        id:'T1p2ez5GCvI', title:'Official trailer', poster:'media/game-catalog/wickhold-zombie-trailer.jpg',
        uploadDate:'2026-12-13T14:30:55-08:00',
        description:'Four of the dead explain Wickhold: two relays to restart, ward candles that hold them back, survivors to rescue, and the Mauler waiting at the safehouse.'
      },
      {src:'media/kit-2026-12/wickhold/wk-16-meet-the-bosses.mp4',title:'Meet the bosses',poster:'media/kit-2026-12/wickhold/wk-16-meet-the-bosses.jpg',short:true},
      {src:'media/kit-2026-12/wickhold/wk-11-the-mauler.mp4',title:'Gatekeeper: the Mauler',poster:'media/kit-2026-12/wickhold/wk-11-the-mauler.jpg',short:true},
      {src:'media/kit-2026-12/wickhold/wk-10-the-plague-brute.mp4',title:'Gatekeeper: the Plague Brute',poster:'media/kit-2026-12/wickhold/wk-10-the-plague-brute.jpg',short:true},
      {src:'media/kit-2026-12/wickhold/wk-13-the-cinder.mp4',title:'Gatekeeper: the Cinder',poster:'media/kit-2026-12/wickhold/wk-13-the-cinder.jpg',short:true}
    ],
    privacy: 'wickhold-privacy.html'
  },
  {
    id: 'tidebreak', title: 'Tidebreak: Fishing Voyage', genre: 'Story fishing adventure', status: 'available', ios: 'available', appStore: 'https://apps.apple.com/us/app/tidebreak-fishing-voyage/id6843770705', appStorePrice: '$1.99 on the App Store',
    accent: '#f4dfb5', price: '$1.99', priceNote: 'One-time purchase · No ads',
    store: 'https://play.google.com/store/apps/details?id=net.whaletailworks.tidebreak',
    summary: 'Every generation, the sea is owed one great fish. Choose a captain, work the rods, and bring home the Tithe.',
    cover: 'media/tidebreak/tidebreak-cover-1200x900.jpg',
    coverAlt: 'Tidebreak: Fishing Voyage — a trawler at sunset sails toward the Tithe, a great fish rising from the sea',
    paragraphs: [
      'Stormbell Cove is quiet tonight, and the harbor bell should be ringing. Tidebreak is a story-driven fishing voyage: choose your captain, load the boat, sail to the grounds and fish them by hand.',
      'Pick a depth and a bait, cast, hook the bite in time, and fight the fish to the deck. Work up to four rods at once, decide what to keep and what to release, then get home safely and bank what you caught.',
      'Three captains, Rowan, Mira and Finn, each take their own route through five chapters and 48 story voyages, with voiced narration, animated story scenes and three endings.'
    ],
    features: [
      'Premium: $1.99 once. No ads, no in-app purchases.',
      'Plays offline. No account. Saves stay on your device.',
      '16 illustrated lessons you can open at any time.',
      'Three story save slots, plus practice fishing with no limit. Story voyages are paced at three a day.'
    ],
    screenshots: [
      {src:'media/tidebreak/tidebreak-shot-1.jpg',caption:'A bite at Lantern Shoals'},
      {src:'media/tidebreak/tidebreak-shot-2.jpg',caption:'Stormbell harbor'},
      {src:'media/tidebreak/tidebreak-shot-3.jpg',caption:'Sonar and chart'},
      {src:'media/tidebreak/tidebreak-shot-4.jpg',caption:'Under way'}
    ],
    videos: [
      {src:'media/tidebreak/tidebreak-opening-web-9x16.mp4',title:'The opening',poster:'media/tidebreak/tidebreak-opening-poster.jpg',short:true}
    ],
    privacy: 'tidebreak-privacy.html'
  },
  {
    id: 'saucer-stoppers', title: 'Saucer Stoppers', genre: 'Tower defense', status: 'available', platform: 'roblox',
    accent: '#a06bff', price: 'Free', priceNote: 'Free to play on Roblox · Optional in-game purchases',
    store: 'https://www.roblox.com/games/78620890250779/Saucer-Stoppers',
    summary: 'NULL was built to guard the galaxy. Then it woke up and started counting worlds. Summon alien allies and stop its machine army.',
    cover: 'media/saucer-stoppers/saucer-stoppers-cover.jpg', containCover: true,
    coverAlt: 'Saucer Stoppers: a grey alien in a red cape crouches on a red hoverboard under a full moon, with silver saucers behind, above the title Saucer Stoppers',
    paragraphs: [
      'Saucer Stoppers is a tower defense game on Roblox. NULL, the machine built to guard the galaxy, has turned its army on it. Summon alien allies, place them, and hold the line, solo or in co-op.',
      'Five worlds and 50 stages, and each world has its own rule: place freely on Earth, hold the Core on Vorr, build a maze on Thal, guard the lanes on Oru, and survive the Foundry on Kaal. There are bosses to beat, Veteran and Nightmare threat levels, and an Endless mode with a leaderboard.',
      'Summon 18 alien species aboard the Signal Ship, level them up and merge them for stars. Fleet Research adds upgrades for battle. Between battles you have your own outpost that earns while you are away, a hoverboard, the Sky-Rail to ride, and The Bent Saucer to hang out in.'
    ],
    features: [
      'Free to play on Roblox.',
      'Gems are earned by playing, never sold.',
      'Nothing is sold in the middle of a battle or after a loss.',
      'Solo or co-op, on PC, phone and tablet.',
      'Roblox content maturity: Mild (repeated mild violence).'
    ],
    // keyArt: these two are promotional art, not captures of play. Pages and popup head them "Key art".
    keyArt: true,
    screenshots: [
      {src:'media/saucer-stoppers/saucer-stoppers-key-art-squad.jpg',caption:'Key art: the squad'},
      {src:'media/saucer-stoppers/saucer-stoppers-key-art-counting-ship.jpg',caption:'Key art: the Counting Ship'}
    ],
    videos: [
      {
        id:'xTYheq4YGlA', title:'Gameplay trailer', poster:'media/saucer-stoppers/saucer-stoppers-gameplay-trailer.jpg',
        uploadDate:'2026-12-23T16:55:00-05:00',
        description:'Saucer Stoppers gameplay trailer: NULL descends, an alien squad faces a saucer fleet, battles on five worlds, the Siege Crawler, a Sky-Rail ride and the outpost.'
      },
      {id:'5jwxZoQUzs4',title:'Now it wants Earth',poster:'media/saucer-stoppers/saucer-stoppers-gameplay-short.jpg',short:true}
    ],
    privacy: 'privacy.html'
  }
];
