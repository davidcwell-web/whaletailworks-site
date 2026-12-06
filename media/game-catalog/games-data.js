/* Add a game here to create its catalog row, popup and availability count.
 * Prices are USD. Set status to 'available' only when its store listing is live.
 * Artwork is promotional; screenshots below are actual game captures.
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
      {src:'img/xeno_shot_globe.jpg',caption:'Orbital command'},
      {src:'img/xeno_shot_hull.jpg',caption:'Hull Run'},
      {src:'img/xeno_shot_trench.jpg',caption:'Crossfire Alley'},
      {src:'img/xeno_shot_stalker.jpg',caption:'Dead Still'},
      {src:'img/xeno_shot_lattice.jpg',caption:'Common Ground'},
      {src:'img/xeno_shot_dex.jpg',caption:'The dossier'},
      {src:'img/xeno_shot_file.jpg',caption:'Species file'}
    ],
    videos: [
      {
        id:'CyElBPor1bs', title:'Gameplay trailer', poster:'img/xeno_shot_hull.jpg',
        uploadDate:'2026-09-07T07:50:35-07:00',
        description:'XENODEX gameplay shows first contact with an alien species, a base defense mission, and a run across the hull of an alien capital ship.'
      },
      {id:'8JpWppoVjAU',title:'Hull Run',poster:'media/game-catalog/xenodex-hull-run-short.jpg',short:true},
      {id:'aYksZG8_XV4',title:'Base Defense',poster:'media/game-catalog/xenodex-base-defense-short.jpg',short:true}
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
      {src:'media/greenwood-trailer.jpg',caption:'Choose your next move'},
      {src:'img/gw_shot_camp.jpg',caption:'Camp in the Emberdeep'},
      {src:'img/gw_shot_cut.jpg',caption:'The company before Nocturne'},
      {src:'img/gw_shot_sea.jpg',caption:'The Sundered Sea'},
      {src:'img/gw_shot_wyrm.jpg',caption:"The Old Wyrm’s terraces"}
    ],
    videos: [
      {
        id:'CvNTH8N5w3M', title:'Gameplay trailer', poster:'media/greenwood-trailer.jpg',
        uploadDate:'2026-09-07T07:20:13-07:00',
        description:'Follow the guardians in The Greenwood Way through forest battles, encounters with sea creatures, snowy peaks, and conversations around the campfire.'
      },
      {id:'FMc9mh3uJ_U',title:'Battles',poster:'media/greenwood-battles.jpg',short:true}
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
      {src:'img/reef_shot_board.jpg',caption:'Guide the current'},
      {src:'img/reef_shot_complete.jpg',caption:'A little life returns'},
      {src:'img/reef_shot_map.jpg',caption:'Your little reef'}
    ],
    videos: [
      {src:'media/game-catalog/reef-currents-gameplay.mp4',title:'The first two boards',poster:'media/game-catalog/reef-currents-gameplay.jpg',short:true}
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
      {src:'img/lr_shot_kitchen.jpg',caption:'The kitchen, after dark'},
      {src:'img/lr_shot_hall.jpg',caption:'The stair hall'},
      {src:'img/lr_shot_lounge.jpg',caption:'The sitting room'},
      {src:'img/lr_shot_study.jpg',caption:'A study nobody uses'},
      {src:'img/lr_shot_garage.jpg',caption:'The garage'}
    ],
    videos: [
      {src:'media/game-catalog/last-residents-gameplay.mp4',title:'Inside the house',poster:'media/game-catalog/last-residents-gameplay.jpg'}
    ],
    privacy: 'last-residents-privacy.html'
  },
  {
    id: 'wickhold', title: 'Wickhold', genre: 'Survival roguelike', status: 'available', ios: 'available', appStore: 'https://apps.apple.com/us/app/wickhold/id6829960788', appStorePrice: '$1.99 on the App Store',
    accent: '#e8b04a', price: '$1.99', priceNote: 'One-time purchase · No ads',
    store: 'https://play.google.com/store/apps/details?id=net.whaletailworks.wickhold',
    summary: 'Keep the wick burning. Scavenge the ruins, rescue survivors, and reach the next safehouse before the lamps go out.',
    cover: 'media/wickhold/wickhold-feature-1024x500.png', containCover: true,
    coverAlt: 'Wickhold — a brass lantern glowing in a dark blue ruin',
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
      {src:'media/wickhold/wickhold-iphone-shot-1.jpg',caption:'The Blackwater Tunnels, at night'},
      {src:'media/wickhold/wickhold-iphone-shot-2.jpg',caption:'Restore the relay, hold the line'},
      {src:'media/wickhold/wickhold-iphone-shot-3.jpg',caption:'A relay in the dark'}
    ],
    videos: [
      {src:'media/wickhold/wickhold-gameplay-iphone-web.mp4',title:'Gameplay in the ruins',poster:'media/wickhold/wickhold-gameplay-iphone-poster.jpg',short:true}
    ],
    privacy: 'wickhold-privacy.html'
  },
  {
    id: 'tidebreak', title: 'Tidebreak: Fishing Voyage', genre: 'Story fishing adventure', status: 'coming-soon', ios: 'coming-soon',
    accent: '#f4dfb5', price: '$1.99', priceNote: 'One-time purchase · No ads',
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
  }
];
