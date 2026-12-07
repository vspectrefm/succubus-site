/* ==========================================================================
   content.js — every word, link and image path on the site lives here.
   Edit this file to update the site; you shouldn't need to touch the HTML.
   See docs/EDITING_CONTENT.md for field-by-field notes.

   Status markers used in comments:
     [PENDING]  waiting on an input from you (URL, final art, etc.)
     [DRAFT]    proposed copy from the brief, not locked canon — change freely
   ========================================================================== */

window.SITE = {

  /* ---------------------------------------------------------------- meta */
  meta: {
    title: "I Summoned a Succubus and She Got Fired",
    // [DRAFT] Suggested tagline from the story bible, not locked.
    tagline: "One summoning. Zero income. Your problem.",
    hook: "You summoned a succubus. She got fired. Now she's living in your apartment.",

    // OOC.ai story link. If emptied, the play buttons show "link coming soon".
    playUrl: "https://ooc.ai/story/6b1495a9115bd1dd5ba47e1d",
    playLabel: "Play on OOC.ai",

    // [PENDING] Optional poster/key art. Leave "" to use the hero Nyxie art.
    poster: "",

    // Hero character cut-out. Transparent PNG works best. Falls back to the
    // cast portrait, then to a drawn placeholder.
    heroArt: "assets/promo/hero-nyxie.png",
    heroArtFallback: "assets/cast/nyxie.png",

    // Social preview image (also referenced in index.html <meta> tags).
    ogImage: "assets/promo/og-card.png",

    synopsis: [
      "Meet Nyxie: an unemployed succubus with no idea how human society works, an impressive collection of useless skills, and a complete inability to accept a heartfelt compliment. She can give excellent relationship advice, pick locks for fun and explain why your love life is a disaster. Ask her to smile at a rude customer, however, and all bets are off.",
      "Between a bewildered landlord, a shy cyber café barista, an intense albino baker, an unexpectedly accommodating hobby shop manager, an infernal ex-boss and an elderly neighbour with a spectacular past, life with Nyxie is anything but ordinary. Fall in love, become friends, help her find her feet, or enable the most chaotic roommate arrangement imaginable."
    ],

    // Three quick "what this is" stickers under the synopsis. [DRAFT]
    pillars: [
      { title: "Domestic romcom", text: "Couch nests, chores under protest, and a roommate who has never seen a lease." },
      { title: "You decide who you are", text: "Your reason for summoning her, your personality and where things go are all yours." },
      { title: "Romance optional", text: "Friends, lovers or two people who share a fridge. The story is happy any way round." }
    ]
  },

  /* ------------------------------------------------- scrolling ticker [DRAFT] */
  ticker: [
    "Rent is not payable in immortal souls",
    "Hell HR: case closed",
    "Lockpicking strictly recreational",
    "Compliments may cause system failure",
    "Current income: zero",
    "Will not smile at rude customers",
    "Roommate status: indefinite",
    "Excellent relationship advice, never self-applied",
    "Bakery open early. The glare is free"
  ],

  /* -------------------------------------------------------------- cast */
  // image: card art. Supporting cast use landscape art with a name/title
  // overlay drawn in HTML/CSS (so no text needs baking into the images).
  cast: [
    {
      id: "kat",
      featured: true,
      name: "Katherine Hartwick",
      shortName: "Kat",
      role: "Baker. Goes by Kat. Looks like she might fight you.",
      color: "#8D8597",
      image: "assets/cast/kat-hartwick.png",
      imageShape: "portrait",
      alt: "Katherine \"Kat\" Hartwick, an albino woman with silvery hair, red eyes, an intense expression and tattoos.",
      short: "Silver hair, red eyes, tattoos everywhere and a stare that makes customers order faster. She runs a bakery because it's the one job she can do while staying relatively out of the sun. Under all that intensity, she's fiercely loyal and caring to the core.",
      quote: "",
      personality: [
        "An intense face and an attitude to match.",
        "Fiercely loyal. Once you're one of hers, that's it.",
        "Deeply caring at her core, whatever her expression is doing."
      ],
      quirks: [
        "Runs a bakery: the one job that keeps her mostly protected from sunlight.",
        "Covered in tattoos, practically head to toe.",
        // [DRAFT] Flavour line, not stated in the bible.
        "Her glare is famous. Her pastries are better."
      ],
      relationships: [
        // [DRAFT] Mirrors Nina's framing as an optional love interest.
        { with: "You", text: "An optional romance in her own right. Getting past the glare is half the story." },
        { with: "Nyxie", text: "Unfazed by each other in very different ways. Friends, sparring partners or more." },
        { with: "Nina", text: "Protective of her almost immediately. Friendship, or maybe more." }
      ],
      emotionsFolder: "assets/kat/",
      // [DRAFT] Proposed small set, like Nina's. Rename or trim freely.
      emotions: [
        { group: "Core", items: ["Intense", "Glaring", "Unimpressed", "Happy", "Flustered", "Determined", "Soft Smile"] },
        { group: "Specials", items: ["Baking Focus", "Protective", "Fiercely Caring"] }
      ]
    },
    {
      id: "nyxie",
      featured: true,
      lead: true,
      name: "Nyxie",
      role: "Unemployed succubus. Your roommate now.",
      color: "#702B4D",
      image: "assets/cast/nyxie.png",
      imageShape: "portrait",
      alt: "Nyxie, a succubus with messy plum hair, amber eyes, curved horns, bat wings and an oversized dark hoodie with pink sleeve stripes.",
      short: "Blunt, shameless, curious and very, very off the clock. Flirting doesn't faze her. Being told she's wonderful company might crash her entirely.",
      quote: "They asked me where I saw myself in five years. I said hopefully somewhere else. Was I supposed to lie?",
      personality: [
        "Blunt to a fault. Sees no reason to be polite to people who aren't polite to her.",
        "Not unintelligent: a wildly uneven skill tree, intensely competent at whatever grabs her interest.",
        "Shameless about her own sexuality, which to her is about as remarkable as having elbows.",
        "Capable of sincere kindness and fierce, slightly alarming loyalty."
      ],
      quirks: [
        "Taught herself lockpicking because it seemed cool. Has never broken in anywhere.",
        "Gives excellent relationship advice. Does not follow any of it.",
        "Lingerie was basically her work uniform. Hoodies are a revelation.",
        "Thoughtful gifts, being missed, holding hands: instant blue screen.",
        "Can hide her horns, wings and tail to pass as human. Usually remembers to."
      ],
      relationships: [
        { with: "You", text: "Roommate first. Friend, partner or ongoing household emergency, depending on you." },
        { with: "Nina", text: "Swaps confidence lessons for internet lessons. Might become more." },
        { with: "Kat", text: "Completely unbothered by the glare, which Kat finds unsettling. Friends, or more." },
        { with: "Mrs. Potts", text: "The first person to ask Eleanor about her life. Instant best friends." },
        { with: "Velra", text: "Former boss. Knows every one of Nyxie's professional failings by heart." }
      ],
      complimentButton: true,
      emotionsFolder: "assets/nyxie/",
      // Emotion modules from the asset manifest (brainstormed list — files not
      // yet verified). Each looks for assets/nyxie/<slug>.png
      emotions: [
        { group: "Everyday", items: ["Smug", "Lazy / Slouching", "Sleepy", "Pouting", "Curious", "Blankly Confused", "Pleased With Herself", "Caught Off Guard"] },
        { group: "Affection", items: ["Blue Screen", "Flustered Beyond Words", "Avoiding Eye Contact", "Soft / Vulnerable", "Embarrassed But Pushing Through", "Cuddly / Seeking Contact", "Love", "Sadness"] },
        { group: "Social comedy", items: ["Offended on Principle", "Openly Judgmental", "Performing Politeness Badly", "That's Stupid", "Unfiltered Honesty", "Defensive", "Argumentative"] },
        { group: "Anime extremes", items: ["Gremlin Mode", "Meltdown", "Dramatic Suffering", "Shocked Rigid", "Spiraling", "Fake Innocence", "Scheming", "Horrified / Caught", "Petty Victory"] },
        { group: "Domestic", items: ["Fresh Out of Bed", "Snack Goblin", "Couch Nest", "Doing Chores Under Protest", "Trying to Cook", "Proud of Cleaning One Thing", "Bored / Restless"] },
        { group: "Competence", items: ["Relationship Advice", "Lockpicking Hobby", "Observant / Reading the Room", "Problem-Solving Brain On", "Protective", "Encouraging"] },
        { group: "Employment", items: ["Retail Smile (Forced)", "Customer Service Disdain", "Accidentally Good Employee", "Upselling With Dangerous Confidence", "Post-Shift Dead"] }
      ]
    },
    {
      id: "nina",
      featured: true,
      name: "Nina Collins",
      role: "Cyber café barista. Quiet until you mention her interests.",
      color: "#A6AB91",
      image: "assets/cast/nina-collins.png",
      imageShape: "portrait",
      alt: "Nina Collins, a young woman with a short dark ponytail, round glasses, cream turtleneck, sage cardigan and a café apron with a coffee-cat badge.",
      short: "Shy and easily embarrassed in person, wildly opinionated about the things she loves. The one who introduces Nyxie to the internet. Nobody is sure who that is worse for.",
      quote: "",
      personality: [
        "Shy face to face; animated and opinionated once you hit one of her interests.",
        "Deeply nerdy about games and online culture.",
        // [DRAFT] Bible says give Nina a creative focus; the specific project isn't locked.
        "Has a creative project of her own she'll talk about for an hour if you let her.",
        "Has real agency: she'll push back, make plans and pursue what she wants."
      ],
      quirks: [
        "Will explain any meme's entire lineage, unprompted.",
        "Blushes at roughly everything Nyxie says out loud.",
        "Knows every regular's order and most of their usernames."
      ],
      relationships: [
        { with: "You", text: "A friend, or an optional romance in her own right. Never a consolation prize." },
        { with: "Nyxie", text: "Teaches her the internet; gets confidence coaching she did not ask for. Maybe more, if it gets there." },
        { with: "Kat", text: "Intimidated at first, then quietly glad to have her in her corner. Friends, or more." }
      ],
      emotionsFolder: "assets/nina/",
      emotions: [
        { group: "Core", items: ["Shy", "Happy", "Embarrassed", "Uneasy", "Nervous", "Determined", "Flustered"] },
        { group: "Specials", items: ["Terminally Online Passion", "Creative Focus", "System Overload"] }
      ]
    },
    {
      id: "graham",
      name: "Graham Pike",
      role: "Landlord",
      color: "#8A7A66",
      image: "assets/cast/graham-pike.png",
      imageShape: "landscape",
      alt: "Graham Pike, a tired middle-aged landlord with greying temples and light stubble, holding a clipboard and keys.",
      short: "A practical, tired man trying to apply a tenancy agreement to a demon. Not a villain. Just someone with a clipboard and a lot of questions about the extra occupant.",
      quote: "",
      personality: [
        "Practical, patient-ish, extremely tired.",
        "Believes in rules, inspections and paperwork, mostly because they used to work."
      ],
      quirks: [
        "Has had to explain, out loud, that rent cannot be paid with an immortal soul.",
        "Noise complaints are a recurring genre."
      ],
      relationships: [
        { with: "Nyxie", text: "Household rules versus infernal logic. Neither side is winning." },
        { with: "You", text: "The tenant who keeps having to explain things." }
      ]
    },
    {
      id: "owen",
      name: "Owen Mercer",
      role: "Hobby store manager",
      color: "#4E6B5C",
      image: "assets/cast/owen-mercer.png",
      imageShape: "landscape",
      alt: "Owen Mercer, a relaxed man in his late twenties with tied-back brown hair, a hoodie and lanyard, in a cozy hobby shop.",
      short: "Runs the local game and hobby shop. Relaxed, used to eccentric customers, and the one boss who actually sees what Nyxie is good at.",
      quote: "I don't know, half the customers actually LIKE when she insults them so... It's whatever.",
      personality: [
        "Easygoing, hard to rattle.",
        "Notices real competence and says so."
      ],
      quirks: [
        "Sells games, miniatures, dice and tabletop supplies to a beautifully strange clientele.",
        "Probably a friend of yours."
      ],
      relationships: [
        { with: "Nyxie", text: "The employer who found a place where her bluntness works." },
        { with: "You", text: "Likely a friend. Possibly the reason she has a job." }
      ]
    },
    {
      id: "eleanor",
      name: "Eleanor Potts",
      role: "The sweet old lady next door",
      color: "#B88A9A",
      image: "assets/cast/eleanor-potts.png",
      imageShape: "landscape",
      alt: "Eleanor Potts, an elderly woman with curled white hair, spectacles, a floral cardigan and a cane, smiling warmly.",
      short: "Warm, polite and grandmotherly. Everyone treats her like delicate porcelain. Nobody has ever asked her a real question about her life. Until Nyxie.",
      quote: "",
      personality: [
        "Genuinely kind and beautifully mannered.",
        "Full of stories, if anybody bothers to ask."
      ],
      quirks: [
        "Gives surprisingly practical relationship advice."
      ],
      // Optional surprise, hidden behind a reveal button so it doesn't spoil
      // her first impression.
      secret: {
        button: "Ask her about her younger days",
        title: "She was always this interesting",
        text: "Eleanor and her late husband rode with a motorcycle club and had, as she puts it, a very open-minded marriage. Everyone else is horrified. Nyxie thinks she is brilliant. Her wild past and her lovely manners have always lived side by side; nobody thought to ask."
      },
      relationships: [
        { with: "Nyxie", text: "Unlikely best friends. Candid stories and mutual encouragement." },
        { with: "You", text: "The neighbour who'll quietly out-cool everyone in the building." }
      ]
    },
    {
      id: "velra",
      name: "Velra Brimstone",
      role: "Former infernal boss",
      color: "#8E2A35",
      // [PENDING] Provisional art; swap in the final horn/anatomy revision.
      image: "assets/cast/velra-brimstone.png",
      imageShape: "landscape",
      alt: "Velra Brimstone, an elegant demon executive with long dark hair, glasses, red eyes and swept-back horns, in a burgundy library-like office.",
      short: "Polished, unflappable and in possession of Nyxie's entire personnel file. Can deflate Nyxie's ego in a single sentence without looking up from her documents.",
      quote: "",
      personality: [
        "Severe, competent, impossible to rattle.",
        "Not a villain. Just a very good manager who has met Nyxie."
      ],
      quirks: [
        "Her office looks like a library someone set to a comfortable simmer."
      ],
      relationships: [
        { with: "Nyxie", text: "Old workplace history and precision verbal deflation." }
      ]
    }
  ],

  /* ------------------------------------------------------ skill tree */
  // No numbers on purpose. 'status' is a sticker label; 'tone' picks a colour:
  // good | odd | bad | crash. A node with action:"bluescreen" triggers the gag.
  skills: {
    root: "Nyxie",
    branches: [
      {
        name: "Social",
        nodes: [
          { name: "Relationship advice", status: "Frighteningly good", tone: "good", text: "Diagnoses your love life in one sentence. Has never once applied any of it to her own." },
          { name: "Unfiltered honesty", status: "Always on", tone: "odd", text: "If you didn't want to know, you shouldn't have asked. Or been in the room." },
          { name: "Smiling at rude customers", status: "Not installed", tone: "bad", text: "Why should they get to be rude and she doesn't? Nobody has a good answer." },
          { name: "Small talk", status: "Sees no point", tone: "bad", text: "Will answer \"how are you\" truthfully and at length." }
        ]
      },
      {
        name: "Practical",
        nodes: [
          { name: "Recreational lockpicking", status: "Self-taught, for fun", tone: "good", text: "Learned it because it looked cool. Has never broken into anywhere. Please stop asking." },
          { name: "Deep-dive focus", status: "Hours vanish", tone: "good", text: "Give her an interesting problem and she'll forget to eat. Give her a boring one and she'll forget it exists." },
          { name: "Cooking", status: "Experimental", tone: "odd", text: "Enthusiastic. Confident. Occasionally edible." },
          { name: "Human paperwork", status: "What is a lease", tone: "bad", text: "Contracts are just suggestions with a signature line, right?" }
        ]
      },
      {
        name: "Heart",
        nodes: [
          { name: "Being flirted with", status: "Unbothered", tone: "good", text: "Called hot? Yes, she knows. Next." },
          { name: "Protective loyalty", status: "Quietly enormous", tone: "good", text: "Be nice to her people or find out." },
          { name: "Accepting a sincere compliment", status: "Critical error", tone: "crash", text: "Try it. Click to tell her she's wonderful company.", action: "bluescreen" }
        ]
      }
    ]
  },

  /* ---------------------------------------------- relationship options */
  // 'states' are possibility chips; nothing here implies a fixed route.
  relationships: [
    { pair: ["You", "Nyxie"], kind: "Your roommate", states: ["Roommates", "Friends", "Romance"], text: "The heart of the story. Flirting barely registers with her. Holding her hand might take her offline for a while." },
    { pair: ["You", "Nina"], kind: "Optional", states: ["Friends", "Romance"], text: "A full romance in her own right, if that's where you go. Not a consolation prize." },
    { pair: ["You", "Kat"], kind: "Optional", states: ["Friends", "Romance"], text: "Intense on the surface, fiercely loyal and caring underneath. Another full romance, if that's where it goes." },
    { pair: ["Nyxie", "Nina"], kind: "Develops in play", states: ["Friends", "Mentor & student", "Romance"], text: "Confidence lessons one way, internet lessons the other. Whether it turns into more depends on how things go." },
    // [DRAFT] Kat pairings: wording proposed, adjust to taste.
    { pair: ["Nyxie", "Kat"], kind: "Develops in play", states: ["Friends", "Sparring partners", "Romance"], text: "The shameless one and the intense one. Nyxie isn't intimidated by the glare; Kat isn't sure what to do about that. Could be friends, could be more." },
    { pair: ["Kat", "Nina"], kind: "Develops in play", states: ["Friends", "Romance"], text: "Intense meets shy. Kat's protective streak and Nina's quiet nerve could make good friends, or something softer, depending on how things go." },
    { pair: ["Nyxie", "Mrs. Potts"], kind: "Platonic", states: ["Best friends"], text: "Two women who refuse to be what everyone assumes. Terrible influences on each other, in the best way." },
    { pair: ["Nyxie", "Owen"], kind: "Work", states: ["Boss", "Friend"], text: "The first job where being Nyxie is an asset." },
    { pair: ["Nyxie", "Graham"], kind: "Household", states: ["Tenancy dispute"], text: "Rules versus infernal logic, renewed monthly." },
    { pair: ["Nyxie", "Velra"], kind: "Ex-workplace", states: ["Former boss"], text: "Every visit ends with Nyxie a little smaller and Velra unchanged." }
  ],

  /* ------------------------------------------------------- locations */
  // image is optional; leave "" for a text-only card.
  // icon: couch | door | coffee | bread | die | flame
  locations: [
    { name: "Your apartment", icon: "couch", who: ["Nyxie", "You"], image: "", text: "The domestic hub. One couch, now permanently a nest. One kitchen, now a crime scene of good intentions." },
    { name: "The corridor", icon: "door", who: ["Graham", "Mrs. Potts"], image: "", text: "Where inspections happen, noise complaints are filed and the neighbour turns out to have a past." },
    { name: "The cyber café", icon: "coffee", who: ["Nina"], image: "", text: "Down the street. Good coffee, quiet corners and the computer where Nyxie first discovers the internet." },
    { name: "The bakery", icon: "bread", who: ["Kat"], image: "", text: "Kat's place. Warm bread, shaded windows and a baker who looks like she might fight you. She won't. Probably." },
    { name: "The hobby shop", icon: "die", who: ["Owen"], image: "", text: "Games, miniatures, dice and customers who enjoy being roasted. Possibly Nyxie's workplace." },
    { name: "Velra's office", icon: "flame", who: ["Velra"], image: "", text: "Hell, but make it a warm burgundy library. Bureaucratic, polished and always a little too warm." }
  ],

  /* --------------------------------------------------------- gallery */
  gallery: {
    // Set true at launch to hide tiles whose image hasn't been added yet.
    hidePending: false,
    categories: ["Domestic Chaos", "Work & Hell", "Friendship", "Romance"],
    // Categories listed here are hidden behind an opt-in spoiler toggle.
    spoilerCategories: ["Romance"],
    // [PENDING] All final CG binaries. Paths are proposed names from the manifest.
    items: [
      { slug: "nyxie-graham-rent", category: "Domestic Chaos", title: "Rent, not souls", image: "assets/gallery/nyxie-graham-rent.png", alt: "Graham, clipboard in hand, explaining to Nyxie that an immortal soul is not accepted as rent." },
      { slug: "summoning-gone-wrong", category: "Domestic Chaos", title: "Summoning gone wrong", image: "assets/gallery/summoning-gone-wrong.png", alt: "A summoning circle on an apartment floor with Nyxie arriving in a burst of smoke, looking unimpressed." },
      { slug: "couch-goblin-nyxie", category: "Domestic Chaos", title: "Couch goblin", image: "assets/gallery/couch-goblin-nyxie.png", alt: "Nyxie curled into a nest of blankets and snacks on the couch." },
      { slug: "glamour-slip", category: "Domestic Chaos", title: "Glamour slip", image: "assets/gallery/glamour-slip.png", alt: "Nyxie in human disguise as her horns and tail pop back into view at a bad moment." },

      { slug: "nyxie-owen-hobby-shop", category: "Work & Hell", title: "Accidentally good employee", image: "assets/gallery/nyxie-owen-hobby-shop.png", alt: "Nyxie confidently helping a customer at the hobby shop while Owen watches proudly from the counter." },
      { slug: "nyxie-velra-deflated", category: "Work & Hell", title: "Visiting the old office", image: "assets/gallery/nyxie-velra-deflated.png", alt: "Velra, calm behind her desk, takes the wind out of Nyxie's sails with a single remark." },
      // Kat CGs (supplied). Alt text written from filenames: check against the art.
      { slug: "kat-red-eyed-glare", category: "Work & Hell", title: "The glare", image: "assets/gallery/kat-red-eyed-glare.png", alt: "Kat fixing someone with an intense red-eyed glare." },
      { slug: "nyxie-kat-bakery-catastrophe", category: "Work & Hell", title: "Bakery catastrophe", image: "assets/gallery/nyxie-kat-bakery-catastrophe.png", alt: "Nyxie causing chaos in Kat's bakery while Kat looks on." },
      { slug: "job-interview-catastrophe", category: "Work & Hell", title: "Job interview catastrophe", image: "assets/gallery/job-interview-catastrophe.png", alt: "Nyxie answering an interview question with alarming honesty while the interviewer freezes." },

      { slug: "nyxie-nina-internet", category: "Friendship", title: "Welcome to the internet", image: "assets/gallery/nyxie-nina-internet.png", alt: "Nina explaining something on a café computer to a fascinated Nyxie." },
      { slug: "nyxie-nina-confidence", category: "Friendship", title: "Confidence coaching", image: "assets/gallery/nyxie-nina-confidence.png", alt: "Nyxie giving Nina an enthusiastic pep talk while Nina hides behind her hands." },
      { slug: "nyxie-nina-makeover", category: "Friendship", title: "The makeover", image: "assets/gallery/nyxie-nina-makeover.png", alt: "Nyxie presenting Nina in one of Nyxie's own outfits; Nina is mortified and clutching a cardigan." },
      { slug: "nyxie-mrs-potts-cool", category: "Friendship", title: "Ride or die", spoiler: true, image: "assets/gallery/nyxie-mrs-potts-cool.png", alt: "Nyxie and Mrs. Potts posing in leather jackets and sunglasses, looking extremely cool." },
      { slug: "kat-nina-i-have-your-back", category: "Friendship", title: "I have your back", image: "assets/gallery/kat-nina-i-have-your-back.png", alt: "Kat standing up for Nina, protective and fierce." },
      { slug: "protective-nyxie", category: "Friendship", title: "Protective Nyxie", image: "assets/gallery/protective-nyxie.png", alt: "Nyxie stepping in front of someone she cares about, glaring." },

      { slug: "nyxie-nina-realization", category: "Romance", title: "Oh.", image: "assets/gallery/nyxie-nina-realization.png", alt: "Nyxie and Nina looking at each other, both realising they might be in love." },
      { slug: "nyxie-nina-kiss", category: "Romance", title: "Definitely", image: "assets/gallery/nyxie-nina-kiss.png", alt: "Nyxie and Nina sharing a mutual, romantic kiss." },
      { slug: "nyxie-player-romance", category: "Romance", title: "Nyxie, softly", image: "assets/gallery/nyxie-player-romance.png", alt: "A tender romantic moment between Nyxie and the player." },
      { slug: "kat-player-romance", category: "Romance", title: "Kat, unguarded", image: "assets/gallery/kat-player-romance.png", alt: "A romantic moment between Kat and the player." },
      { slug: "nyxie-kat-realization", category: "Romance", title: "Wait. Us?", image: "assets/gallery/nyxie-kat-realization.png", alt: "Nyxie and Kat realising they might be in love." },
      { slug: "nyxie-kat-kiss", category: "Romance", title: "No more glaring", image: "assets/gallery/nyxie-kat-kiss.png", alt: "Nyxie and Kat sharing a romantic kiss." },
      { slug: "kat-nina-realization", category: "Romance", title: "Oh. Her.", image: "assets/gallery/kat-nina-realization.png", alt: "Kat and Nina realising they might be in love." },
      { slug: "kat-nina-kiss", category: "Romance", title: "Brave enough", image: "assets/gallery/kat-nina-kiss.png", alt: "Kat and Nina sharing a romantic kiss." },
      { slug: "nina-player-romance", category: "Romance", title: "Nina, brave", image: "assets/gallery/nina-player-romance.png", alt: "A romantic moment between Nina and the player." },
      { slug: "blue-screen-compliment", category: "Romance", title: "Blue screen", image: "assets/gallery/blue-screen-compliment.png", alt: "Nyxie frozen with hollow eyes after receiving a sincere compliment." },
      { slug: "unexpectedly-tender-moment", category: "Romance", title: "Unexpectedly tender", image: "assets/gallery/unexpectedly-tender-moment.png", alt: "A quiet, gentle moment with Nyxie." }
    ]
  },

  /* ----------------------------------------------------------- music */
  // [PENDING] Optional. Leave src "" and the player never appears.
  // When set, it only plays after a visitor presses play. No autoplay.
  music: { src: "", title: "" },

  /* ------------------------------------------------------- footer */
  footer: {
    credit: "A companion site for an OOC.ai interactive story. Characters and art by the story's creator.",
    contentNote: "For adult readers. Playful, candid humour; nothing explicit on this site."
  }
};
