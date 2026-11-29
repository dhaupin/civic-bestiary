// Generated from lexicon.json by build_site.py - edit the JSON, not this file.

export const meta = {
  "title": "The Civic Bestiary",
  "description": "A field guide to the characters of the body politic: portmanteaus for performative patriotism, bad-faith debate, hypocrisy, and algorithmic radicalization - plus the documented fallacies they commit."
}

export const preface = [
  "This is a bestiary, not a dictionary. The characters in it are real, common, and close by - the flag hoodie in the school-board queue, the centrist with one newsletter, the commentator monetizing your uncle's anger. Each species is named the way a naturalist would name it: by the trait that makes it unmistakable, and by the psy-loop it runs.",
  "Two rules keep the guide from collapsing into a list of insults. The species is a pattern, not a person - a costume that wears people, not a kind of human, and one you can catch yourself in. And every entry describes a mechanism you could point at in a transcript, a rally, or a comment thread, so the name stays a tool for recognition rather than a way to end an argument.",
  "The coinages are portmanteaus on purpose: legible on first contact, slightly ridiculous on second thought. Some of these characters are trolls in the old sense, things that live under bridges and demand a toll; some are trolls in the newer one. Both are field-observed here. That is roughly the right posture for the subject.",
  "The fallacies work the other way round. They are not coinages and are not ours: they are documented errors in reasoning, named by logicians and studied by psychologists, and every one of them links to its source. Each chapter ends with the documented errors its own characters commit, so the joke arrives with its receipt attached. The definitions here are written in this guide's voice, but nothing in them is invented - if a claim about a fallacy cannot be traced to the literature, it does not go in the record. The errors that turn up in several chapters at once get a chapter of their own, because an error that belongs to everyone is one nobody flinches at any more: that is chapter V, and it is the chapter about the room rather than the people in it. The coinages are the joke; the fallacies are the part you can cite."
]

export const stats = {
  "entries": 198,
  "coinages": 104,
  "fallacies": 61,
  "chapters": 6,
  "kinds": {
    "species": 30,
    "move": 21,
    "ability": 24,
    "habitat": 15,
    "buff": 14,
    "fallacy": 61,
    "remedy": 19,
    "keystone": 14
  }
}

export const sorts = [
  {
    "id": "impact",
    "label": "Impact",
    "hint": "How much damage it does to the thing it touches - public trust, a person's standing, the soundness of an argument.",
    "scale": 5
  },
  {
    "id": "abuse",
    "label": "Abuse",
    "hint": "How often you actually meet it. The axis that puts the popular ones first.",
    "scale": 5
  },
  {
    "id": "blowback",
    "label": "Blowback",
    "hint": "What it costs the one who uses it, once somebody notices.",
    "scale": 5
  }
]

export const kinds = {
  "species": {
    "label": "Species",
    "plural": "Species",
    "coined": true,
    "path": "/species/",
    "voice": "call",
    "blurb": "A recognisable pattern of behaviour, worn like a costume - point at the pattern, not at a person.",
    "note": "A species is a costume: a pattern of behaviour a person puts on in public and expects to be read from across the room. Each entry gives the occasion it turns up on, the call that announces it, the tell that gives it away when you get close, and a counter that works on the pattern rather than the person wearing it. Start with the tell if you are trying to recognise something, and with the counter if you are standing in the room while it happens.",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text"
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text"
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list"
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text"
      }
    ],
    "sorts": [
      "impact",
      "abuse",
      "blowback"
    ]
  },
  "move": {
    "label": "Move",
    "plural": "Moves",
    "coined": true,
    "path": "/moves/",
    "voice": "tell",
    "blurb": "An action performed in the open, in front of witnesses.",
    "note": "A move is something done in the open, in front of witnesses, where the doing is the argument. Each entry names the trigger that makes it available, the tell that shows it is happening, and the counter that answers it without escalating. Moves are the verbs of the guide: if a species is who is talking, the move is what the room watches them do. Read one before the meeting rather than after it.",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text"
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text"
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text"
      }
    ],
    "sorts": [
      "impact",
      "abuse",
      "blowback"
    ]
  },
  "ability": {
    "label": "Ability",
    "plural": "Abilities",
    "coined": true,
    "path": "/abilities/",
    "voice": "effect",
    "blurb": "A capability an office, body, or machine can wield - no single person owns it.",
    "note": "An ability belongs to a position rather than a person: the power an office, a body, or a machine can reach for because of what it is. Each entry says what the ability does, who it is available to, and what answers it. Because nobody has to be named for an ability to be used, this is the kind most easily mistaken for background. It is not background. It is the part of the room that does the work.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text"
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text"
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text"
      }
    ],
    "sorts": [
      "impact",
      "abuse",
      "blowback"
    ]
  },
  "habitat": {
    "label": "Habitat",
    "plural": "Habitats",
    "coined": true,
    "path": "/habitats/",
    "voice": "signature",
    "blurb": "The place a character is found and fed - the show, the rally, the forum - and the condition that would change what the room produces.",
    "note": "A habitat is the place a character is found and fed: the show, the rally, the forum, the feed. Each entry names who carries it, what pays for it, the signature that marks it as this habitat rather than a similar room, and the condition that would change what the room produces. Habitats explain why the same person behaves differently in two buildings. If you want to change a pattern, start here: a room is usually cheaper to move than a person.",
    "identification": [
      {
        "key": "carriers",
        "label": "Carriers",
        "type": "text"
      },
      {
        "key": "economics",
        "label": "Economics",
        "type": "text"
      },
      {
        "key": "signature",
        "label": "Signature",
        "type": "text"
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text"
      }
    ],
    "sorts": [
      "impact",
      "abuse",
      "blowback"
    ]
  },
  "buff": {
    "label": "Buff",
    "plural": "Buffs",
    "coined": true,
    "path": "/buffs/",
    "voice": "tell",
    "blurb": "A temporary condition that changes what a character can get away with.",
    "note": "A buff is weather, not climate: a temporary condition that changes what a character can get away with while it lasts. Each entry says what it does, how to tell you are under it, and when it expires. Buffs answer the question of why the same move lands differently on two days, and they are the most hopeful kind in the guide, because every one of them has an expiry date printed on it.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text"
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text"
      },
      {
        "key": "expires",
        "label": "Expires",
        "type": "text"
      }
    ],
    "sorts": [
      "impact",
      "abuse",
      "blowback"
    ]
  },
  "fallacy": {
    "label": "Fallacy",
    "plural": "Fallacies",
    "coined": false,
    "path": "/fallacies/",
    "voice": "tell",
    "blurb": "A documented error in reasoning, named by logicians and psychologists - not a coinage, a real thing characters commit.",
    "note": "Fallacies are the one kind the guide did not invent. These are documented errors in reasoning, named by logicians and psychologists, and each entry gives the family it belongs to, the situation it is committed in, the tell you can transcribe, and the counter. They are here because a species needs an error to commit, and because naming the error is often the whole answer. A fallacy you can name is one you can decline.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text"
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text"
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text"
      }
    ],
    "sorts": [
      "impact",
      "abuse",
      "blowback"
    ]
  },
  "remedy": {
    "label": "Remedy",
    "plural": "Remedies",
    "coined": false,
    "path": "/remedies/",
    "voice": "effect",
    "blurb": "A procedure that works: what it does, what it costs the person using it, and how it gets captured.",
    "note": "A remedy is a procedure that works, written down as a procedure so it can be run by someone who is tired. Each entry gives what it does, what it costs the person using it, the failure mode that turns it into a formality, and the tell that it has become one. Remedies are half of chapter VI: the keystones are the offices that hold, and these are the things those offices do. Read them before you need them, and read the costs honestly.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text"
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text"
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text"
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list"
      }
    ],
    "sorts": [
      "impact",
      "abuse",
      "blowback"
    ]
  },
  "keystone": {
    "label": "Keystone",
    "plural": "Keystones",
    "coined": false,
    "path": "/keystones/",
    "voice": "call",
    "blurb": "An office whose presence holds the ecosystem together - and whose absence is the whole problem.",
    "note": "A keystone is an office whose presence holds the ecosystem together, and whose absence is the whole problem. Each entry names the office, the call that announces it, the tell that it is functioning, and the keystone itself: the thing that fails when the office is left empty or filled by someone who will not do it. These are the least satirical entries in the guide, and the ones most worth defending in public. Every pathology in chapters I to IV has a counterpart here with a job title.",
    "identification": [
      {
        "key": "office",
        "label": "Office",
        "type": "text"
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text"
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list"
      },
      {
        "key": "keystone",
        "label": "Keystone",
        "type": "text"
      }
    ],
    "sorts": [
      "impact",
      "abuse",
      "blowback"
    ]
  }
}

export const chapters = [
  {
    "id": "performative-identity",
    "roman": "I",
    "title": "Performative Identity & Weaponized Liberty",
    "note": "The first chapter is about costume. Its species perform a loyalty they do not hold, or claim a liberty they will not extend: the flag on the truck, the pin on the lapel, the word that proves which side you are on. The tells are verbal and sartorial, because a performance is built to be read from a distance by somebody who will never check it. The moves turn an argument into a loyalty test, and the abilities are the machinery that makes the test binding. Read it as a wardrobe, not a roll call.",
    "slugs": [
      "playtriot",
      "freeclaimant",
      "larptarian",
      "critizen",
      "sabotriot",
      "ismatic",
      "shibbolether",
      "patriotainment",
      "patriotainer",
      "filibluster",
      "gerrythm",
      "omnibust",
      "honeymoan",
      "pocketveto",
      "nightdocket",
      "coattails",
      "convention-bounce",
      "cloture",
      "discharge-petition",
      "vague-promises",
      "citizens-united",
      "slippery-slope",
      "no-true-scotsman",
      "appeal-to-tradition",
      "appeal-to-nature",
      "proof-by-assertion",
      "sunk-cost-fallacy",
      "im-entitled-to-my-opinion"
    ]
  },
  {
    "id": "bad-faith-debate",
    "roman": "II",
    "title": "Bad-Faith Debate & Epistemic Breakdown",
    "note": "The largest chapter, and the one the guide is named for. Its species argue without intending to be convinced: the sophistroll who knows the fallacy is a fallacy, the illogician who does not, the decorumancer who polices the tone instead of the claim, the gallopologist who answers volume with volume. Every tell here is something you could transcribe, which is the only way to tell a bad argument from a person having a bad day. The fallacies behind the seam are the ones these species commit most, and the moves are the ways an argument gets ended without being answered.",
    "slugs": [
      "sophistroll",
      "illogician",
      "jaqing-off",
      "trust-me-brofessor",
      "biasographer",
      "bleatkeeper",
      "equivangelist",
      "gallopologist",
      "decorumancer",
      "ricochetoric",
      "comment-section",
      "bothsidesing",
      "vaguebooking",
      "receiptbomb",
      "dead-cat",
      "trial-balloon",
      "friday-news-dump",
      "astroturfing",
      "motte-hop",
      "hecklers-veto",
      "flood-the-zone",
      "good-cop-bad-cop",
      "ad-hominem",
      "straw-man",
      "appeal-to-authority",
      "false-dilemma",
      "loaded-question",
      "circular-reasoning",
      "argument-from-ignorance",
      "tone-policing",
      "motte-and-bailey-fallacy",
      "texas-sharpshooter-fallacy",
      "poisoning-the-well",
      "nut-picking",
      "sealioning",
      "kafka-trap",
      "bulverism",
      "nirvana-fallacy",
      "base-rate-fallacy",
      "appeal-to-force",
      "the-fallacy-fallacy",
      "mcnamara-fallacy"
    ]
  },
  {
    "id": "hypocrisy-revisionism",
    "roman": "III",
    "title": "Hypocrisy, Revisionism & Authoritarian Submission",
    "note": "This chapter is about the record: who keeps it, who edits it, and who is believed when the two disagree. Its species revise what they said, apologise without conceding, and submit to an authority they claim to despise. The tells are documentary - the deleted post, the corrected transcript, the non-apology that names the reaction instead of the act - because a revisionist needs an archive to revise. The abilities are the ones that make the record expensive to obtain: the NDA, the qualified immunity, the SLAPP, and the judge who was chosen for the case.",
    "slugs": [
      "hypocontortionist",
      "mythstorian",
      "bootcurious",
      "crookmaxxing",
      "capitulectual",
      "subpoenado",
      "cronycle",
      "nonpology",
      "school-board-meeting",
      "blueslip",
      "recessure",
      "signaway",
      "lame-duck",
      "judge-shopping",
      "slapp",
      "nda",
      "qualified-immunity",
      "consent-decree",
      "breaking-treaties",
      "secret-meeting",
      "good-ol-boys-club",
      "unelected-official",
      "unawares",
      "plead-the-fifth",
      "depositioning",
      "two-wrongs-make-a-right",
      "post-hoc-ergo-propter-hoc",
      "special-pleading",
      "argument-to-moderation",
      "false-balance",
      "argument-from-silence"
    ]
  },
  {
    "id": "fearmongering-grift",
    "roman": "IV",
    "title": "Fearmongering, Grift & Algorithmic Radicalization",
    "note": "The chapter about attention, and who is selling it. Its species manufacture fear and then convert it: the demagogue who needs the threat, the martyr who needs the wound, the plutocrat-martyr who needs both, and the algorithm that will feed all of them to whoever stays. The habitats are the rooms where the conversion happens, from the feed to the panel to the spin room, and the abilities are the policy that keeps the supply coming: the forever war, the manufactured doubt, the lobby, the oil deal. Read this one as an economy rather than a mood.",
    "slugs": [
      "xenophobricator",
      "dramagogue",
      "angrineer",
      "martyrholic",
      "algodemic",
      "plutomartyr",
      "slopagandist",
      "cable-panel",
      "group-chat",
      "bluecheck",
      "crisisglow",
      "indictbump",
      "the-feed",
      "rubber-chicken-circuit",
      "push-poll",
      "briefing-room",
      "spin-room",
      "rally",
      "frankincense",
      "pseudo-event",
      "perp-walk",
      "access",
      "hot-mic",
      "wmd-mongering",
      "lobbyism",
      "pac-check",
      "oil-diplomacy",
      "climate-hoax",
      "forever-war",
      "appeal-to-emotion",
      "appeal-to-fear",
      "moving-the-goalposts",
      "survivorship-bias",
      "association-fallacy",
      "appeal-to-motive",
      "appeal-to-pity",
      "ad-nauseam",
      "appeal-to-novelty",
      "appeal-to-consequences"
    ]
  },
  {
    "id": "normalization",
    "roman": "V",
    "title": "Normalization, Numbness & the Noise Floor",
    "note": "Every other chapter points at a character and the errors they commit. This one points at the room: the species who keep it exactly as it is, and the machinery that does the keeping - the soft launch that makes a change official, the clause that exempts what came before, the conference where the consensus is catered, the fatigue that ends the argument by exhausting it. Its fallacies are the ones that turn up in several chapters at once, because an error everyone commits is one nobody flinches at any more. Normalization is what a body politic does with the unacceptable once the flinching stops.",
    "slugs": [
      "passoffist",
      "provocrop",
      "precedentarian",
      "soft-launch",
      "grandfather-clause",
      "industry-conference",
      "outrage-fatigue",
      "hasty-generalization",
      "cherry-picking",
      "false-equivalence",
      "anecdotal-evidence",
      "equivocation",
      "tu-quoque",
      "whataboutism",
      "appeal-to-ridicule",
      "argumentum-ad-populum",
      "thought-terminating-cliche",
      "false-attribution",
      "shifting-the-burden-of-proof",
      "gish-gallop",
      "appeal-to-the-stone",
      "shifting-baseline",
      "creeping-normality",
      "normalcy-bias",
      "just-world-hypothesis"
    ]
  },
  {
    "id": "keystones",
    "roman": "VI",
    "title": "The Keystones",
    "note": "Every character in chapters I to IV has a counterpart with a job title: the clerk who keeps the record, the auditor who reads the books, the poll worker who counts in public. This chapter is the other side of the ledger. Its keystones are the offices whose presence holds an ecosystem together and whose absence is the whole problem; its remedies are the procedures those offices run, written down so they can be repeated by someone who is tired. Read this chapter when you want to know what to defend, and what to do on a Tuesday afternoon.",
    "slugs": [
      "the-clerk",
      "the-poll-worker",
      "the-archivist",
      "the-librarian",
      "the-caseworker",
      "the-editor",
      "the-moderator",
      "the-auditor",
      "records-request",
      "the-transcript",
      "lateral-reading",
      "the-second-source",
      "the-steelman",
      "the-public-count",
      "the-written-reason",
      "the-audit",
      "random-draw",
      "fee-shift",
      "sunset-clause",
      "the-ombudsman",
      "the-public-defender",
      "the-translator",
      "the-juror",
      "the-statistician",
      "recusal",
      "cross-examination",
      "the-stay",
      "the-redistricting-commission",
      "the-carve-out",
      "notice-and-comment",
      "the-withdrawal-clause",
      "the-sponsor-line",
      "the-reserve"
    ]
  }
]

export const entries = [
  {
    "term": "Playtriot",
    "slug": "playtriot",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/playtriot.json",
    "path": "/species/playtriot/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/ˈpleɪ.tri.ət/",
    "position": 1,
    "sort": {
      "impact": 5,
      "abuse": 5,
      "blowback": 3
    },
    "etymology": "Blend of \"play\" + \"patriot\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A question about policy that has just been answered with a question about loyalty."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Do you support the troops?\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Flag decal on a leased vehicle",
          "Quotes a founder, never a statute",
          "Knows the anthem's tune, not its third verse"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Answer the flag question, then ask the policy question again. Patriotism is not a reply, and it does not survive being asked what it costs."
      }
    ],
    "voice": "\"Do you support the troops?\"",
    "senses": [
      "The pattern of substituting the symbols of citizenship for its obligations: the flag worn, the anthem invoked, the ballot skipped, the jury excused.",
      "It works because symbols are cheap and legible while obligations are slow and unphotogenic, so the display can carry a loyalty the conduct would otherwise have to earn."
    ],
    "notes": [],
    "example": "\"The flag at every rally, the anthem at every game, the ballot skipped at every election: the **playtriot** keeps the ceremony and subcontracts the duty.\"",
    "cite": null,
    "summary": "The pattern of substituting the symbols of citizenship for its obligations: the flag worn, the anthem invoked, the ballot skipped, the jury excused.",
    "og": "/og/species/playtriot.png?v=38b340bb",
    "definition": "The pattern of substituting the symbols of citizenship for its obligations: the flag worn, the anthem invoked, the ballot skipped, the jury excused.",
    "confusedWith": [
      {
        "term": "LARPtarian",
        "slug": "larptarian",
        "tell": "Both dress the part; the playtriot buys the flag, the LARPtarian buys the surplus rifle.",
        "path": "/species/larptarian/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Sabotriot",
        "slug": "sabotriot",
        "path": "/species/sabotriot/",
        "kind": "species"
      },
      {
        "term": "Frankincense",
        "slug": "frankincense",
        "path": "/buffs/frankincense/",
        "kind": "buff"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to emotion",
        "slug": "appeal-to-emotion",
        "path": "/fallacies/appeal-to-emotion/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to tradition",
        "slug": "appeal-to-tradition",
        "path": "/fallacies/appeal-to-tradition/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Sunk cost fallacy",
        "slug": "sunk-cost-fallacy",
        "path": "/fallacies/sunk-cost-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argumentum ad populum",
        "slug": "argumentum-ad-populum",
        "path": "/fallacies/argumentum-ad-populum/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Patriotainment",
        "slug": "patriotainment",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Rally",
        "slug": "rally",
        "path": "/habitats/rally/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The poll worker",
        "slug": "the-poll-worker",
        "path": "/keystones/the-poll-worker/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Freeclaimant",
    "slug": "freeclaimant",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/freeclaimant.json",
    "path": "/species/freeclaimant/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/ˈfriː.kleɪ.mənt/",
    "position": 2,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 4
    },
    "etymology": "Blend of \"free\" + \"claimant\" - one who asserts a freedom as a claim and leaves the text for someone else to produce",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A rule that applies to everyone, and a person who has just found out it applies to them."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"It's a free country.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Confuses a right with an exemption",
          "Cites freedom, never a clause",
          "Loudest where the line is longest"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask which clause, and what it says. A right that cannot be quoted is a preference with a flag on it."
      }
    ],
    "voice": "\"It's a free country.\"",
    "senses": [
      "The pattern of invoking a right without its text: liberty asserted as a mood, then applied to a rule the speaker has not read.",
      "It works because rights are real and specific, so a claim that sounds like one is hard to refuse in public - and the specificity only appears when somebody asks which clause."
    ],
    "notes": [
      {
        "label": "Etymology & Usage Note",
        "text": "Derived from the traditional verb *retard* (as in *fire-retardant*), signifying an understanding of freedom actively slowed or stunted by external agendas. Because the suffix *-tard* is commonly used online as an ableist slur, readers unfamiliar with this specific root framing may still interpret the word as derogatory without context."
      }
    ],
    "example": "\"A rule that applies to everyone, met with a right nobody can quote: the **freeclaimant** asserts the freedom as a mood and leaves the text for somebody else to find.\"",
    "cite": null,
    "summary": "The pattern of invoking a right without its text: liberty asserted as a mood, then applied to a rule the speaker has not read.",
    "og": "/og/species/freeclaimant.png?v=400b7d23",
    "definition": "The pattern of invoking a right without its text: liberty asserted as a mood, then applied to a rule the speaker has not read.",
    "confusedWith": [
      {
        "term": "Critizen",
        "slug": "critizen",
        "tell": "The freeclaimant wants no rules; the critizen insists there already are none that apply to him.",
        "path": "/species/critizen/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "LARPtarian",
        "slug": "larptarian",
        "path": "/species/larptarian/",
        "kind": "species"
      },
      {
        "term": "Playtriot",
        "slug": "playtriot",
        "path": "/species/playtriot/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to nature",
        "slug": "appeal-to-nature",
        "path": "/fallacies/appeal-to-nature/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Two wrongs make a right",
        "slug": "two-wrongs-make-a-right",
        "path": "/fallacies/two-wrongs-make-a-right/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The translator",
        "slug": "the-translator",
        "path": "/keystones/the-translator/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "LARPtarian",
    "slug": "larptarian",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/larptarian.json",
    "path": "/species/larptarian/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/ˈlɑːrpˌtɛər.i.ən/",
    "position": 3,
    "sort": {
      "impact": 3,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "Blend of \"LARP\" [Live Action Role-Play] + \"libertarian\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A conversation about self-reliance, held by someone with a mortgage and a subscription list."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"I could live off the grid tomorrow.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Solar panels on a financed roof",
          "Owns a crossbow, no arrows",
          "Files an HOA complaint about a fence"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what happens on the third day. Preparedness is a supply chain, and the fantasy usually ends where the delivery does."
      }
    ],
    "voice": "\"I could live off the grid tomorrow.\"",
    "senses": [
      "The pattern of performing self-reliance while living on the thing being denounced: the rebel with the mortgage, the survivalist with the subscription.",
      "It works because the costume is legible and the dependency is invisible, and nobody audits the third day of a fantasy."
    ],
    "notes": [],
    "example": "\"'Living off the grid', posted from a climate-controlled suburb with municipal water and a paved road: the **LARPtarian** performs the independence and keeps every utility.\"",
    "cite": null,
    "summary": "The pattern of performing self-reliance while living on the thing being denounced: the rebel with the mortgage, the survivalist with the subscription.",
    "og": "/og/species/larptarian.png?v=ee65ad54",
    "definition": "The pattern of performing self-reliance while living on the thing being denounced: the rebel with the mortgage, the survivalist with the subscription.",
    "confusedWith": [
      {
        "term": "Playtriot",
        "slug": "playtriot",
        "tell": "The LARPtarian can name the rifle's caliber; the playtriot can only name the flag's manufacturer.",
        "path": "/species/playtriot/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Critizen",
        "slug": "critizen",
        "path": "/species/critizen/",
        "kind": "species"
      },
      {
        "term": "Bootcurious",
        "slug": "bootcurious",
        "path": "/buffs/bootcurious/",
        "kind": "buff"
      },
      {
        "term": "Freeclaimant",
        "slug": "freeclaimant",
        "path": "/species/freeclaimant/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "No true Scotsman",
        "slug": "no-true-scotsman",
        "path": "/fallacies/no-true-scotsman/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to tradition",
        "slug": "appeal-to-tradition",
        "path": "/fallacies/appeal-to-tradition/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to the stone",
        "slug": "appeal-to-the-stone",
        "path": "/fallacies/appeal-to-the-stone/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Survivorship bias",
        "slug": "survivorship-bias",
        "path": "/fallacies/survivorship-bias/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Rally",
        "slug": "rally",
        "path": "/habitats/rally/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The caseworker",
        "slug": "the-caseworker",
        "path": "/keystones/the-caseworker/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Critizen",
    "slug": "critizen",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/critizen.json",
    "path": "/species/critizen/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/ˈkrɪt.ɪ.zən/",
    "position": 4,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 5
    },
    "etymology": "Blend of \"critic\" + \"citizen\" - the citizen whose critique of the rules exempts them from the rules",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "An obligation with a form attached, a deadline behind it, and a queue that has already started moving."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"That doesn't apply to me.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Names the defect in the rule, never the rule",
          "Hand-lettered plate, unsigned form, unworn lanyard",
          "Owes back taxes on principle"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the citation, then read it aloud. Every defect this species alleges has an address, and the claim rarely survives being read in the room where it was made."
      }
    ],
    "voice": "\"That doesn't apply to me.\"",
    "senses": [
      "The pattern of treating a shared obligation as something that binds other people: the tax refused on a theory, the summons answered with a citation, the permit argued instead of filed.",
      "It works because a rule is cheaper to dispute than to obey - the objection costs a sentence and the deadline costs a day - and a defect, once named, sounds like diligence rather than exemption."
    ],
    "notes": [
      {
        "label": "Former name",
        "text": "Formerly **Sovereign Shillizen**, a name that aimed at the shill and missed the wider species: the shillizen is one costume the critizen wears, and not the most common one."
      }
    ],
    "example": "\"Pulled over on plates he had printed himself, the **critizen** explained that he was travelling rather than driving, and that the officer was a corporation.\"",
    "cite": null,
    "summary": "The pattern of treating a shared obligation as something that binds other people: the tax refused on a theory, the summons answered with a citation...",
    "og": "/og/species/critizen.png?v=360d3d29",
    "definition": "The pattern of treating a shared obligation as something that binds other people: the tax refused on a theory, the summons answered with a citation, the permit argued instead of filed.",
    "confusedWith": [
      {
        "term": "Freeclaimant",
        "slug": "freeclaimant",
        "tell": "The critizen has a theory about why the rule is void; the freeclaimant has a feeling that it should be.",
        "path": "/species/freeclaimant/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "LARPtarian",
        "slug": "larptarian",
        "path": "/species/larptarian/",
        "kind": "species"
      },
      {
        "term": "Crookmaxxing",
        "slug": "crookmaxxing",
        "path": "/moves/crookmaxxing/",
        "kind": "move"
      },
      {
        "term": "Playtriot",
        "slug": "playtriot",
        "path": "/species/playtriot/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Equivocation",
        "slug": "equivocation",
        "path": "/fallacies/equivocation/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argument from ignorance",
        "slug": "argument-from-ignorance",
        "path": "/fallacies/argument-from-ignorance/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "I'm entitled to my opinion",
        "slug": "im-entitled-to-my-opinion",
        "path": "/fallacies/im-entitled-to-my-opinion/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Just-world hypothesis",
        "slug": "just-world-hypothesis",
        "path": "/fallacies/just-world-hypothesis/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "School board meeting",
        "slug": "school-board-meeting",
        "path": "/habitats/school-board-meeting/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The poll worker",
        "slug": "the-poll-worker",
        "path": "/keystones/the-poll-worker/",
        "kind": "keystone"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The public count",
        "slug": "the-public-count",
        "path": "/remedies/the-public-count/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Sabotriot",
    "slug": "sabotriot",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/sabotriot.json",
    "path": "/species/sabotriot/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/ˈsæb.ə.tri.ət/",
    "position": 5,
    "sort": {
      "impact": 5,
      "abuse": 3,
      "blowback": 5
    },
    "etymology": "Blend of \"saboteur\" + \"patriot\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A service that has just closed, and a ballot that closed it."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"I voted for the guy who'll cut it.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Votes against the subsidy, keeps the check",
          "Waves the flag at the shuttered plant",
          "Blames the other party for the closure"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Put the vote next to the closure. This is not a private hypocrisy; it is a public choice with a public receipt."
      }
    ],
    "voice": "\"I voted for the guy who'll cut it.\"",
    "senses": [
      "The pattern of voting against the service you use: the library closed by the ballot, the clinic defunded by the same hand that needed it.",
      "It works because a vote is private and a closure is public, and the distance between them is where the explanation usually stops."
    ],
    "notes": [],
    "example": "\"Voting to close the branch you use, because the people who would also lose it are the ones you cannot stand: the **sabotriot** calls that a principle and pays for it in somebody else's currency.\"",
    "cite": null,
    "summary": "The pattern of voting against the service you use: the library closed by the ballot, the clinic defunded by the same hand that needed it.",
    "og": "/og/species/sabotriot.png?v=2525c802",
    "definition": "The pattern of voting against the service you use: the library closed by the ballot, the clinic defunded by the same hand that needed it.",
    "confusedWith": [
      {
        "term": "Playtriot",
        "slug": "playtriot",
        "tell": "A playtriot performs the loyalty; a sabotriot votes it into your hospital's closure.",
        "path": "/species/playtriot/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Martyrholic",
        "slug": "martyrholic",
        "path": "/species/martyrholic/",
        "kind": "species"
      },
      {
        "term": "Bootcurious",
        "slug": "bootcurious",
        "path": "/buffs/bootcurious/",
        "kind": "buff"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Slippery slope",
        "slug": "slippery-slope",
        "path": "/fallacies/slippery-slope/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Sunk cost fallacy",
        "slug": "sunk-cost-fallacy",
        "path": "/fallacies/sunk-cost-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to force",
        "slug": "appeal-to-force",
        "path": "/fallacies/appeal-to-force/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "School board meeting",
        "slug": "school-board-meeting",
        "path": "/habitats/school-board-meeting/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The clerk",
        "slug": "the-clerk",
        "path": "/keystones/the-clerk/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Ismatic",
    "slug": "ismatic",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/ismatic.json",
    "path": "/species/ismatic/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/ˌɪzˈmæt.ɪk/",
    "position": 6,
    "sort": {
      "impact": 4,
      "abuse": 5,
      "blowback": 3
    },
    "etymology": "Blend of \"-ism\" + \"automatic\" - the label that fires before anything has been read.",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A proposal that could be argued on its merits, and a room where the cheapest available reply is a word that ends the argument."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Sounds like socialism to me.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Uses the word for a policy, a person and a sandwich in the same thread",
          "Cannot define it when asked, but is certain who has it",
          "The accusation grows as the argument is won"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the definition, then the instance: which policy, and which clause? An accusation that has to name a target stops being one."
      }
    ],
    "voice": "\"Sounds like socialism to me.\"",
    "senses": [
      "The pattern of accusing by label: socialist, communist, Marxist, groomer, woke - the word is fired at whatever is in front of it, so the accusation never has to survive a definition.",
      "It works because the label is a loyalty test and not a claim: \"socialist\" here means \"not one of us\", which cannot be checked and therefore cannot be answered."
    ],
    "notes": [],
    "example": "\"He called the library levy socialist, the zoning change communist and the flu shot Marxist, and could not define any of the three - a textbook **ismatic**, firing the word before reading the thing.\"",
    "cite": null,
    "summary": "The pattern of accusing by label: socialist, communist, Marxist, groomer, woke - the word is fired at whatever is in front of it, so the accusation...",
    "og": "/og/species/ismatic.png?v=e7207916",
    "definition": "The pattern of accusing by label: socialist, communist, Marxist, groomer, woke - the word is fired at whatever is in front of it, so the accusation never has to survive a definition.",
    "confusedWith": [
      {
        "term": "Ricochetoric",
        "slug": "ricochetoric",
        "tell": "Both fire without aiming; the ricochetoric fires claims, the ismatic fires labels, and neither has to defend a shot.",
        "path": "/species/ricochetoric/",
        "kind": "species"
      },
      {
        "term": "Xenophobricator",
        "slug": "xenophobricator",
        "tell": "The xenophobricator blames the newest arrivals for a failure; the ismatic blames the proposal with the word that belongs to them. Both skip the mechanism.",
        "path": "/species/xenophobricator/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Shibbolether",
        "slug": "shibbolether",
        "path": "/species/shibbolether/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Bulverism",
        "slug": "bulverism",
        "path": "/fallacies/bulverism/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Poisoning the well",
        "slug": "poisoning-the-well",
        "path": "/fallacies/poisoning-the-well/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Kafka trap",
        "slug": "kafka-trap",
        "path": "/fallacies/kafka-trap/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Association fallacy",
        "slug": "association-fallacy",
        "path": "/fallacies/association-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Thought-terminating cliché",
        "slug": "thought-terminating-cliche",
        "path": "/fallacies/thought-terminating-cliche/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "Shibbolether",
    "slug": "shibbolether",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/shibbolether.json",
    "path": "/species/shibbolether/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/ˈʃɪb.ə.leθ.ər/",
    "position": 7,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "From \"shibboleth\", the word that told friend from enemy at the ford, + \"-er\" - the one who keeps asking for it.",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A question that could be answered by looking at the thing, asked in a room that would rather know which side you are on."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Whose side are you on?\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Answers a question about the policy with a question about allegiance",
          "Treats \"both sides have a point\" as a betrayal rather than a position",
          "Never says what their side is for, only who is against it"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Answer the side question once, plainly, then ask what the side is for: name one thing your side would do about this. The demand only works while the substance stays unmentioned."
      }
    ],
    "voice": "\"Whose side are you on?\"",
    "senses": [
      "The pattern of replacing the question with the allegiance: every disagreement becomes a choice of sides, and having a side is offered as the whole answer.",
      "It works because a side is cheap to declare and expensive to defend - so while the argument stays at whose side you are on, nobody has to say whether their side is right, or what it would do."
    ],
    "notes": [],
    "example": "\"Ask what the bill changes, and the answer is a question about whose side you are on: the **shibbolether** keeps the conversation at the password and never at the policy.\"",
    "cite": null,
    "summary": "The pattern of replacing the question with the allegiance: every disagreement becomes a choice of sides, and having a side is offered as the whole...",
    "og": "/og/species/shibbolether.png?v=9a9c528f",
    "definition": "The pattern of replacing the question with the allegiance: every disagreement becomes a choice of sides, and having a side is offered as the whole answer.",
    "confusedWith": [
      {
        "term": "Bothsidesing",
        "slug": "bothsidesing",
        "tell": "The bothsideser refuses to pick a side and calls it fairness; the shibbolether picks one for you and calls it loyalty. Both keep the question off the merits.",
        "path": "/moves/bothsidesing/",
        "kind": "move"
      }
    ],
    "related": [
      {
        "term": "Ismatic",
        "slug": "ismatic",
        "path": "/species/ismatic/",
        "kind": "species"
      },
      {
        "term": "Playtriot",
        "slug": "playtriot",
        "path": "/species/playtriot/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "False dilemma",
        "slug": "false-dilemma",
        "path": "/fallacies/false-dilemma/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Loaded question",
        "slug": "loaded-question",
        "path": "/fallacies/loaded-question/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Bulverism",
        "slug": "bulverism",
        "path": "/fallacies/bulverism/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Association fallacy",
        "slug": "association-fallacy",
        "path": "/fallacies/association-fallacy/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "Patriotainment",
    "slug": "patriotainment",
    "kind": "habitat",
    "kindLabel": "Habitat",
    "source": "data/entries/habitats/patriotainment.json",
    "path": "/habitats/patriotainment/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/ˈpeɪ.tri.ə.ˌteɪn.mənt/",
    "position": 8,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 2
    },
    "etymology": "Blend of \"patriot\" + \"entertainment\"",
    "identification": [
      {
        "key": "carriers",
        "label": "Carriers",
        "type": "text",
        "value": "Cable primetime, streaming specials, rally tours, and the merch drop that follows each one."
      },
      {
        "key": "economics",
        "label": "Economics",
        "type": "text",
        "value": "Ad rates keyed to outrage, an eighty-dollar hoodie, and a subscription tier for the uncut version."
      },
      {
        "key": "signature",
        "label": "Signature",
        "type": "text",
        "value": "A countdown clock over a battlefield, and a sponsor read that starts before the anthem finishes."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Change the payment. A subscription, a public broadcaster, or one night without the channel - the format follows the revenue, and nothing else moves it."
      }
    ],
    "voice": "A countdown clock over a battlefield, and a sponsor read that starts before the anthem finishes.",
    "senses": [
      "The commercial apparatus that converts national identity into subscription content - merch lines, streaming specials, rally tours - where loving the country is something you buy a ticket to watch rather than something you owe the people living in it.",
      "A mode of civic life in which the spectacle of patriotism substitutes entirely for its obligations, so that cheering loudest counts as service and noticing anything else counts as betrayal."
    ],
    "notes": [],
    "example": "\"Eighty-dollar hoodies, four-hundred-dollar seats, and a two-hour set about how the country is under attack - that isn't a movement, that's **patriotainment** at arena scale.\"",
    "cite": null,
    "summary": "The commercial apparatus that converts national identity into subscription content - merch lines, streaming specials, rally tours - where loving...",
    "og": "/og/habitat/patriotainment.png?v=6583a767",
    "definition": "The commercial apparatus that converts national identity into subscription content - merch lines, streaming specials, rally tours - where loving the country is something you buy a ticket to watch rather than something you owe the people living in it.",
    "confusedWith": [
      {
        "term": "Angrineer",
        "slug": "angrineer",
        "tell": "The angrineer sells the anger; the patriotainer sells the merchandise that goes with it.",
        "path": "/species/angrineer/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Playtriot",
        "slug": "playtriot",
        "path": "/species/playtriot/",
        "kind": "species"
      },
      {
        "term": "Sabotriot",
        "slug": "sabotriot",
        "path": "/species/sabotriot/",
        "kind": "species"
      },
      {
        "term": "Patriotainer",
        "slug": "patriotainer",
        "path": "/species/patriotainer/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Patriotainer",
        "slug": "patriotainer",
        "path": "/species/patriotainer/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Playtriot",
        "slug": "playtriot",
        "path": "/species/playtriot/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Proof by assertion",
        "slug": "proof-by-assertion",
        "path": "/fallacies/proof-by-assertion/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Thought-terminating cliché",
        "slug": "thought-terminating-cliche",
        "path": "/fallacies/thought-terminating-cliche/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Gish gallop",
        "slug": "gish-gallop",
        "path": "/fallacies/gish-gallop/",
        "kind": "fallacy"
      },
      {
        "rel": "uses",
        "label": "Uses",
        "term": "Citizens United",
        "slug": "citizens-united",
        "path": "/abilities/citizens-united/",
        "kind": "ability"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Mythstorian",
        "slug": "mythstorian",
        "path": "/species/mythstorian/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Circular reasoning",
        "slug": "circular-reasoning",
        "path": "/fallacies/circular-reasoning/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Survivorship bias",
        "slug": "survivorship-bias",
        "path": "/fallacies/survivorship-bias/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The audit",
        "slug": "the-audit",
        "path": "/remedies/the-audit/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Patriotainer",
    "slug": "patriotainer",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/patriotainer.json",
    "path": "/species/patriotainer/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/ˈpeɪ.tri.ə.ˌteɪ.nər/",
    "position": 9,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "Back-formation from \"patriotainment\": the performer the format cannot run without",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A commercial break that needs a grievance to sell the next segment."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Folks, they don't want you to know this.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Every segment ends on a sponsor read",
          "Owns the flag as a prop and licenses the footage",
          "Says \"the country\" when meaning \"my audience\"",
          "No position survives a ratings dip"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what was withheld and who was paid. The audience is the product, and the \"they\" is usually the sponsor."
      }
    ],
    "voice": "\"Folks, they don't want you to know this.\"",
    "senses": [
      "The pattern of converting national identity into inventory: the flag as a prop, the outrage as a slot, the certainty as a requirement of the format.",
      "It works because the segment is paid for by attention, and a conclusion is more bookable than a question - so being right becomes a liability no sponsor will underwrite."
    ],
    "notes": [],
    "example": "\"One segment mourning the republic, the next selling the supplement that will save it: the **patriotainer** converts the national emergency into a product with a checkout page.\"",
    "cite": null,
    "summary": "The pattern of converting national identity into inventory: the flag as a prop, the outrage as a slot, the certainty as a requirement of the format.",
    "og": "/og/species/patriotainer.png?v=87f21d10",
    "definition": "The pattern of converting national identity into inventory: the flag as a prop, the outrage as a slot, the certainty as a requirement of the format.",
    "confusedWith": [
      {
        "term": "Playtriot",
        "slug": "playtriot",
        "tell": "The playtriot performs for free and believes it; the patriotainer performs on contract and invoices for it.",
        "path": "/species/playtriot/",
        "kind": "species"
      },
      {
        "term": "Patriotainment",
        "slug": "patriotainment",
        "tell": "The format is the show; the patriotainer is the person the show is built around - and the one who gets replaced when the timeslot moves.",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      }
    ],
    "related": [
      {
        "term": "Rubber chicken circuit",
        "slug": "rubber-chicken-circuit",
        "path": "/habitats/rubber-chicken-circuit/",
        "kind": "habitat"
      },
      {
        "term": "Slopagandist",
        "slug": "slopagandist",
        "path": "/species/slopagandist/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "performs",
        "label": "Performs",
        "term": "JAQing Off",
        "slug": "jaqing-off",
        "path": "/moves/jaqing-off/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Proof by assertion",
        "slug": "proof-by-assertion",
        "path": "/fallacies/proof-by-assertion/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to emotion",
        "slug": "appeal-to-emotion",
        "path": "/fallacies/appeal-to-emotion/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to ridicule",
        "slug": "appeal-to-ridicule",
        "path": "/fallacies/appeal-to-ridicule/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Straw man",
        "slug": "straw-man",
        "path": "/fallacies/straw-man/",
        "kind": "fallacy"
      },
      {
        "rel": "performs",
        "label": "Performs",
        "term": "Vague promises",
        "slug": "vague-promises",
        "path": "/moves/vague-promises/",
        "kind": "move"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Patriotainment",
        "slug": "patriotainment",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Rubber chicken circuit",
        "slug": "rubber-chicken-circuit",
        "path": "/habitats/rubber-chicken-circuit/",
        "kind": "habitat"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Pseudo-event",
        "slug": "pseudo-event",
        "path": "/habitats/pseudo-event/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The second source",
        "slug": "the-second-source",
        "path": "/remedies/the-second-source/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Filibluster",
    "slug": "filibluster",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/filibluster.json",
    "path": "/abilities/filibluster/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun / verb",
    "ipa": "/ˈfɪl.ɪˌblʌs.tər/",
    "position": 10,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 4
    },
    "etymology": "Blend of \"filibuster\" + \"bluster\"",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Converts a minority into a veto by outlasting the clock, without ever having to win the argument."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "Any member of a chamber that still keeps a speaking clock, a quorum, and a camera."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Cloture, a quorum that stays awake, or the nuclear option - each of which spends the institution to buy back the hour."
      }
    ],
    "voice": "Converts a minority into a veto by outlasting the clock, without ever having to win the argument.",
    "senses": [
      "The procedural power of a legislative minority to stop the body from acting by refusing to stop talking - a capability of the seat rather than the person, available to anyone willing to read the phone book into the record.",
      "It works because the rules protect the speaker, not the subject. The longer a speech runs, the more the room's patience - and not its argument - becomes the thing under negotiation, so the win goes to whoever has least to lose by staying."
    ],
    "notes": [],
    "example": "\"He read the bill's table of contents, then the Bible, then his own memoir; by hour nine the compromise was dead and the cameras had gone home - a textbook **filibluster**.\"",
    "cite": {
      "label": "Wikipedia · Filibuster",
      "url": "https://en.wikipedia.org/wiki/Filibuster"
    },
    "summary": "The procedural power of a legislative minority to stop the body from acting by refusing to stop talking - a capability of the seat rather...",
    "og": "/og/ability/filibluster.png?v=b91113dc",
    "definition": "The procedural power of a legislative minority to stop the body from acting by refusing to stop talking - a capability of the seat rather than the person, available to anyone willing to read the phone book into the record.",
    "confusedWith": [
      {
        "term": "Omnibust",
        "slug": "omnibust",
        "tell": "The filibluster is performed aloud, for the clock; the omnibust is performed at 3 a.m., for the printer.",
        "path": "/abilities/omnibust/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Dramagogue",
        "slug": "dramagogue",
        "path": "/species/dramagogue/",
        "kind": "species"
      },
      {
        "term": "Patriotainer",
        "slug": "patriotainer",
        "path": "/species/patriotainer/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Ad nauseam",
        "slug": "ad-nauseam",
        "path": "/fallacies/ad-nauseam/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Gish gallop",
        "slug": "gish-gallop",
        "path": "/fallacies/gish-gallop/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Cloture",
        "slug": "cloture",
        "path": "/abilities/cloture/",
        "kind": "ability"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Discharge petition",
        "slug": "discharge-petition",
        "path": "/abilities/discharge-petition/",
        "kind": "ability"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Gerrythm",
    "slug": "gerrythm",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/gerrythm.json",
    "path": "/abilities/gerrythm/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/ˈdʒɛr.iˌðəm/",
    "position": 11,
    "sort": {
      "impact": 5,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "Blend of \"gerrymander\" + \"algorithm\"",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Draws the district you are going to win, at machine speed, before anyone has voted."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "State legislatures with a census, a map, and a data vendor on retainer."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "An independent commission with a drawing mandate, or a court willing to read the code."
      }
    ],
    "voice": "Draws the district you are going to win, at machine speed, before anyone has voted.",
    "senses": [
      "The capability of a legislature to choose its voters instead of the reverse - now run by software that tests ten thousand maps overnight against turnout history and keeps the one most likely to survive a court.",
      "It works because a district line is not an argument, so it never has to be defended as one. By the time anyone can prove the intent, the map has already elected three cycles of the people who drew it."
    ],
    "notes": [],
    "example": "\"The county split cleanly down a cul-de-sac, and the incumbent's house landed in a district with none of his old voters - the **gerrythm** had run overnight and nobody had seen the code.\"",
    "cite": {
      "label": "Wikipedia · Gerrymandering",
      "url": "https://en.wikipedia.org/wiki/Gerrymandering"
    },
    "summary": "The capability of a legislature to choose its voters instead of the reverse - now run by software that tests ten thousand maps overnight against...",
    "og": "/og/ability/gerrythm.png?v=07b61f3d",
    "definition": "The capability of a legislature to choose its voters instead of the reverse - now run by software that tests ten thousand maps overnight against turnout history and keeps the one most likely to survive a court.",
    "confusedWith": [
      {
        "term": "Filibluster",
        "slug": "filibluster",
        "tell": "The filibluster wins the hour; the gerrythm wins the decade.",
        "path": "/abilities/filibluster/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "The redistricting commission",
        "slug": "the-redistricting-commission",
        "path": "/keystones/the-redistricting-commission/",
        "kind": "keystone"
      },
      {
        "term": "Algodemic",
        "slug": "algodemic",
        "path": "/species/algodemic/",
        "kind": "species"
      },
      {
        "term": "Omnibust",
        "slug": "omnibust",
        "path": "/abilities/omnibust/",
        "kind": "ability"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Texas sharpshooter fallacy",
        "slug": "texas-sharpshooter-fallacy",
        "path": "/fallacies/texas-sharpshooter-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Cherry picking",
        "slug": "cherry-picking",
        "path": "/fallacies/cherry-picking/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The redistricting commission",
        "slug": "the-redistricting-commission",
        "path": "/keystones/the-redistricting-commission/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Omnibust",
    "slug": "omnibust",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/omnibust.json",
    "path": "/abilities/omnibust/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/ˈɒm.nɪˌbʌst/",
    "position": 12,
    "sort": {
      "impact": 5,
      "abuse": 3,
      "blowback": 4
    },
    "etymology": "Blend of \"omnibus\" + \"bust\"",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Passes a thousand pages nobody has read by making the reading of them the thing that keeps the lights off."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "Appropriators, at three in the morning, with a shutdown clock on the wall."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "A single-subject rule, a mandatory reading period, or a clerk with stamina and a public log."
      }
    ],
    "voice": "Passes a thousand pages nobody has read by making the reading of them the thing that keeps the lights off.",
    "senses": [
      "The capability of a legislature to bundle everything it cannot defend separately into one document too large to read and too urgent to refuse.",
      "It works because the deadline does the arguing. Every objection can be answered with the same sentence - the government closes Friday - so the bill's contents are never weighed against each other, only against the clock."
    ],
    "notes": [],
    "example": "\"The **omnibust** carried a bridge, a ban, three tax credits and a paragraph nobody has explained, and it passed at 3:41 a.m. because the alternative was a shutdown.\"",
    "cite": {
      "label": "Wikipedia · Omnibus bill",
      "url": "https://en.wikipedia.org/wiki/Omnibus_bill"
    },
    "summary": "The capability of a legislature to bundle everything it cannot defend separately into one document too large to read and too urgent to refuse.",
    "og": "/og/ability/omnibust.png?v=96792874",
    "definition": "The capability of a legislature to bundle everything it cannot defend separately into one document too large to read and too urgent to refuse.",
    "confusedWith": [
      {
        "term": "Filibluster",
        "slug": "filibluster",
        "tell": "The filibluster stops a bill by talking; the omnibust passes one by making sure nobody can.",
        "path": "/abilities/filibluster/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Gerrythm",
        "slug": "gerrythm",
        "path": "/abilities/gerrythm/",
        "kind": "ability"
      },
      {
        "term": "Oil diplomacy",
        "slug": "oil-diplomacy",
        "path": "/abilities/oil-diplomacy/",
        "kind": "ability"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "False dilemma",
        "slug": "false-dilemma",
        "path": "/fallacies/false-dilemma/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to fear",
        "slug": "appeal-to-fear",
        "path": "/fallacies/appeal-to-fear/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The clerk",
        "slug": "the-clerk",
        "path": "/keystones/the-clerk/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Honeymoan",
    "slug": "honeymoan",
    "kind": "buff",
    "kindLabel": "Buff",
    "source": "data/entries/buffs/honeymoan.json",
    "path": "/buffs/honeymoan/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/ˈhʌn.iˌməʊn/",
    "position": 13,
    "sort": {
      "impact": 3,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "Blend of \"honeymoon\" + \"moan\"",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "For the first hundred days, any criticism of the winner is heard as grief, and any objection as sour grapes."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "\"Give him a chance\" from someone who gave the last one four years of scrutiny and no chance at all."
      },
      {
        "key": "expires",
        "label": "Expires",
        "type": "text",
        "value": "The first budget, the first appointment, or the first scandal - whichever lands before the hundred days are up."
      }
    ],
    "voice": "\"Give him a chance\" from someone who gave the last one four years of scrutiny and no chance at all.",
    "senses": [
      "A temporary condition in which a fresh mandate excuses everything the campaign did not explain, and the losing side is expected to be quiet about it.",
      "It works because a new administration is owed a hearing, and a hearing is easy to extend into a silence. The grace period is real; the only open question is who gets to decide when it ends."
    ],
    "notes": [],
    "example": "\"Every question about the transition was met with **honeymoan** - he just got there, give him time - and the time ran out with the ethics waivers still unsigned.\"",
    "cite": {
      "label": "Wikipedia · Grace period (politics)",
      "url": "https://en.wikipedia.org/wiki/Grace_period#Politics"
    },
    "summary": "A temporary condition in which a fresh mandate excuses everything the campaign did not explain, and the losing side is expected to be quiet about it.",
    "og": "/og/buff/honeymoan.png?v=5342c574",
    "definition": "A temporary condition in which a fresh mandate excuses everything the campaign did not explain, and the losing side is expected to be quiet about it.",
    "confusedWith": [
      {
        "term": "Crisisglow",
        "slug": "crisisglow",
        "tell": "The honeymoan is grace after a win; the crisisglow is authority during a panic. One is granted by the calendar, the other by the alarm.",
        "path": "/buffs/crisisglow/",
        "kind": "buff"
      }
    ],
    "related": [
      {
        "term": "Playtriot",
        "slug": "playtriot",
        "path": "/species/playtriot/",
        "kind": "species"
      },
      {
        "term": "Patriotainer",
        "slug": "patriotainer",
        "path": "/species/patriotainer/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to novelty",
        "slug": "appeal-to-novelty",
        "path": "/fallacies/appeal-to-novelty/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Special pleading",
        "slug": "special-pleading",
        "path": "/fallacies/special-pleading/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "Pocketveto",
    "slug": "pocketveto",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/pocketveto.json",
    "path": "/abilities/pocketveto/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun / verb",
    "ipa": "/ˈpɒk.ɪtˌviː.təʊ/",
    "position": 14,
    "sort": {
      "impact": 4,
      "abuse": 2,
      "blowback": 4
    },
    "etymology": "Blend of \"pocket\" + \"veto\", from the constitutional pocket veto",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Kills a bill by doing nothing, inside a ten-day window the chamber is not allowed to watch."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "A president, a bill passed near the end of a session, and a Congress that has gone home."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Stay in session. A pro forma gavel every few days keeps the ten-day clock running and forces the objection into writing."
      }
    ],
    "voice": "Kills a bill by doing nothing, inside a ten-day window the chamber is not allowed to watch.",
    "senses": [
      "The constitutional power to let a bill die unsigned: the president neither signs nor returns it, Congress adjourns within ten days, and the bill is simply not law - no message, no veto to override, no vote to defend.",
      "It works because absence is not an act. A regular veto is a public document that invites a two-thirds fight; a pocket veto is a calendar, and there is nobody to argue with. The clause was written for a president travelling by horse, and it still works because Congress still goes home."
    ],
    "notes": [],
    "example": "\"The bill passed in December, the president went to Camp David, and the **pocketveto** did what a veto message could not - it ended the argument without leaving a record to run against.\"",
    "cite": {
      "label": "Wikipedia · Pocket veto",
      "url": "https://en.wikipedia.org/wiki/Pocket_veto"
    },
    "summary": "The constitutional power to let a bill die unsigned: the president neither signs nor returns it, Congress adjourns within ten days, and the bill...",
    "og": "/og/ability/pocketveto.png?v=43239d35",
    "definition": "The constitutional power to let a bill die unsigned: the president neither signs nor returns it, Congress adjourns within ten days, and the bill is simply not law - no message, no veto to override, no vote to defend.",
    "confusedWith": [
      {
        "term": "Filibluster",
        "slug": "filibluster",
        "tell": "The filibluster stops a bill by refusing to sit down; the pocketveto stops one by standing up and leaving.",
        "path": "/abilities/filibluster/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Signaway",
        "slug": "signaway",
        "path": "/abilities/signaway/",
        "kind": "ability"
      },
      {
        "term": "Omnibust",
        "slug": "omnibust",
        "path": "/abilities/omnibust/",
        "kind": "ability"
      },
      {
        "term": "Recessure",
        "slug": "recessure",
        "path": "/abilities/recessure/",
        "kind": "ability"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argument from silence",
        "slug": "argument-from-silence",
        "path": "/fallacies/argument-from-silence/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The clerk",
        "slug": "the-clerk",
        "path": "/keystones/the-clerk/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Nightdocket",
    "slug": "nightdocket",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/nightdocket.json",
    "path": "/abilities/nightdocket/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/ˈnaɪtˌdɒk.ɪt/",
    "position": 15,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 4
    },
    "etymology": "Blend of \"night\" + \"docket\", from the emergency docket the court keeps after hours",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Decides the emergency case at midnight, in one unsigned paragraph, before anyone has argued it."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "An appellate court with an emergency application, a filing deadline, and no argument on the calendar."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Publish the reasoning and treat the order as precedent. A docket that leaves a record is harder to use as a shortcut."
      }
    ],
    "voice": "Decides the emergency case at midnight, in one unsigned paragraph, before anyone has argued it.",
    "senses": [
      "The emergency or shadow docket: applications decided on the papers, often within hours, frequently unsigned and unexplained - relief that shapes the law without the hearing the law usually requires.",
      "It works because emergencies are real and calendars are not. A stay granted at midnight is legally identical to a stay granted after argument, but it arrives without the record that would let anyone argue with it - and the emergency is often the point."
    ],
    "notes": [],
    "example": "\"The **nightdocket** granted the stay at 11:40 p.m., one paragraph, no signature, and by morning the policy was suspended and the reasoning was a footnote in somebody else's brief.\"",
    "cite": {
      "label": "Wikipedia · Shadow docket",
      "url": "https://en.wikipedia.org/wiki/Shadow_docket"
    },
    "summary": "The emergency or shadow docket: applications decided on the papers, often within hours, frequently unsigned and unexplained - relief that shapes...",
    "og": "/og/ability/nightdocket.png?v=050ffece",
    "definition": "The emergency or shadow docket: applications decided on the papers, often within hours, frequently unsigned and unexplained - relief that shapes the law without the hearing the law usually requires.",
    "confusedWith": [
      {
        "term": "Subpoenado",
        "slug": "subpoenado",
        "tell": "The subpoenado is a hearing staged for cameras; the nightdocket is a ruling staged for nobody.",
        "path": "/abilities/subpoenado/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Blueslip",
        "slug": "blueslip",
        "path": "/abilities/blueslip/",
        "kind": "ability"
      },
      {
        "term": "The stay",
        "slug": "the-stay",
        "path": "/remedies/the-stay/",
        "kind": "remedy"
      },
      {
        "term": "Secret meeting",
        "slug": "secret-meeting",
        "path": "/habitats/secret-meeting/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to authority",
        "slug": "appeal-to-authority",
        "path": "/fallacies/appeal-to-authority/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Special pleading",
        "slug": "special-pleading",
        "path": "/fallacies/special-pleading/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The stay",
        "slug": "the-stay",
        "path": "/remedies/the-stay/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Coattails",
    "slug": "coattails",
    "kind": "buff",
    "kindLabel": "Buff",
    "source": "data/entries/buffs/coattails.json",
    "path": "/buffs/coattails/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/ˈkəʊt.teɪlz/",
    "position": 16,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 2
    },
    "etymology": "English: the hem of the top-of-ticket coat, which every down-ballot candidate rides.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Carries the down-ballot races along on the top of the ticket, and lends a margin to people the voter never met."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "A state legislator whose ads feature somebody else's name, and a victory speech that says \"we\" about a race the speaker did not run."
      },
      {
        "key": "expires",
        "label": "Expires",
        "type": "text",
        "value": "The first midterm, when the coat is not on the ballot and the hem has to stand up on its own."
      }
    ],
    "voice": "A state legislator whose ads feature somebody else's name, and a victory speech that says \"we\" about a race the speaker did not run.",
    "senses": [
      "The down-ballot pull of a strong top-of-ticket candidate: when the presidential margin is large, legislators, sheriffs, and ballot measures ride the same wave, whether or not the wave was about them.",
      "It works because most voters do not finish the ballot. They pick a top and stop, and the stopping point is the gift - which is why a legislature can swing wildly without a single district changing its mind."
    ],
    "notes": [],
    "example": "\"She won by nine, and the **coattails** carried a county clerk who had run on a road-repair budget and never mentioned the president once.\"",
    "cite": {
      "label": "Wikipedia · Coattail effect",
      "url": "https://en.wikipedia.org/wiki/Coattail_effect"
    },
    "summary": "The down-ballot pull of a strong top-of-ticket candidate: when the presidential margin is large, legislators, sheriffs, and ballot measures ride...",
    "og": "/og/buff/coattails.png?v=d29b0636",
    "definition": "The down-ballot pull of a strong top-of-ticket candidate: when the presidential margin is large, legislators, sheriffs, and ballot measures ride the same wave, whether or not the wave was about them.",
    "confusedWith": [
      {
        "term": "Honeymoan",
        "slug": "honeymoan",
        "tell": "The honeymoan is grace granted to the winner; the coattails are the margin the winner lends to everyone standing behind them.",
        "path": "/buffs/honeymoan/",
        "kind": "buff"
      }
    ],
    "related": [
      {
        "term": "Convention bounce",
        "slug": "convention-bounce",
        "path": "/buffs/convention-bounce/",
        "kind": "buff"
      },
      {
        "term": "Lame duck",
        "slug": "lame-duck",
        "path": "/buffs/lame-duck/",
        "kind": "buff"
      },
      {
        "term": "Playtriot",
        "slug": "playtriot",
        "path": "/species/playtriot/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argumentum ad populum",
        "slug": "argumentum-ad-populum",
        "path": "/fallacies/argumentum-ad-populum/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "Convention bounce",
    "slug": "convention-bounce",
    "kind": "buff",
    "kindLabel": "Buff",
    "source": "data/entries/buffs/convention-bounce.json",
    "path": "/buffs/convention-bounce/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/kənˈvɛn.ʃən baʊns/",
    "position": 17,
    "sort": {
      "impact": 3,
      "abuse": 3,
      "blowback": 2
    },
    "etymology": "English: the polling lift after a party convention, named for the week it lives in.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Adds five points for a fortnight, and lets everyone in the building call it momentum."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "A poll released on the last night of the convention, and a surrogate saying \"the map has expanded\" before the ballots are printed."
      },
      {
        "key": "expires",
        "label": "Expires",
        "type": "text",
        "value": "Ten days after the balloons, or the first post-convention poll that disagrees with the first post-convention poll."
      }
    ],
    "voice": "A poll released on the last night of the convention, and a surrogate saying \"the map has expanded\" before the ballots are printed.",
    "senses": [
      "The polling lift a party gets from its own convention: four days of unchallenged messaging, a balloon drop, and a sample that is briefly paying attention.",
      "It works because attention is the mechanism, not persuasion. The bounce measures who was watching, so it decays as the audience returns to its habits - which is why the number is real and the meaning is mostly theatrical. Conventions have also stopped being news; the bounce shrank as the broadcast became an infomercial."
    ],
    "notes": [],
    "example": "\"The **convention bounce** put him up six, the coverage called it a reset, and three weeks later the same pollster found the race exactly where it started.\"",
    "cite": {
      "label": "Wikipedia · Convention bounce",
      "url": "https://en.wikipedia.org/wiki/Convention_bounce"
    },
    "summary": "The polling lift a party gets from its own convention: four days of unchallenged messaging, a balloon drop, and a sample that is briefly paying...",
    "og": "/og/buff/convention-bounce.png?v=d1c49e20",
    "definition": "The polling lift a party gets from its own convention: four days of unchallenged messaging, a balloon drop, and a sample that is briefly paying attention.",
    "confusedWith": [
      {
        "term": "Honeymoan",
        "slug": "honeymoan",
        "tell": "The bounce is measured in polls and the honeymoan is spent in arguments; both expire on a calendar nobody printed.",
        "path": "/buffs/honeymoan/",
        "kind": "buff"
      }
    ],
    "related": [
      {
        "term": "Coattails",
        "slug": "coattails",
        "path": "/buffs/coattails/",
        "kind": "buff"
      },
      {
        "term": "Patriotainment",
        "slug": "patriotainment",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      },
      {
        "term": "Rally",
        "slug": "rally",
        "path": "/habitats/rally/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Hasty generalization",
        "slug": "hasty-generalization",
        "path": "/fallacies/hasty-generalization/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The statistician",
        "slug": "the-statistician",
        "path": "/keystones/the-statistician/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Cloture",
    "slug": "cloture",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/cloture.json",
    "path": "/abilities/cloture/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/ˈkləʊ.tʃə/",
    "position": 18,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "English: from the French clôture, the closing - the motion that ends debate.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Ends a debate by arithmetic, at a price the majority has to pay out of its own calendar."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "Sixty senators, or a majority willing to spend the days it takes to get to sixty."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Count the votes before you need them. Cloture is cheap for a majority that already has the number, and a week it cannot spare for one that does not."
      }
    ],
    "voice": "Ends a debate by arithmetic, at a price the majority has to pay out of its own calendar.",
    "senses": [
      "The motion that closes debate: a supermajority votes to stop talking and the chamber moves to the question - the procedural exit from a filibuster, priced in session days rather than in votes.",
      "It works because the price is time, and time is the one thing a majority cannot borrow. The two-step - cloture on the motion to proceed, then cloture on the bill - means a determined minority is charged twice for the same hour."
    ],
    "notes": [],
    "example": "\"They had the votes for the bill and not the votes for **cloture**, so the week went to the calendar and the bill went to the next session.\"",
    "cite": {
      "label": "Wikipedia · Cloture",
      "url": "https://en.wikipedia.org/wiki/Cloture"
    },
    "summary": "The motion that closes debate: a supermajority votes to stop talking and the chamber moves to the question - the procedural exit from a filibuster...",
    "og": "/og/ability/cloture.png?v=5e2c0ac2",
    "definition": "The motion that closes debate: a supermajority votes to stop talking and the chamber moves to the question - the procedural exit from a filibuster, priced in session days rather than in votes.",
    "confusedWith": [
      {
        "term": "Filibluster",
        "slug": "filibluster",
        "tell": "The filibluster spends the clock to stop a vote; cloture spends the clock to force one. Same clock, opposite buyer.",
        "path": "/abilities/filibluster/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Discharge petition",
        "slug": "discharge-petition",
        "path": "/abilities/discharge-petition/",
        "kind": "ability"
      },
      {
        "term": "Omnibust",
        "slug": "omnibust",
        "path": "/abilities/omnibust/",
        "kind": "ability"
      },
      {
        "term": "Pocketveto",
        "slug": "pocketveto",
        "path": "/abilities/pocketveto/",
        "kind": "ability"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Gallopologist",
        "slug": "gallopologist",
        "path": "/species/gallopologist/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Filibluster",
        "slug": "filibluster",
        "path": "/abilities/filibluster/",
        "kind": "ability"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The public count",
        "slug": "the-public-count",
        "path": "/remedies/the-public-count/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Discharge petition",
    "slug": "discharge-petition",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/discharge-petition.json",
    "path": "/abilities/discharge-petition/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/dɪsˈtʃɑːdʒ pəˈtɪʃ.ən/",
    "position": 19,
    "sort": {
      "impact": 4,
      "abuse": 2,
      "blowback": 3
    },
    "etymology": "English: the motion that discharges a bill from the committee that is holding it.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Pulls a bill out of a committee that will not move it, using a majority that has to sign its name."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "A majority of the House - 218 signatures - and a bill that a chair has decided to bury."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Keep the signatures public and the bill moving. A petition is expensive to sign and cheap to schedule, so the cheapest counter is a hearing."
      }
    ],
    "voice": "Pulls a bill out of a committee that will not move it, using a majority that has to sign its name.",
    "senses": [
      "The House's escape hatch: when a committee refuses to report a bill, a majority of the whole House can sign a petition to bring it to the floor - 218 names, filed with the clerk, open for anyone to read.",
      "It works because the signature is public and the alternative is invisible. A chair can kill a bill in private; a discharge petition makes every member choose in the open, which is why it is used rarely and threatened constantly."
    ],
    "notes": [],
    "example": "\"The bill sat in committee for a year, the **discharge petition** reached 218 on a Tuesday, and the chair scheduled a hearing by Thursday.\"",
    "cite": {
      "label": "Wikipedia · Discharge petition",
      "url": "https://en.wikipedia.org/wiki/Discharge_petition"
    },
    "summary": "The House's escape hatch: when a committee refuses to report a bill, a majority of the whole House can sign a petition to bring it...",
    "og": "/og/ability/discharge-petition.png?v=6bfa1493",
    "definition": "The House's escape hatch: when a committee refuses to report a bill, a majority of the whole House can sign a petition to bring it to the floor - 218 names, filed with the clerk, open for anyone to read.",
    "confusedWith": [
      {
        "term": "Cloture",
        "slug": "cloture",
        "tell": "Cloture ends a debate in the chamber that is having it; a discharge petition takes the bill away from the chamber that is not.",
        "path": "/abilities/cloture/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Filibluster",
        "slug": "filibluster",
        "path": "/abilities/filibluster/",
        "kind": "ability"
      },
      {
        "term": "Subpoenado",
        "slug": "subpoenado",
        "path": "/abilities/subpoenado/",
        "kind": "ability"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Decorumancer",
        "slug": "decorumancer",
        "path": "/species/decorumancer/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Filibluster",
        "slug": "filibluster",
        "path": "/abilities/filibluster/",
        "kind": "ability"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The clerk",
        "slug": "the-clerk",
        "path": "/keystones/the-clerk/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Vague promises",
    "slug": "vague-promises",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/vague-promises.json",
    "path": "/moves/vague-promises/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/veɪɡ ˈprɒm.ɪs.ɪz/",
    "position": 20,
    "sort": {
      "impact": 3,
      "abuse": 5,
      "blowback": 2
    },
    "etymology": "English: the promise with its content removed - a commitment kept only in tone.",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "A question that needs a number, a date, or a name."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "The promise has an adjective where the figure should be: historic, unprecedented, soon."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the number and the date in the same sentence. A commitment that cannot survive being written down was a mood."
      }
    ],
    "voice": "The promise has an adjective where the figure should be: historic, unprecedented, soon.",
    "senses": [
      "The move of committing to nothing in the grammar of commitment: the historic plan, the bold new direction, the day-one priority that is never given a day.",
      "It works because the shape of a promise is enough to be reported as one. The listener hears the certainty, the journalist quotes the adjective, and the only person who needed the figure was the one who will be blamed for asking."
    ],
    "notes": [],
    "example": "\"We will have a bold, historic plan within the first hundred days\" - **vague promises**: a title, a press conference, and no sentence that could be checked.",
    "cite": null,
    "summary": "The move of committing to nothing in the grammar of commitment: the historic plan, the bold new direction, the day-one priority that is never given...",
    "og": "/og/move/vague-promises.png?v=eb0d5439",
    "definition": "The move of committing to nothing in the grammar of commitment: the historic plan, the bold new direction, the day-one priority that is never given a day.",
    "confusedWith": [
      {
        "term": "Vaguebooking",
        "slug": "vaguebooking",
        "tell": "Vaguebooking withholds the subject; vague promises withhold the terms.",
        "path": "/moves/vaguebooking/",
        "kind": "move"
      }
    ],
    "related": [
      {
        "term": "Honeymoan",
        "slug": "honeymoan",
        "path": "/buffs/honeymoan/",
        "kind": "buff"
      },
      {
        "term": "Convention bounce",
        "slug": "convention-bounce",
        "path": "/buffs/convention-bounce/",
        "kind": "buff"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "performs",
        "label": "Performed by",
        "term": "Patriotainer",
        "slug": "patriotainer",
        "path": "/species/patriotainer/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Rubber chicken circuit",
        "slug": "rubber-chicken-circuit",
        "path": "/habitats/rubber-chicken-circuit/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The written reason",
        "slug": "the-written-reason",
        "path": "/remedies/the-written-reason/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Citizens United",
    "slug": "citizens-united",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/citizens-united.json",
    "path": "/abilities/citizens-united/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": "/ˌsɪt.ɪ.zənz juːˈnaɪ.tɪd/",
    "position": 21,
    "sort": {
      "impact": 5,
      "abuse": 4,
      "blowback": 1
    },
    "etymology": "Named for the 2010 decision that made independent political spending a form of speech, and the spender a kind of speaker.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "The capability of money to speak in the first person: the expenditure is protected as speech, so the corporation gains the citizen's voice without taking on the citizen's obligations."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "Any incorporated body with a treasury - a company, a union, a nonprofit, or a shell with a mailbox and a lawyer."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Disclosure before the vote rather than after it. An advertisement that has to name its funders loses the anonymity the doctrine depends on."
      }
    ],
    "voice": "The capability of money to speak in the first person: the expenditure is protected as speech, so the corporation gains the citizen's voice without taking on the citizen's obligations.",
    "senses": [
      "The doctrine that spending is speech: the ad is the argument, the treasury is the lung, and a limit on either is a limit on the speaker.",
      "It works because the first amendment was written for people and the corporation learned to stand where the person stood. What the citizen has is a voice and a vote; what the doctrine grants is the voice, at any volume, without the vote's obligation to answer for it."
    ],
    "notes": [],
    "example": "\"**Citizens United** means we are just exercising our speech\" - said by a body that has never been to a town meeting and cannot be summoned to one.",
    "cite": {
      "label": "Wikipedia · Citizens United v. FEC",
      "url": "https://en.wikipedia.org/wiki/Citizens_United_v._FEC"
    },
    "summary": "The doctrine that spending is speech: the ad is the argument, the treasury is the lung, and a limit on either is a limit on the speaker.",
    "og": "/og/ability/citizens-united.png?v=510e8b2a",
    "definition": "The doctrine that spending is speech: the ad is the argument, the treasury is the lung, and a limit on either is a limit on the speaker.",
    "confusedWith": [
      {
        "term": "Access",
        "slug": "access",
        "tell": "Access buys the meeting; Citizens United buys the megaphone, and the megaphone reaches the people the meeting was about.",
        "path": "/buffs/access/",
        "kind": "buff"
      }
    ],
    "related": [
      {
        "term": "Lobbyism",
        "slug": "lobbyism",
        "path": "/abilities/lobbyism/",
        "kind": "ability"
      },
      {
        "term": "PAC check",
        "slug": "pac-check",
        "path": "/buffs/pac-check/",
        "kind": "buff"
      },
      {
        "term": "The sponsor line",
        "slug": "the-sponsor-line",
        "path": "/remedies/the-sponsor-line/",
        "kind": "remedy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "uses",
        "label": "Used by",
        "term": "Patriotainment",
        "slug": "patriotainment",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The sponsor line",
        "slug": "the-sponsor-line",
        "path": "/remedies/the-sponsor-line/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Slippery slope",
    "slug": "slippery-slope",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/slippery-slope.json",
    "path": "/fallacies/slippery-slope/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 101,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 4
    },
    "etymology": "The image is physical: one step onto the incline, and gravity is left to finish the argument.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Presumption"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A modest change is proposed that the speaker opposes."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The sentence jumps from a small rule to a catastrophe with no institution in between."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what stops the slide at each step. If the answer is nothing, ask why the previous steps never slid."
      }
    ],
    "voice": "The sentence jumps from a small rule to a catastrophe with no institution in between.",
    "senses": [
      "Claiming that a small first step will inevitably lead to an extreme outcome, without showing the mechanism that carries it there.",
      "It works because nobody can audit a chain of consequences they have not seen. Each link sounds plausible alone; the whole chain is narrated rather than argued."
    ],
    "notes": [],
    "example": "*\"First they ban the plastic bag, then they ban the car.\"* Between the two there are four legislatures, a court, and an election, none of which appears in the sentence.",
    "cite": {
      "label": "Wikipedia · Slippery slope",
      "url": "https://en.wikipedia.org/wiki/Slippery_slope"
    },
    "summary": "Informal · Presumption fallacy: Claiming that a small first step will inevitably lead to an extreme outcome, without showing the mechanism that carries it...",
    "og": "/og/fallacy/slippery-slope.png?v=ee3d8c2f",
    "definition": "Claiming that a small first step will inevitably lead to an extreme outcome, without showing the mechanism that carries it there.",
    "confusedWith": [
      {
        "term": "False dilemma",
        "slug": "false-dilemma",
        "tell": "The slope hides a chain of steps; the dilemma hides the options that are not steps.",
        "path": "/fallacies/false-dilemma/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Post hoc ergo propter hoc",
        "slug": "post-hoc-ergo-propter-hoc",
        "path": "/fallacies/post-hoc-ergo-propter-hoc/",
        "kind": "fallacy"
      },
      {
        "term": "Nirvana fallacy",
        "slug": "nirvana-fallacy",
        "path": "/fallacies/nirvana-fallacy/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Sabotriot",
        "slug": "sabotriot",
        "path": "/species/sabotriot/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Dramagogue",
        "slug": "dramagogue",
        "path": "/species/dramagogue/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Rally",
        "slug": "rally",
        "path": "/habitats/rally/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "No true Scotsman",
    "slug": "no-true-scotsman",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/no-true-scotsman.json",
    "path": "/fallacies/no-true-scotsman/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 102,
    "sort": {
      "impact": 3,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "From Antony Flew's example: no Scotsman puts sugar on his porridge - and any Scot who does is reclassified.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Faulty generalization"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A counterexample has just been produced against a generalisation about a group."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The group acquires a new membership test, applied only to the case at hand."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Fix the definition before the counterexamples arrive, and ask which rule excluded this one and why that rule was not mentioned earlier."
      }
    ],
    "voice": "The group acquires a new membership test, applied only to the case at hand.",
    "senses": [
      "Protecting a generalisation from counterexamples by redefining the category until the counterexamples fall outside it.",
      "It works because definitions are genuinely negotiable. The sentence sounds like a clarification, and a clarification is much harder to argue with than a false claim."
    ],
    "notes": [],
    "example": "*\"No real conservative would vote for that.\"* The vote happened; the sentence has quietly moved the boundary so it cannot count against the brand.",
    "cite": {
      "label": "Wikipedia · No true Scotsman",
      "url": "https://en.wikipedia.org/wiki/No_true_Scotsman"
    },
    "summary": "Informal · Faulty generalization fallacy: Protecting a generalisation from counterexamples by redefining the category until the counterexamples fall...",
    "og": "/og/fallacy/no-true-scotsman.png?v=02630fb1",
    "definition": "Protecting a generalisation from counterexamples by redefining the category until the counterexamples fall outside it.",
    "confusedWith": [
      {
        "term": "Straw man",
        "slug": "straw-man",
        "tell": "The straw man weakens the opponent's claim; the Scotsman strengthens the speaker's, by shrinking the group until the counterexample is expelled.",
        "path": "/fallacies/straw-man/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Moving the goalposts",
        "slug": "moving-the-goalposts",
        "path": "/fallacies/moving-the-goalposts/",
        "kind": "fallacy"
      },
      {
        "term": "Nut-picking",
        "slug": "nut-picking",
        "path": "/fallacies/nut-picking/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "LARPtarian",
        "slug": "larptarian",
        "path": "/species/larptarian/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Hypocontortionist",
        "slug": "hypocontortionist",
        "path": "/species/hypocontortionist/",
        "kind": "species"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      }
    ]
  },
  {
    "term": "Appeal to tradition",
    "slug": "appeal-to-tradition",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/appeal-to-tradition.json",
    "path": "/fallacies/appeal-to-tradition/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 103,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Latin: argumentum ad antiquitatem - the old is treated as the proven.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A practice is being questioned and its defenders have no account of why it works."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The argument's only support is that the practice has always been there."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what the practice does now. Duration is a reason to be careful, not a reason to stop asking."
      }
    ],
    "voice": "The argument's only support is that the practice has always been there.",
    "senses": [
      "Treating a practice as correct because it is old, without showing that age is evidence of anything.",
      "It works because inherited arrangements carry the weight of everyone who lived with them. Age is genuine information about endurance; it is not information about fairness or function."
    ],
    "notes": [],
    "example": "*\"We have always opened with a prayer.\"* The question was whether the chamber should, and always is not an answer to should.",
    "cite": {
      "label": "Wikipedia · Appeal to tradition",
      "url": "https://en.wikipedia.org/wiki/Appeal_to_tradition"
    },
    "summary": "Informal · Red herring fallacy: Treating a practice as correct because it is old, without showing that age is evidence of anything.",
    "og": "/og/fallacy/appeal-to-tradition.png?v=033630a8",
    "definition": "Treating a practice as correct because it is old, without showing that age is evidence of anything.",
    "confusedWith": [
      {
        "term": "Appeal to nature",
        "slug": "appeal-to-nature",
        "tell": "Tradition says it is old, nature says it is natural; both replace a reason with a pedigree.",
        "path": "/fallacies/appeal-to-nature/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Appeal to authority",
        "slug": "appeal-to-authority",
        "path": "/fallacies/appeal-to-authority/",
        "kind": "fallacy"
      },
      {
        "term": "Sunk cost fallacy",
        "slug": "sunk-cost-fallacy",
        "path": "/fallacies/sunk-cost-fallacy/",
        "kind": "fallacy"
      },
      {
        "term": "Appeal to novelty",
        "slug": "appeal-to-novelty",
        "path": "/fallacies/appeal-to-novelty/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Playtriot",
        "slug": "playtriot",
        "path": "/species/playtriot/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "LARPtarian",
        "slug": "larptarian",
        "path": "/species/larptarian/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Blueslip",
        "slug": "blueslip",
        "path": "/abilities/blueslip/",
        "kind": "ability"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Group chat",
        "slug": "group-chat",
        "path": "/habitats/group-chat/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Precedentarian",
        "slug": "precedentarian",
        "path": "/species/precedentarian/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Grandfather clause",
        "slug": "grandfather-clause",
        "path": "/abilities/grandfather-clause/",
        "kind": "ability"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      },
      {
        "id": "normalization",
        "roman": "V",
        "title": "Normalization, Numbness & the Noise Floor"
      }
    ]
  },
  {
    "term": "Appeal to nature",
    "slug": "appeal-to-nature",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/appeal-to-nature.json",
    "path": "/fallacies/appeal-to-nature/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 104,
    "sort": {
      "impact": 3,
      "abuse": 3,
      "blowback": 2
    },
    "etymology": "Latin: argumentum ad naturam - the natural is treated as the good, as though the word carried a verdict.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A product, practice, or hierarchy needs a justification."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The justification is a claim about what is natural, with no account of why natural is good."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask which part of nature is the model. Nature also contains arsenic, parasites, and every hierarchy that ever existed."
      }
    ],
    "voice": "The justification is a claim about what is natural, with no account of why natural is good.",
    "senses": [
      "Concluding that something is right or healthy because it is natural, or wrong because it is artificial.",
      "It works because \"natural\" smuggles in a standard it never defends. Nature is a description; the sentence spends it as an endorsement."
    ],
    "notes": [],
    "example": "*\"It is natural for people to sort themselves by tribe.\"* It is also natural to die of an infected cut, and we stopped doing that on purpose.",
    "cite": {
      "label": "Wikipedia · Appeal to nature",
      "url": "https://en.wikipedia.org/wiki/Appeal_to_nature"
    },
    "summary": "Informal · Red herring fallacy: Concluding that something is right or healthy because it is natural, or wrong because it is artificial.",
    "og": "/og/fallacy/appeal-to-nature.png?v=0f6f3084",
    "definition": "Concluding that something is right or healthy because it is natural, or wrong because it is artificial.",
    "confusedWith": [
      {
        "term": "Appeal to tradition",
        "slug": "appeal-to-tradition",
        "tell": "Tradition cites age, nature cites origin; both answer a question about value with a question about ancestry.",
        "path": "/fallacies/appeal-to-tradition/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Hasty generalization",
        "slug": "hasty-generalization",
        "path": "/fallacies/hasty-generalization/",
        "kind": "fallacy"
      },
      {
        "term": "Argumentum ad populum",
        "slug": "argumentum-ad-populum",
        "path": "/fallacies/argumentum-ad-populum/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Freeclaimant",
        "slug": "freeclaimant",
        "path": "/species/freeclaimant/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Mythstorian",
        "slug": "mythstorian",
        "path": "/species/mythstorian/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Rally",
        "slug": "rally",
        "path": "/habitats/rally/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      }
    ]
  },
  {
    "term": "Proof by assertion",
    "slug": "proof-by-assertion",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/proof-by-assertion.json",
    "path": "/fallacies/proof-by-assertion/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 105,
    "sort": {
      "impact": 3,
      "abuse": 5,
      "blowback": 3
    },
    "etymology": "From mathematics, where a proof is a demonstration - and this is the counterfeit: the conclusion, repeated.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Presumption"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "The claim cannot be supported and must not be conceded."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The same sentence returns, louder, with no new reason attached."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the reason once, then note that none has arrived. Repetition is not a premise, and saying so out loud is usually enough."
      }
    ],
    "voice": "The same sentence returns, louder, with no new reason attached.",
    "senses": [
      "Repeating a claim with confidence as though repetition were support, and treating objection as noise.",
      "It works because certainty is contagious. An audience without the means to check infers from composure that there is something to check against."
    ],
    "notes": [],
    "example": "*\"It is the worst deal in history. The worst deal. Everybody knows it is the worst deal.\"* Four sentences, one assertion, zero evidence.",
    "cite": {
      "label": "Wikipedia · Proof by assertion",
      "url": "https://en.wikipedia.org/wiki/Proof_by_assertion"
    },
    "summary": "Informal · Presumption fallacy: Repeating a claim with confidence as though repetition were support, and treating objection as noise.",
    "og": "/og/fallacy/proof-by-assertion.png?v=fca96777",
    "definition": "Repeating a claim with confidence as though repetition were support, and treating objection as noise.",
    "confusedWith": [
      {
        "term": "Circular reasoning",
        "slug": "circular-reasoning",
        "tell": "The assertion adds no support and repeats itself; the circle adds a step and returns to the start.",
        "path": "/fallacies/circular-reasoning/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Appeal to authority",
        "slug": "appeal-to-authority",
        "path": "/fallacies/appeal-to-authority/",
        "kind": "fallacy"
      },
      {
        "term": "I'm entitled to my opinion",
        "slug": "im-entitled-to-my-opinion",
        "path": "/fallacies/im-entitled-to-my-opinion/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Patriotainment",
        "slug": "patriotainment",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Patriotainer",
        "slug": "patriotainer",
        "path": "/species/patriotainer/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Ricochetoric",
        "slug": "ricochetoric",
        "path": "/species/ricochetoric/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Slopagandist",
        "slug": "slopagandist",
        "path": "/species/slopagandist/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Bluecheck",
        "slug": "bluecheck",
        "path": "/buffs/bluecheck/",
        "kind": "buff"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Pseudo-event",
        "slug": "pseudo-event",
        "path": "/habitats/pseudo-event/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Sunk cost fallacy",
    "slug": "sunk-cost-fallacy",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/sunk-cost-fallacy.json",
    "path": "/fallacies/sunk-cost-fallacy/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 106,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 4
    },
    "etymology": "From accounting: money already spent is gone, and no decision can bring it back.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Statistical"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A strategy has failed and its defenders are counting what it cost to start."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The case for continuing is entirely about the past, and the future is not mentioned."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what you would do if the sunk cost did not exist. That answer is the decision; the ledger is history."
      }
    ],
    "voice": "The case for continuing is entirely about the past, and the future is not mentioned.",
    "senses": [
      "Continuing a failing course of action because of what has already been invested in it.",
      "It works because abandoning a cost feels like admitting the cost was wasted. The loss is already real; the sentence only makes it feel avoidable."
    ],
    "notes": [],
    "example": "*\"We cannot withdraw now, after everything we have spent.\"* The spending is the reason the account is empty, not the reason to keep filling it.",
    "cite": {
      "label": "Wikipedia · Sunk cost",
      "url": "https://en.wikipedia.org/wiki/Sunk_cost"
    },
    "summary": "Informal · Statistical fallacy: Continuing a failing course of action because of what has already been invested in it.",
    "og": "/og/fallacy/sunk-cost-fallacy.png?v=5cbafbe3",
    "definition": "Continuing a failing course of action because of what has already been invested in it.",
    "confusedWith": [
      {
        "term": "Appeal to tradition",
        "slug": "appeal-to-tradition",
        "tell": "Tradition binds the future to the distant past; sunk cost binds it to expenses still inside the fiscal year.",
        "path": "/fallacies/appeal-to-tradition/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Post hoc ergo propter hoc",
        "slug": "post-hoc-ergo-propter-hoc",
        "path": "/fallacies/post-hoc-ergo-propter-hoc/",
        "kind": "fallacy"
      },
      {
        "term": "Shifting baseline",
        "slug": "shifting-baseline",
        "path": "/fallacies/shifting-baseline/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Playtriot",
        "slug": "playtriot",
        "path": "/species/playtriot/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Sabotriot",
        "slug": "sabotriot",
        "path": "/species/sabotriot/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "School board meeting",
        "slug": "school-board-meeting",
        "path": "/habitats/school-board-meeting/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      }
    ]
  },
  {
    "term": "I'm entitled to my opinion",
    "slug": "im-entitled-to-my-opinion",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/im-entitled-to-my-opinion.json",
    "path": "/fallacies/im-entitled-to-my-opinion/",
    "chapter": "performative-identity",
    "chapterRoman": "I",
    "chapterTitle": "Performative Identity & Weaponized Liberty",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 107,
    "sort": {
      "impact": 2,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "A legal phrase spent as an epistemic one: the right to hold a view is offered as a reason it cannot be challenged.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A factual claim has been challenged with evidence."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The reply asserts a right rather than an argument, and the evidence is left standing."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Grant the right and return to the claim: opinions are free, and claims are still true or false."
      }
    ],
    "voice": "The reply asserts a right rather than an argument, and the evidence is left standing.",
    "senses": [
      "Ending a dispute about facts by asserting the right to hold an opinion, as though the right settled the question.",
      "It works because the entitlement is real. Everyone is entitled to their opinion, and nobody is entitled to their own facts - the sentence fuses the two so the second disappears into the first."
    ],
    "notes": [],
    "example": "*\"I am entitled to my opinion.\"* You are. The water is still poisoned, and the entitlement has not tested it.",
    "cite": {
      "label": "Wikipedia · I'm entitled to my opinion",
      "url": "https://en.wikipedia.org/wiki/I%27m_entitled_to_my_opinion"
    },
    "summary": "Informal · Red herring fallacy: Ending a dispute about facts by asserting the right to hold an opinion, as though the right settled the question.",
    "og": "/og/fallacy/im-entitled-to-my-opinion.png?v=2ecd0a7f",
    "definition": "Ending a dispute about facts by asserting the right to hold an opinion, as though the right settled the question.",
    "confusedWith": [
      {
        "term": "Proof by assertion",
        "slug": "proof-by-assertion",
        "tell": "The assertion defends the claim; the entitlement defends the person holding it.",
        "path": "/fallacies/proof-by-assertion/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Equivocation",
        "slug": "equivocation",
        "path": "/fallacies/equivocation/",
        "kind": "fallacy"
      },
      {
        "term": "Thought-terminating cliché",
        "slug": "thought-terminating-cliche",
        "path": "/fallacies/thought-terminating-cliche/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Critizen",
        "slug": "critizen",
        "path": "/species/critizen/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Decorumancer",
        "slug": "decorumancer",
        "path": "/species/decorumancer/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      }
    ]
  },
  {
    "term": "Sophistroll",
    "slug": "sophistroll",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/sophistroll.json",
    "path": "/species/sophistroll/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": "/ˈsɒf.ɪ.stroʊl/",
    "position": 1,
    "sort": {
      "impact": 4,
      "abuse": 5,
      "blowback": 2
    },
    "etymology": "Blend of \"sophist\" + \"troll\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A thread where winning is cheaper than being right."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"I'm just asking questions.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Moves the goalpost, never the argument",
          "One straw man, three fallacies",
          "Treats volume as evidence"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what would settle it, then settle it. The troll needs the argument to continue; the answer is to end it."
      }
    ],
    "voice": "\"I'm just asking questions.\"",
    "senses": [
      "The pattern of arguing to exhaust rather than to settle: a fallacy deployed, a subject changed, a request for evidence answered with another request.",
      "It works because a bad argument costs nothing to make and something to answer, so the exchange is won by whoever is willing to spend less."
    ],
    "notes": [],
    "example": "\"Answer the claim and the reply is a straw man; ask for the evidence and the reply is another question: the **sophistroll** argues to exhaust the exchange rather than settle it.\"",
    "cite": null,
    "summary": "The pattern of arguing to exhaust rather than to settle: a fallacy deployed, a subject changed, a request for evidence answered with another request.",
    "og": "/og/species/sophistroll.png?v=97694d18",
    "definition": "The pattern of arguing to exhaust rather than to settle: a fallacy deployed, a subject changed, a request for evidence answered with another request.",
    "confusedWith": [
      {
        "term": "Illogician",
        "slug": "illogician",
        "tell": "The sophistroll knows the fallacy is a fallacy; the illogician believes it.",
        "path": "/species/illogician/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "JAQing Off",
        "slug": "jaqing-off",
        "path": "/moves/jaqing-off/",
        "kind": "move"
      },
      {
        "term": "Equivangelist",
        "slug": "equivangelist",
        "path": "/species/equivangelist/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Straw man",
        "slug": "straw-man",
        "path": "/fallacies/straw-man/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Motte-and-bailey fallacy",
        "slug": "motte-and-bailey-fallacy",
        "path": "/fallacies/motte-and-bailey-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Ad hominem",
        "slug": "ad-hominem",
        "path": "/fallacies/ad-hominem/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Tu quoque",
        "slug": "tu-quoque",
        "path": "/fallacies/tu-quoque/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Whataboutism",
        "slug": "whataboutism",
        "path": "/fallacies/whataboutism/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Poisoning the well",
        "slug": "poisoning-the-well",
        "path": "/fallacies/poisoning-the-well/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Sealioning",
        "slug": "sealioning",
        "path": "/fallacies/sealioning/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "The fallacy fallacy",
        "slug": "the-fallacy-fallacy",
        "path": "/fallacies/the-fallacy-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Creeping normality",
        "slug": "creeping-normality",
        "path": "/fallacies/creeping-normality/",
        "kind": "fallacy"
      },
      {
        "rel": "performs",
        "label": "Performs",
        "term": "Good cop, bad cop",
        "slug": "good-cop-bad-cop",
        "path": "/moves/good-cop-bad-cop/",
        "kind": "move"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The moderator",
        "slug": "the-moderator",
        "path": "/keystones/the-moderator/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Illogician",
    "slug": "illogician",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/illogician.json",
    "path": "/species/illogician/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": "/ˌɪl.əˈdʒɪʃ.ən/",
    "position": 2,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Blend of \"illogical\" + \"logician\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A claim that sounds settled, delivered to a room that will not check it."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Do your own research.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Confuses confidence with proof",
          "Anecdote over data, always",
          "Debates the definition, not the claim"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the best single source and read it together. Research is a task, and a task handed to the audience is not an argument."
      }
    ],
    "voice": "\"Do your own research.\"",
    "senses": [
      "The pattern of reasoning that sounds like method: the vocabulary of logic, the cadence of proof, and a premise that does not survive a second question.",
      "It works because form is easier to imitate than substance, and an audience that recognises the shape of an argument will often accept it without checking the joints."
    ],
    "notes": [],
    "example": "\"Twenty minutes of 'facts and logic', and four fallacies a paragraph: the **illogician** has the vocabulary of method and none of the method.\"",
    "cite": null,
    "summary": "The pattern of reasoning that sounds like method: the vocabulary of logic, the cadence of proof, and a premise that does not survive a second...",
    "og": "/og/species/illogician.png?v=500d2d19",
    "definition": "The pattern of reasoning that sounds like method: the vocabulary of logic, the cadence of proof, and a premise that does not survive a second question.",
    "confusedWith": [
      {
        "term": "Trust-Me-Brofessor",
        "slug": "trust-me-brofessor",
        "tell": "Both skip the evidence; the illogician has a method, the brofessor has a mood.",
        "path": "/species/trust-me-brofessor/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Sophistroll",
        "slug": "sophistroll",
        "path": "/species/sophistroll/",
        "kind": "species"
      },
      {
        "term": "Bleatkeeper",
        "slug": "bleatkeeper",
        "path": "/species/bleatkeeper/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Circular reasoning",
        "slug": "circular-reasoning",
        "path": "/fallacies/circular-reasoning/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "False dilemma",
        "slug": "false-dilemma",
        "path": "/fallacies/false-dilemma/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to ridicule",
        "slug": "appeal-to-ridicule",
        "path": "/fallacies/appeal-to-ridicule/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to the stone",
        "slug": "appeal-to-the-stone",
        "path": "/fallacies/appeal-to-the-stone/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "The fallacy fallacy",
        "slug": "the-fallacy-fallacy",
        "path": "/fallacies/the-fallacy-fallacy/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The librarian",
        "slug": "the-librarian",
        "path": "/keystones/the-librarian/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "JAQing Off",
    "slug": "jaqing-off",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/jaqing-off.json",
    "path": "/moves/jaqing-off/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "verb phrase / gerund",
    "ipa": "/ˈdʒæk.ɪŋ ɒf/",
    "position": 3,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Blend of \"JAQ\" [\"Just Asking Questions\"] + vulgar slang \"jacking off\"",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "A claim the speaker cannot defend has just been said plainly, and the room has noticed."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "Questions shaped like accusations - \"just asking\" - and never the claim itself. Ask for evidence and it retreats behind the question."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Answer once, in writing, then ask what evidence would change their mind. The move dies when the question stops being cheaper than the answer."
      }
    ],
    "voice": "Questions shaped like accusations - \"just asking\" - and never the claim itself. Ask for evidence and it retreats behind the question.",
    "senses": [
      "The move of asking a question shaped like a smear: the loaded premise, the invented number, the \"people are saying\" - phrased as inquiry so the asker never has to own the claim.",
      "It works because a question costs nothing to ask and something to refuse, and it is the refusal that gets quoted - so the smear travels inside the question and the burden lands on whoever has to deny it."
    ],
    "notes": [],
    "example": "\"Instead of presenting a shred of evidence, the podcast host spent two hours **JAQing off** about rigged weather machines before hiding behind 'I'm not saying it's true, I'm just asking questions!'\"",
    "cite": {
      "label": "Wikipedia · Sealioning",
      "url": "https://en.wikipedia.org/wiki/Sealioning"
    },
    "summary": "The move of asking a question shaped like a smear: the loaded premise, the invented number, the \"people are saying\" - phrased as inquiry...",
    "og": "/og/move/jaqing-off.png?v=b6b46a8b",
    "definition": "The move of asking a question shaped like a smear: the loaded premise, the invented number, the \"people are saying\" - phrased as inquiry so the asker never has to own the claim.",
    "confusedWith": [
      {
        "term": "Sophistroll",
        "slug": "sophistroll",
        "tell": "The sophistroll argues badly; the JAQer never argues at all, only asks.",
        "path": "/species/sophistroll/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Trust-Me-Brofessor",
        "slug": "trust-me-brofessor",
        "path": "/species/trust-me-brofessor/",
        "kind": "species"
      },
      {
        "term": "Dramagogue",
        "slug": "dramagogue",
        "path": "/species/dramagogue/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Loaded question",
        "slug": "loaded-question",
        "path": "/fallacies/loaded-question/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argument from ignorance",
        "slug": "argument-from-ignorance",
        "path": "/fallacies/argument-from-ignorance/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Sealioning",
        "slug": "sealioning",
        "path": "/fallacies/sealioning/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "performs",
        "label": "Performed by",
        "term": "Patriotainer",
        "slug": "patriotainer",
        "path": "/species/patriotainer/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Briefing room",
        "slug": "briefing-room",
        "path": "/habitats/briefing-room/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Cross-examination",
        "slug": "cross-examination",
        "path": "/remedies/cross-examination/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Trust-Me-Brofessor",
    "slug": "trust-me-brofessor",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/trust-me-brofessor.json",
    "path": "/species/trust-me-brofessor/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": "/ˌtrʌst.miː.broʊˈfɛs.ər/",
    "position": 4,
    "sort": {
      "impact": 3,
      "abuse": 5,
      "blowback": 4
    },
    "etymology": "Blend of \"trust me, bro\" + \"professor\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A claim that needs an authority it cannot name."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Trust me, bro.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Credentials never named",
          "One graph, no axis",
          "Cites a guy who cites him"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the name, the field, and the paper. Authority is checkable, and the check takes a minute."
      }
    ],
    "voice": "\"Trust me, bro.\"",
    "senses": [
      "The pattern of authority without a name: the claim that needs an expert, delivered in the voice of one, with no expert produced.",
      "It works because credentials are checkable only if somebody asks, and asking is precisely the move the performance is built to make expensive."
    ],
    "notes": [],
    "example": "\"He spent three paragraphs lecturing virologists on how vaccines work, but the second someone asked for a single peer-reviewed study, the **trust-me-brofessor** told everyone to 'look it up themselves.'\"",
    "cite": null,
    "summary": "The pattern of authority without a name: the claim that needs an expert, delivered in the voice of one, with no expert produced.",
    "og": "/og/species/trust-me-brofessor.png?v=f0d33504",
    "definition": "The pattern of authority without a name: the claim that needs an expert, delivered in the voice of one, with no expert produced.",
    "confusedWith": [
      {
        "term": "Biasographer",
        "slug": "biasographer",
        "tell": "The brofessor names no authority; the biasographer names every authority and discredits each.",
        "path": "/species/biasographer/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Bleatkeeper",
        "slug": "bleatkeeper",
        "path": "/species/bleatkeeper/",
        "kind": "species"
      },
      {
        "term": "The translator",
        "slug": "the-translator",
        "path": "/keystones/the-translator/",
        "kind": "keystone"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to authority",
        "slug": "appeal-to-authority",
        "path": "/fallacies/appeal-to-authority/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argument from ignorance",
        "slug": "argument-from-ignorance",
        "path": "/fallacies/argument-from-ignorance/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Shifting the burden of proof",
        "slug": "shifting-the-burden-of-proof",
        "path": "/fallacies/shifting-the-burden-of-proof/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Good ol' boys club",
        "slug": "good-ol-boys-club",
        "path": "/habitats/good-ol-boys-club/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The translator",
        "slug": "the-translator",
        "path": "/keystones/the-translator/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Biasographer",
    "slug": "biasographer",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/biasographer.json",
    "path": "/species/biasographer/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": "/ˌbaɪ.əˈsɒɡ.rə.fər/",
    "position": 5,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 4
    },
    "etymology": "Blend of \"bias\" + \"biographer\" / \"bibliographer\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A finding that is inconvenient, and a speaker who would rather discuss the person who found it."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Consider the source.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Answers proof with a résumé",
          "Curates a bibliography, reads none",
          "Every source is compromised"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what the claim gets wrong. The source's history can be real and the claim can still be right, and only one of those is on the table."
      }
    ],
    "voice": "\"Consider the source.\"",
    "senses": [
      "The pattern of answering a finding with a bibliography: the source's history produced instead of the claim's evidence.",
      "It works because a source can be flawed and the claim still true, so the move wins whenever nobody separates the two - which is the whole of its business."
    ],
    "notes": [],
    "example": "\"Ask for the peer-reviewed study and get the source's funding history, a cropped chart and an op-ed: the **biasographer** answers a finding with the source's history and hopes the finding goes unread.\"",
    "cite": null,
    "summary": "The pattern of answering a finding with a bibliography: the source's history produced instead of the claim's evidence.",
    "og": "/og/species/biasographer.png?v=13b22008",
    "definition": "The pattern of answering a finding with a bibliography: the source's history produced instead of the claim's evidence.",
    "confusedWith": [
      {
        "term": "Trust-Me-Brofessor",
        "slug": "trust-me-brofessor",
        "tell": "The brofessor has no sources; the biasographer has a bibliography he has not read.",
        "path": "/species/trust-me-brofessor/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Bleatkeeper",
        "slug": "bleatkeeper",
        "path": "/species/bleatkeeper/",
        "kind": "species"
      },
      {
        "term": "Mythstorian",
        "slug": "mythstorian",
        "path": "/species/mythstorian/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Cherry picking",
        "slug": "cherry-picking",
        "path": "/fallacies/cherry-picking/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Texas sharpshooter fallacy",
        "slug": "texas-sharpshooter-fallacy",
        "path": "/fallacies/texas-sharpshooter-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Nut-picking",
        "slug": "nut-picking",
        "path": "/fallacies/nut-picking/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "False attribution",
        "slug": "false-attribution",
        "path": "/fallacies/false-attribution/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Association fallacy",
        "slug": "association-fallacy",
        "path": "/fallacies/association-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Bulverism",
        "slug": "bulverism",
        "path": "/fallacies/bulverism/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The steelman",
        "slug": "the-steelman",
        "path": "/remedies/the-steelman/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Bleatkeeper",
    "slug": "bleatkeeper",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/bleatkeeper.json",
    "path": "/species/bleatkeeper/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": "/ˈbliːtˌkiː.pər/",
    "position": 6,
    "sort": {
      "impact": 4,
      "abuse": 5,
      "blowback": 4
    },
    "etymology": "Blend of \"bleat\" + \"gatekeeper\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A correction that has just been published, in front of people who repeated the error."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Fake news.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Repeats the phrase, not the claim",
          "Never opens the link",
          "Corrects the correction"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Read the correction aloud, then ask what else they repeated. The phrase is not a reply to a story, and it does not survive being asked about one."
      }
    ],
    "voice": "\"Fake news.\"",
    "senses": [
      "The pattern of answering a document with a phrase: the correction repeated as though it were the error, the evidence met with a slogan about evidence.",
      "It works because a phrase is faster than a document and travels without its context, so repeating it costs nothing and answering it costs a reading."
    ],
    "notes": [],
    "example": "\"Primary court records on one side, 'fake news' on the other, and then the instruction to 'wake up and learn how the world actually works': the **bleatkeeper** answers a document with a phrase, and repeats the phrase as though it were the document.\"",
    "cite": null,
    "summary": "The pattern of answering a document with a phrase: the correction repeated as though it were the error, the evidence met with a slogan about evidence.",
    "og": "/og/species/bleatkeeper.png?v=b4a3522f",
    "definition": "The pattern of answering a document with a phrase: the correction repeated as though it were the error, the evidence met with a slogan about evidence.",
    "confusedWith": [
      {
        "term": "Algodemic",
        "slug": "algodemic",
        "tell": "The bleatkeeper rejects the report; the algodemic rejects the method behind it, at greater length.",
        "path": "/species/algodemic/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Biasographer",
        "slug": "biasographer",
        "path": "/species/biasographer/",
        "kind": "species"
      },
      {
        "term": "Trust-Me-Brofessor",
        "slug": "trust-me-brofessor",
        "path": "/species/trust-me-brofessor/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to authority",
        "slug": "appeal-to-authority",
        "path": "/fallacies/appeal-to-authority/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argumentum ad populum",
        "slug": "argumentum-ad-populum",
        "path": "/fallacies/argumentum-ad-populum/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Circular reasoning",
        "slug": "circular-reasoning",
        "path": "/fallacies/circular-reasoning/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Moving the goalposts",
        "slug": "moving-the-goalposts",
        "path": "/fallacies/moving-the-goalposts/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Briefing room",
        "slug": "briefing-room",
        "path": "/habitats/briefing-room/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Records request",
        "slug": "records-request",
        "path": "/remedies/records-request/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Equivangelist",
    "slug": "equivangelist",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/equivangelist.json",
    "path": "/species/equivangelist/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": "/ɪˈkwɪv.æn.dʒə.lɪst/",
    "position": 7,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "Blend of \"equivocate\" + \"evangelist\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A panel booked to be balanced, and a fact that arrived unbalanced."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Both sides do it.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Weighs a fact against a feeling",
          "Finds the middle of a mob",
          "Treats balance as truth"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask which side the evidence is on. Symmetry is a claim about the evidence, not a courtesy owed to the guests."
      }
    ],
    "voice": "\"Both sides do it.\"",
    "senses": [
      "The pattern of seating a fact and a fabrication at the same table, and calling the arrangement fairness.",
      "It works because balance is easy to see and asymmetry is not, so the format can be defended as neutral while it settles the question by refusing to settle it."
    ],
    "notes": [],
    "example": "\"Asked about a collapsed bridge and a rumor about one, the **equivangelist** spent the segment noting that both claims 'raise real questions' before cutting to commercial.\"",
    "cite": null,
    "summary": "The pattern of seating a fact and a fabrication at the same table, and calling the arrangement fairness.",
    "og": "/og/species/equivangelist.png?v=ee492206",
    "definition": "The pattern of seating a fact and a fabrication at the same table, and calling the arrangement fairness.",
    "confusedWith": [
      {
        "term": "Capitulectual",
        "slug": "capitulectual",
        "tell": "The equivangelist weighs both sides; the capitulectual gives one away before weighing.",
        "path": "/species/capitulectual/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Sophistroll",
        "slug": "sophistroll",
        "path": "/species/sophistroll/",
        "kind": "species"
      },
      {
        "term": "Bleatkeeper",
        "slug": "bleatkeeper",
        "path": "/species/bleatkeeper/",
        "kind": "species"
      },
      {
        "term": "Decorumancer",
        "slug": "decorumancer",
        "path": "/species/decorumancer/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Equivocation",
        "slug": "equivocation",
        "path": "/fallacies/equivocation/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Straw man",
        "slug": "straw-man",
        "path": "/fallacies/straw-man/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The steelman",
        "slug": "the-steelman",
        "path": "/remedies/the-steelman/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Gallopologist",
    "slug": "gallopologist",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/gallopologist.json",
    "path": "/species/gallopologist/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": "/ɡəˈlɒp.ɒl.ə.dʒɪst/",
    "position": 8,
    "sort": {
      "impact": 3,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "Blend of \"gish gallop\" + \"-ologist\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A hearing or a podcast where the clock, and not the argument, decides when it ends."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"And another thing -\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Twelve claims, no sources",
          "Wins by exhausting the clock",
          "Changes the subject before the answer"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Answer one claim, and name which one. A gallop is a race against the clock; the counter is to stop running it."
      }
    ],
    "voice": "\"And another thing -\"",
    "senses": [
      "The pattern of burying an argument in claims: forty assertions, each cheap to make and expensive to answer, timed to the clock.",
      "It works because the format ends whether or not the argument does, so whoever controls the volume controls what the room remembers - and the room remembers the noise."
    ],
    "notes": [],
    "example": "\"In ninety seconds he cited eleven studies, four of which existed; the **gallopologist** called the moderator's time limit 'proof' that he'd won.\"",
    "cite": null,
    "summary": "The pattern of burying an argument in claims: forty assertions, each cheap to make and expensive to answer, timed to the clock.",
    "og": "/og/species/gallopologist.png?v=2930a575",
    "definition": "The pattern of burying an argument in claims: forty assertions, each cheap to make and expensive to answer, timed to the clock.",
    "confusedWith": [
      {
        "term": "Sophistroll",
        "slug": "sophistroll",
        "tell": "The sophistroll derails with fallacies; the gallopologist derails with claims, too many and too fast.",
        "path": "/species/sophistroll/",
        "kind": "species"
      },
      {
        "term": "Ricochetoric",
        "slug": "ricochetoric",
        "tell": "The gallopologist wants the clock to run out; the ricochetoric wants the subject never to settle. Both win by exhaustion, one of the format, the other of the question.",
        "path": "/species/ricochetoric/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "The juror",
        "slug": "the-juror",
        "path": "/keystones/the-juror/",
        "kind": "keystone"
      },
      {
        "term": "Trust-Me-Brofessor",
        "slug": "trust-me-brofessor",
        "path": "/species/trust-me-brofessor/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Hasty generalization",
        "slug": "hasty-generalization",
        "path": "/fallacies/hasty-generalization/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Anecdotal evidence",
        "slug": "anecdotal-evidence",
        "path": "/fallacies/anecdotal-evidence/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Nut-picking",
        "slug": "nut-picking",
        "path": "/fallacies/nut-picking/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Cloture",
        "slug": "cloture",
        "path": "/abilities/cloture/",
        "kind": "ability"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The juror",
        "slug": "the-juror",
        "path": "/keystones/the-juror/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Decorumancer",
    "slug": "decorumancer",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/decorumancer.json",
    "path": "/species/decorumancer/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": "/ˈdɛk.ər.əm.ˌæn.sər/",
    "position": 9,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Blend of \"decorum\" + \"necromancer\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A meeting where someone has just raised their voice about something that was done to them."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Let's keep this civil.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Polite tone, hostile substance",
          "Cites procedure, never the record",
          "Calls anger unprofessional"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Answer the substance first, then the tone. Civility is a rule for how to disagree, not a reason not to."
      }
    ],
    "voice": "\"Let's keep this civil.\"",
    "senses": [
      "The pattern of answering anger with procedure: the tone corrected, the substance deferred, the volume treated as the offence.",
      "It works because civility is a real value and a cheap objection, so it can be raised against any complaint at no cost to the person raising it."
    ],
    "notes": [],
    "example": "\"Four minutes on the policy, twenty on whether the booing was 'divisive': the **decorumancer** corrects the tone of the objection and leaves the objection unanswered.\"",
    "cite": null,
    "summary": "The pattern of answering anger with procedure: the tone corrected, the substance deferred, the volume treated as the offence.",
    "og": "/og/species/decorumancer.png?v=5db43721",
    "definition": "The pattern of answering anger with procedure: the tone corrected, the substance deferred, the volume treated as the offence.",
    "confusedWith": [
      {
        "term": "Equivangelist",
        "slug": "equivangelist",
        "tell": "The equivangelist calls it balance; the decorumancer calls it procedure.",
        "path": "/species/equivangelist/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Sophistroll",
        "slug": "sophistroll",
        "path": "/species/sophistroll/",
        "kind": "species"
      },
      {
        "term": "Capitulectual",
        "slug": "capitulectual",
        "path": "/species/capitulectual/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Tone policing",
        "slug": "tone-policing",
        "path": "/fallacies/tone-policing/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Ad hominem",
        "slug": "ad-hominem",
        "path": "/fallacies/ad-hominem/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "I'm entitled to my opinion",
        "slug": "im-entitled-to-my-opinion",
        "path": "/fallacies/im-entitled-to-my-opinion/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Discharge petition",
        "slug": "discharge-petition",
        "path": "/abilities/discharge-petition/",
        "kind": "ability"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "School board meeting",
        "slug": "school-board-meeting",
        "path": "/habitats/school-board-meeting/",
        "kind": "habitat"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Ricochetoric",
    "slug": "ricochetoric",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/ricochetoric.json",
    "path": "/species/ricochetoric/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": "/ˌrɪk.ə.ʃeɪˈtɒr.ɪk/",
    "position": 10,
    "sort": {
      "impact": 4,
      "abuse": 5,
      "blowback": 2
    },
    "etymology": "Blend of \"ricochet\" + \"rhetoric\" - the claim that bounces off the argument and comes back as a new subject.",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A live exchange where one side is answering and the other is producing, and the clock is on nobody's side."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"That's fair, but -\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "One claim per sentence, none of them sourced",
          "Answers a refutation with a new claim, not a defence",
          "Never returns to the claim you pinned"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Make them pick one and stay on it: which of these are you actually claiming? A ricochet cannot be answered, only stopped, and it has to be stopped before the second bounce."
      }
    ],
    "voice": "\"That's fair, but -\"",
    "senses": [
      "The pattern of firing claims faster than any of them can be answered, so a refuted one is never withdrawn: it is reloaded as the next subject.",
      "It works because a claim only costs something when its owner has to stand behind it, and here nothing is owned - every miss is free, every answer is a fresh opening, and the exchange never runs out of things to be about."
    ],
    "notes": [],
    "example": "\"He had an answer for every question and a question for every answer, and by the third exchange nobody could remember which of his **ricochetoric** shots was still in play.\"",
    "cite": null,
    "summary": "The pattern of firing claims faster than any of them can be answered, so a refuted one is never withdrawn: it is reloaded as the next subject.",
    "og": "/og/species/ricochetoric.png?v=a4901bee",
    "definition": "The pattern of firing claims faster than any of them can be answered, so a refuted one is never withdrawn: it is reloaded as the next subject.",
    "confusedWith": [
      {
        "term": "Gallopologist",
        "slug": "gallopologist",
        "tell": "Both produce volume; the gallopologist is racing the clock to the end of the format, the ricochetoric is keeping a subject in the air so that none of them has to land.",
        "path": "/species/gallopologist/",
        "kind": "species"
      },
      {
        "term": "Ismatic",
        "slug": "ismatic",
        "tell": "The ismatic fires one label at a thing; the ricochetoric fires claims until nobody remembers the thing.",
        "path": "/species/ismatic/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Sophistroll",
        "slug": "sophistroll",
        "path": "/species/sophistroll/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Gish gallop",
        "slug": "gish-gallop",
        "path": "/fallacies/gish-gallop/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Proof by assertion",
        "slug": "proof-by-assertion",
        "path": "/fallacies/proof-by-assertion/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Ad nauseam",
        "slug": "ad-nauseam",
        "path": "/fallacies/ad-nauseam/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Texas sharpshooter fallacy",
        "slug": "texas-sharpshooter-fallacy",
        "path": "/fallacies/texas-sharpshooter-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Shifting the burden of proof",
        "slug": "shifting-the-burden-of-proof",
        "path": "/fallacies/shifting-the-burden-of-proof/",
        "kind": "fallacy"
      },
      {
        "rel": "performs",
        "label": "Performs",
        "term": "Flood the zone",
        "slug": "flood-the-zone",
        "path": "/moves/flood-the-zone/",
        "kind": "move"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "Comment section",
    "slug": "comment-section",
    "kind": "habitat",
    "kindLabel": "Habitat",
    "source": "data/entries/habitats/comment-section.json",
    "path": "/habitats/comment-section/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": "/ˈkɒm.ɛnt ˌsɛk.ʃən/",
    "position": 11,
    "sort": {
      "impact": 3,
      "abuse": 5,
      "blowback": 2
    },
    "etymology": "English: the box under the article - named for the conversation it was meant to continue.",
    "identification": [
      {
        "key": "carriers",
        "label": "Carriers",
        "type": "text",
        "value": "Article comments, video replies, live chats, and the replies under the replies."
      },
      {
        "key": "economics",
        "label": "Economics",
        "type": "text",
        "value": "Engagement: replies, quote-posts, dwell time. Nobody in it is being paid, and everything in it is being monetised."
      },
      {
        "key": "signature",
        "label": "Signature",
        "type": "text",
        "value": "One sentence, no context, and a number next to a username."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "A moderator with a published policy and a queue slow enough to enforce it. The section is not the problem; the absence of anybody responsible for it is."
      }
    ],
    "voice": "One sentence, no context, and a number next to a username.",
    "senses": [
      "The space under a published thing where the public answers it in public, at a speed and volume that no editor ever intended.",
      "It rewards the reply that travels over the reply that is right. Because the cheapest sentence to write is a verdict, the habitat selects for verdicts - which is why so many of the fallacies filed at the end of this chapter are at home here."
    ],
    "notes": [],
    "example": "\"Four hundred comments under a budget story, and not one of them about the budget: the **comment section** had three about the mayor's brother, two hundred about each other, and a bot selling a supplement.\"",
    "cite": null,
    "summary": "The space under a published thing where the public answers it in public, at a speed and volume that no editor ever intended.",
    "og": "/og/habitat/comment-section.png?v=4bad08b1",
    "definition": "The space under a published thing where the public answers it in public, at a speed and volume that no editor ever intended.",
    "confusedWith": [
      {
        "term": "Cable panel",
        "slug": "cable-panel",
        "tell": "The panel is paced and produced; the comment section is feral and asynchronous. Both are venues for the verdict.",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      }
    ],
    "related": [
      {
        "term": "Patriotainment",
        "slug": "patriotainment",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      },
      {
        "term": "Group chat",
        "slug": "group-chat",
        "path": "/habitats/group-chat/",
        "kind": "habitat"
      },
      {
        "term": "The ombudsman",
        "slug": "the-ombudsman",
        "path": "/keystones/the-ombudsman/",
        "kind": "keystone"
      }
    ],
    "edges": [
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Ad hominem",
        "slug": "ad-hominem",
        "path": "/fallacies/ad-hominem/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Tu quoque",
        "slug": "tu-quoque",
        "path": "/fallacies/tu-quoque/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Whataboutism",
        "slug": "whataboutism",
        "path": "/fallacies/whataboutism/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Sealioning",
        "slug": "sealioning",
        "path": "/fallacies/sealioning/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Nut-picking",
        "slug": "nut-picking",
        "path": "/fallacies/nut-picking/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Appeal to the stone",
        "slug": "appeal-to-the-stone",
        "path": "/fallacies/appeal-to-the-stone/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Vaguebooking",
        "slug": "vaguebooking",
        "path": "/moves/vaguebooking/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Receiptbomb",
        "slug": "receiptbomb",
        "path": "/moves/receiptbomb/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Motte hop",
        "slug": "motte-hop",
        "path": "/moves/motte-hop/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Kafka trap",
        "slug": "kafka-trap",
        "path": "/fallacies/kafka-trap/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Freeclaimant",
        "slug": "freeclaimant",
        "path": "/species/freeclaimant/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Illogician",
        "slug": "illogician",
        "path": "/species/illogician/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Sophistroll",
        "slug": "sophistroll",
        "path": "/species/sophistroll/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Appeal to motive",
        "slug": "appeal-to-motive",
        "path": "/fallacies/appeal-to-motive/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Bulverism",
        "slug": "bulverism",
        "path": "/fallacies/bulverism/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "I'm entitled to my opinion",
        "slug": "im-entitled-to-my-opinion",
        "path": "/fallacies/im-entitled-to-my-opinion/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "No true Scotsman",
        "slug": "no-true-scotsman",
        "path": "/fallacies/no-true-scotsman/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Tone policing",
        "slug": "tone-policing",
        "path": "/fallacies/tone-policing/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Two wrongs make a right",
        "slug": "two-wrongs-make-a-right",
        "path": "/fallacies/two-wrongs-make-a-right/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The ombudsman",
        "slug": "the-ombudsman",
        "path": "/keystones/the-ombudsman/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Bothsidesing",
    "slug": "bothsidesing",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/bothsidesing.json",
    "path": "/moves/bothsidesing/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun / verb",
    "ipa": "/ˈbəʊθ.saɪ.dɪŋ/",
    "position": 12,
    "sort": {
      "impact": 4,
      "abuse": 5,
      "blowback": 3
    },
    "etymology": "Blend of \"both sides\" + the \"-ing\" of an argument still running",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "A fact has just been stated plainly, and the segment has two chairs to fill."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "\"Well, to be fair -\" arrives before the fact is acknowledged. The two sides are named, weighed, and never once measured."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask which side the evidence is on, and whether the question was ever symmetric to begin with."
      }
    ],
    "voice": "\"Well, to be fair -\" arrives before the fact is acknowledged. The two sides are named, weighed, and never once measured.",
    "senses": [
      "The move of answering a documented fact with the existence of a contrary claim, as though the claim's existence were evidence of its weight.",
      "It works because fairness is a procedure and procedures are easier to perform than judgments. The panel that gives equal time feels impartial to the audience and safe to the sponsor, and the fact leaves the room exactly as contested as it arrived."
    ],
    "notes": [],
    "example": "\"Asked about the audit, the host **bothsidesed** it: two minutes for the accountant, two for the man who says audits are a myth, and a promise to keep following the story.\"",
    "cite": {
      "label": "Wikipedia · False balance",
      "url": "https://en.wikipedia.org/wiki/False_balance"
    },
    "summary": "The move of answering a documented fact with the existence of a contrary claim, as though the claim's existence were evidence of its weight.",
    "og": "/og/move/bothsidesing.png?v=b0294051",
    "definition": "The move of answering a documented fact with the existence of a contrary claim, as though the claim's existence were evidence of its weight.",
    "confusedWith": [
      {
        "term": "Equivangelist",
        "slug": "equivangelist",
        "tell": "The equivangelist preaches the symmetry as a virtue; the bothsideser performs it as a booking decision.",
        "path": "/species/equivangelist/",
        "kind": "species"
      },
      {
        "term": "Shibbolether",
        "slug": "shibbolether",
        "tell": "The bothsideser hands you two sides and calls it fairness; the shibbolether hands you one and calls it loyalty.",
        "path": "/species/shibbolether/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Decorumancer",
        "slug": "decorumancer",
        "path": "/species/decorumancer/",
        "kind": "species"
      },
      {
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "False balance",
        "slug": "false-balance",
        "path": "/fallacies/false-balance/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argument to moderation",
        "slug": "argument-to-moderation",
        "path": "/fallacies/argument-to-moderation/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "School board meeting",
        "slug": "school-board-meeting",
        "path": "/habitats/school-board-meeting/",
        "kind": "habitat"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Briefing room",
        "slug": "briefing-room",
        "path": "/habitats/briefing-room/",
        "kind": "habitat"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Spin room",
        "slug": "spin-room",
        "path": "/habitats/spin-room/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The moderator",
        "slug": "the-moderator",
        "path": "/keystones/the-moderator/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Vaguebooking",
    "slug": "vaguebooking",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/vaguebooking.json",
    "path": "/moves/vaguebooking/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun / verb",
    "ipa": "/ˈveɪɡ.bʊk.ɪŋ/",
    "position": 13,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "Blend of \"vague\" + \"Facebook\" + the \"-ing\" of a status update",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "Something has gone wrong with a person who is present in the feed but not in the room."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "A post about \"some people\" and \"certain behaviour\", with no names, no dates, and a comment section full of allies asking if they are okay."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask in public who, and what. The move only pays while the accusation stays unspecific enough to be unfalsifiable."
      }
    ],
    "voice": "A post about \"some people\" and \"certain behaviour\", with no names, no dates, and a comment section full of allies asking if they are okay.",
    "senses": [
      "The move of publishing a grievance without its subject, so that every reader supplies the name they already suspected.",
      "It works because the audience does the accusing. The poster keeps deniability, the crowd does the damage, and the target cannot answer a sentence that was never finished."
    ],
    "notes": [],
    "example": "\"No names, no context, just 'some people showed their true colours today' - and by evening three of us were **vaguebooking** about each other.\"",
    "cite": {
      "label": "Wikipedia · Vaguebooking",
      "url": "https://en.wikipedia.org/wiki/Vaguebooking"
    },
    "summary": "The move of publishing a grievance without its subject, so that every reader supplies the name they already suspected.",
    "og": "/og/move/vaguebooking.png?v=6c7df23b",
    "definition": "The move of publishing a grievance without its subject, so that every reader supplies the name they already suspected.",
    "confusedWith": [
      {
        "term": "JAQing Off",
        "slug": "jaqing-off",
        "tell": "The JAQer hides a claim inside a question; the vaguebooker hides one inside a mood.",
        "path": "/moves/jaqing-off/",
        "kind": "move"
      }
    ],
    "related": [
      {
        "term": "Decorumancer",
        "slug": "decorumancer",
        "path": "/species/decorumancer/",
        "kind": "species"
      },
      {
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Poisoning the well",
        "slug": "poisoning-the-well",
        "path": "/fallacies/poisoning-the-well/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Hasty generalization",
        "slug": "hasty-generalization",
        "path": "/fallacies/hasty-generalization/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The transcript",
        "slug": "the-transcript",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Receiptbomb",
    "slug": "receiptbomb",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/receiptbomb.json",
    "path": "/moves/receiptbomb/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun / verb",
    "ipa": "/rɪˈsiːt.bɒm/",
    "position": 14,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Blend of \"receipts\", the slang for evidence, + \"bomb\"",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "A claim has just been made that the other person could probably support, if anyone asked one question at a time."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "Forty screenshots, no captions, no order, and a demand to \"do your own research\" attached to the last one."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the single best screenshot and read it. The move depends on nobody reading all of them."
      }
    ],
    "voice": "Forty screenshots, no captions, no order, and a demand to \"do your own research\" attached to the last one.",
    "senses": [
      "The move of answering an argument with an unreadable quantity of genuine documentation, so that the reply costs more to check than the claim cost to make.",
      "It works because evidence has an optimum and the bomb goes well past it. A single document can be read and answered; forty cannot, and the unanswered pile looks exactly like a refutation."
    ],
    "notes": [],
    "example": "\"He replied with forty-one screenshots, three of them duplicates and a link to a folder - a **receiptbomb** that took an hour to find the one paragraph that mattered in.\"",
    "cite": null,
    "summary": "The move of answering an argument with an unreadable quantity of genuine documentation, so that the reply costs more to check than the claim cost...",
    "og": "/og/move/receiptbomb.png?v=4cb1ebfe",
    "definition": "The move of answering an argument with an unreadable quantity of genuine documentation, so that the reply costs more to check than the claim cost to make.",
    "confusedWith": [
      {
        "term": "Gallopologist",
        "slug": "gallopologist",
        "tell": "The gallopologist invents the claims; the receiptbomber buries real ones. Both win on volume.",
        "path": "/species/gallopologist/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Biasographer",
        "slug": "biasographer",
        "path": "/species/biasographer/",
        "kind": "species"
      },
      {
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Gish gallop",
        "slug": "gish-gallop",
        "path": "/fallacies/gish-gallop/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Shifting the burden of proof",
        "slug": "shifting-the-burden-of-proof",
        "path": "/fallacies/shifting-the-burden-of-proof/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The second source",
        "slug": "the-second-source",
        "path": "/remedies/the-second-source/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Dead cat",
    "slug": "dead-cat",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/dead-cat.json",
    "path": "/moves/dead-cat/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun / verb",
    "ipa": "/dɛd kæt/",
    "position": 15,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "From the strategy credited to the campaign strategist Lynton Crosby: to end an argument you are losing, put a dead cat on the table.",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "A story that will not stop, and a week that needs a different one."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "Something outrageous appears at eight in the morning, unrelated to the story it replaced, and the people who were answering questions stop answering them."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Name the cat. Keep asking the original question, on the record, until the answer is on the record too."
      }
    ],
    "voice": "Something outrageous appears at eight in the morning, unrelated to the story it replaced, and the people who were answering questions stop answering them.",
    "senses": [
      "The move of putting something so shocking on the table that the conversation has to be about it: the story you were asked about is replaced by the thing nobody can stop looking at.",
      "It works because attention is finite and news is a queue. Coverage can only hold one thing at a time, so the object does not have to be relevant - it only has to be louder, and the agenda moves while the question stays unanswered. What changed was never the facts; it was what everyone was looking at."
    ],
    "notes": [],
    "example": "\"The contract story was finally landing, and then a **dead cat** hit the table at eight in the morning - by noon nobody could remember what the contract said.\"",
    "cite": {
      "label": "Wikipedia · Dead cat strategy",
      "url": "https://en.wikipedia.org/wiki/Dead_cat_strategy"
    },
    "summary": "The move of putting something so shocking on the table that the conversation has to be about it: the story you were asked about is replaced...",
    "og": "/og/move/dead-cat.png?v=05e5cdbc",
    "definition": "The move of putting something so shocking on the table that the conversation has to be about it: the story you were asked about is replaced by the thing nobody can stop looking at.",
    "confusedWith": [
      {
        "term": "Slopagandist",
        "slug": "slopagandist",
        "tell": "The slopagandist drowns the zone in volume; the dead cat changes the subject with one loud object.",
        "path": "/species/slopagandist/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Trial balloon",
        "slug": "trial-balloon",
        "path": "/moves/trial-balloon/",
        "kind": "move"
      },
      {
        "term": "The Feed",
        "slug": "the-feed",
        "path": "/habitats/the-feed/",
        "kind": "habitat"
      },
      {
        "term": "Angrineer",
        "slug": "angrineer",
        "path": "/species/angrineer/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to emotion",
        "slug": "appeal-to-emotion",
        "path": "/fallacies/appeal-to-emotion/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "The Feed",
        "slug": "the-feed",
        "path": "/habitats/the-feed/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The transcript",
        "slug": "the-transcript",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Trial balloon",
    "slug": "trial-balloon",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/trial-balloon.json",
    "path": "/moves/trial-balloon/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun / verb",
    "ipa": "/ˈtraɪ.əl bəˈluːn/",
    "position": 16,
    "sort": {
      "impact": 3,
      "abuse": 3,
      "blowback": 2
    },
    "etymology": "English: from ballooning, where a ballon d'essai is released to see which way the wind blows.",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "A policy that would be expensive to announce and cheap to deny."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "An unnamed official, a draft that \"circulated\", and a story that is neither confirmed nor denied for exactly one day."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the name and the document. A balloon with an author is a policy; one without is a rumour with a schedule."
      }
    ],
    "voice": "An unnamed official, a draft that \"circulated\", and a story that is neither confirmed nor denied for exactly one day.",
    "senses": [
      "The move of leaking a proposal to see how it lands: if the reaction is survivable, the leak becomes an announcement; if not, it was never the policy.",
      "It works because denial is free and attention is not. The public pays for the trial with a day of argument, and the office keeps both outcomes - the policy if it flies, the disavowal if it does not. The unnamed source is the mechanism, not the courtesy."
    ],
    "notes": [],
    "example": "\"A **trial balloon** went up on a Sunday: a mileage tax, unnamed officials, no bill - and by Wednesday it was 'not under consideration'.\"",
    "cite": {
      "label": "Wikipedia · Trial balloon",
      "url": "https://en.wikipedia.org/wiki/Trial_balloon"
    },
    "summary": "The move of leaking a proposal to see how it lands: if the reaction is survivable, the leak becomes an announcement; if not, it was never the policy.",
    "og": "/og/move/trial-balloon.png?v=50bd1d64",
    "definition": "The move of leaking a proposal to see how it lands: if the reaction is survivable, the leak becomes an announcement; if not, it was never the policy.",
    "confusedWith": [
      {
        "term": "Dead cat",
        "slug": "dead-cat",
        "tell": "The dead cat replaces the story in front of you; the trial balloon tests the story you are about to be given.",
        "path": "/moves/dead-cat/",
        "kind": "move"
      }
    ],
    "related": [
      {
        "term": "Friday news dump",
        "slug": "friday-news-dump",
        "path": "/moves/friday-news-dump/",
        "kind": "move"
      },
      {
        "term": "Briefing room",
        "slug": "briefing-room",
        "path": "/habitats/briefing-room/",
        "kind": "habitat"
      },
      {
        "term": "Soft launch",
        "slug": "soft-launch",
        "path": "/moves/soft-launch/",
        "kind": "move"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Equivocation",
        "slug": "equivocation",
        "path": "/fallacies/equivocation/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Briefing room",
        "slug": "briefing-room",
        "path": "/habitats/briefing-room/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Records request",
        "slug": "records-request",
        "path": "/remedies/records-request/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Friday news dump",
    "slug": "friday-news-dump",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/friday-news-dump.json",
    "path": "/moves/friday-news-dump/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun / verb",
    "ipa": "/ˈfraɪ.deɪ njuːz dʌmp/",
    "position": 17,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "English: the hour after the last deadline, when the week's worst news gets filed.",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "A story that has to be released and must not be discussed."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "A 5:40 p.m. Friday email, a PDF with no summary, and a press office that has stopped answering the phone."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Read it on Saturday. Publish the number rather than the timing - the dump only works if the story is allowed to arrive on its own schedule."
      }
    ],
    "voice": "A 5:40 p.m. Friday email, a PDF with no summary, and a press office that has stopped answering the phone.",
    "senses": [
      "The move of releasing inconvenient information at the end of the week, when the audience is gone and the reporters who remain are tired.",
      "It works because attention has a shape. Friday evening is the bottom of the news week, and a story that lands there gets one cycle instead of five - so the document is public and unnoticed at the same time, which is the whole design."
    ],
    "notes": [
      {
        "label": "Bent by the feed",
        "text": "The feed has bent this rather than broken it: the release is now permanent and searchable, so the dump no longer hides the story, it only starves it of the attention it would have had."
      }
    ],
    "example": "\"The settlement went out at 5:47 on a Friday, in a **Friday news dump** with a cover note that said 'for immediate release'.\"",
    "cite": {
      "label": "Wikipedia · Friday news dump",
      "url": "https://en.wikipedia.org/wiki/Friday_news_dump"
    },
    "summary": "The move of releasing inconvenient information at the end of the week, when the audience is gone and the reporters who remain are tired.",
    "og": "/og/move/friday-news-dump.png?v=47558846",
    "definition": "The move of releasing inconvenient information at the end of the week, when the audience is gone and the reporters who remain are tired.",
    "confusedWith": [
      {
        "term": "Nonpology",
        "slug": "nonpology",
        "tell": "The nonpology buries the harm in the wording; the dump buries it in the timing.",
        "path": "/moves/nonpology/",
        "kind": "move"
      }
    ],
    "related": [
      {
        "term": "Trial balloon",
        "slug": "trial-balloon",
        "path": "/moves/trial-balloon/",
        "kind": "move"
      },
      {
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argument from silence",
        "slug": "argument-from-silence",
        "path": "/fallacies/argument-from-silence/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Secret meeting",
        "slug": "secret-meeting",
        "path": "/habitats/secret-meeting/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The archivist",
        "slug": "the-archivist",
        "path": "/keystones/the-archivist/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Astroturfing",
    "slug": "astroturfing",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/astroturfing.json",
    "path": "/moves/astroturfing/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun / verb",
    "ipa": "/ˈæs.trəʊˌtɜː.fɪŋ/",
    "position": 18,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "From Astroturf, the artificial grass - a grassroots movement with the lawn manufactured.",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "A decision that needs to look like it has a constituency."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "A burst of new accounts using the same phrase, a \"local\" group with a Washington address, and a comment section that agrees too quickly."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask who is paying, and when the group was incorporated. Grassroots has a membership list; astroturf has an invoice."
      }
    ],
    "voice": "A burst of new accounts using the same phrase, a \"local\" group with a Washington address, and a comment section that agrees too quickly.",
    "senses": [
      "The move of manufacturing the appearance of a movement: front groups, purchased lists, rented crowds, and comment sections that arrive on schedule.",
      "It works because numbers are read as consent. A legislator cannot count the people behind the letters, so forty identical emails from forty constituents and forty from a vendor look the same in the inbox - and the vendor knows it."
    ],
    "notes": [],
    "example": "\"Two hundred identical letters, three local groups sharing a PO box, and an **astroturfing** campaign that one staffer had drafted on a Tuesday.\"",
    "cite": {
      "label": "Wikipedia · Astroturfing",
      "url": "https://en.wikipedia.org/wiki/Astroturfing"
    },
    "summary": "The move of manufacturing the appearance of a movement: front groups, purchased lists, rented crowds, and comment sections that arrive on schedule.",
    "og": "/og/move/astroturfing.png?v=734a4e70",
    "definition": "The move of manufacturing the appearance of a movement: front groups, purchased lists, rented crowds, and comment sections that arrive on schedule.",
    "confusedWith": [
      {
        "term": "Rally",
        "slug": "rally",
        "tell": "The rally is a crowd that showed up; astroturfing is a crowd that was ordered.",
        "path": "/habitats/rally/",
        "kind": "habitat"
      }
    ],
    "related": [
      {
        "term": "Slopagandist",
        "slug": "slopagandist",
        "path": "/species/slopagandist/",
        "kind": "species"
      },
      {
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "term": "The Feed",
        "slug": "the-feed",
        "path": "/habitats/the-feed/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argumentum ad populum",
        "slug": "argumentum-ad-populum",
        "path": "/fallacies/argumentum-ad-populum/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "The Feed",
        "slug": "the-feed",
        "path": "/habitats/the-feed/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Lateral reading",
        "slug": "lateral-reading",
        "path": "/remedies/lateral-reading/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Motte hop",
    "slug": "motte-hop",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/motte-hop.json",
    "path": "/moves/motte-hop/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun / verb",
    "ipa": "/ˈmɒt hɒp/",
    "position": 19,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 2
    },
    "etymology": "From the motte-and-bailey castle: the defensible tower and the indefensible yard, and the walk between them.",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "A claim has just been challenged by someone who can reach the evidence."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "The bold claim is restated as a modest one, the modest one is defended, and the bold one returns when the challenger leaves."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Write both versions down, and ask which one the argument was for. The hop is only invisible while nobody keeps the receipt."
      }
    ],
    "voice": "The bold claim is restated as a modest one, the modest one is defended, and the bold one returns when the challenger leaves.",
    "senses": [
      "The move of retreating from an indefensible claim to a defensible one, winning the argument about the small claim, then re-advancing the large one once the pressure is off.",
      "It works because each step is individually reasonable. Nobody has to defend the yard if they can be seen defending the tower, and the audience remembers the exchange as a win for the side that never left the tower."
    ],
    "notes": [],
    "example": "\"He said the policy was a plot, then said he only meant it was a mistake, then said the plot again on Friday - a **motte hop** in three acts.\"",
    "cite": {
      "label": "Wikipedia · Motte and bailey fallacy",
      "url": "https://en.wikipedia.org/wiki/Motte_and_bailey_fallacy"
    },
    "summary": "The move of retreating from an indefensible claim to a defensible one, winning the argument about the small claim, then re-advancing the large one...",
    "og": "/og/move/motte-hop.png?v=2bb0bd30",
    "definition": "The move of retreating from an indefensible claim to a defensible one, winning the argument about the small claim, then re-advancing the large one once the pressure is off.",
    "confusedWith": [
      {
        "term": "Motte-and-bailey fallacy",
        "slug": "motte-and-bailey-fallacy",
        "tell": "The fallacy is the structure; the hop is the performance. One is named in the literature, the other is what you watch happen in a thread.",
        "path": "/fallacies/motte-and-bailey-fallacy/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Equivangelist",
        "slug": "equivangelist",
        "path": "/species/equivangelist/",
        "kind": "species"
      },
      {
        "term": "Sophistroll",
        "slug": "sophistroll",
        "path": "/species/sophistroll/",
        "kind": "species"
      },
      {
        "term": "Moving the goalposts",
        "slug": "moving-the-goalposts",
        "path": "/fallacies/moving-the-goalposts/",
        "kind": "fallacy"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Motte-and-bailey fallacy",
        "slug": "motte-and-bailey-fallacy",
        "path": "/fallacies/motte-and-bailey-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Equivocation",
        "slug": "equivocation",
        "path": "/fallacies/equivocation/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The transcript",
        "slug": "the-transcript",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Heckler's veto",
    "slug": "hecklers-veto",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/hecklers-veto.json",
    "path": "/moves/hecklers-veto/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": "/ˈhɛk.ləz ˈviː.təʊ/",
    "position": 20,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "English: the heckler who does not win the argument, and ends the event instead.",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "A speaker whose event can be shut down more cheaply than it can be answered."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "A chant timed to the microphone, a fire alarm at the right minute, and a venue that decides the booking is not worth the police."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Do not cancel. Move the room, publish the transcript, and let the disruption cost the disruptor the audience."
      }
    ],
    "voice": "A chant timed to the microphone, a fire alarm at the right minute, and a venue that decides the booking is not worth the police.",
    "senses": [
      "The move of making speech impossible rather than answering it: enough disruption that the venue, the police, or the platform decides the event is not worth holding.",
      "It works because the cost is carried by somebody else. The heckler risks a fine; the organiser risks the insurance, and the calculation that ends the event is made by a third party who was never part of the argument."
    ],
    "notes": [],
    "example": "\"The talk was cancelled ninety minutes before it started, not because anyone won the argument but because the **heckler's veto** made the room uninsurable.\"",
    "cite": {
      "label": "Wikipedia · Heckler's veto",
      "url": "https://en.wikipedia.org/wiki/Heckler%27s_veto"
    },
    "summary": "The move of making speech impossible rather than answering it: enough disruption that the venue, the police, or the platform decides the event...",
    "og": "/og/move/hecklers-veto.png?v=31f2d0a2",
    "definition": "The move of making speech impossible rather than answering it: enough disruption that the venue, the police, or the platform decides the event is not worth holding.",
    "confusedWith": [
      {
        "term": "Decorumancer",
        "slug": "decorumancer",
        "tell": "The decorumancer silences with the rule; the heckler's veto silences with the noise the rule cannot stop.",
        "path": "/species/decorumancer/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Rally",
        "slug": "rally",
        "path": "/habitats/rally/",
        "kind": "habitat"
      },
      {
        "term": "School board meeting",
        "slug": "school-board-meeting",
        "path": "/habitats/school-board-meeting/",
        "kind": "habitat"
      },
      {
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to fear",
        "slug": "appeal-to-fear",
        "path": "/fallacies/appeal-to-fear/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to force",
        "slug": "appeal-to-force",
        "path": "/fallacies/appeal-to-force/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "School board meeting",
        "slug": "school-board-meeting",
        "path": "/habitats/school-board-meeting/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The moderator",
        "slug": "the-moderator",
        "path": "/keystones/the-moderator/",
        "kind": "keystone"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The transcript",
        "slug": "the-transcript",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Flood the zone",
    "slug": "flood-the-zone",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/flood-the-zone.json",
    "path": "/moves/flood-the-zone/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "verb phrase / gerund",
    "ipa": "/flʌd ðə zəʊn/",
    "position": 21,
    "sort": {
      "impact": 5,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "From the advice attributed to Steve Bannon: drown the press in so much material that nothing can be checked.",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "A story that has to be survived rather than answered, and a press corps with finite hours."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "Eleven announcements in one afternoon, three of them real, and a briefing that outruns the fact-checkers by design."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Pick one thread and pull it to the end. A flood is only a defence if the other side tries to drink all of it."
      }
    ],
    "voice": "Eleven announcements in one afternoon, three of them real, and a briefing that outruns the fact-checkers by design.",
    "senses": [
      "The move of releasing more than anyone can process: real stories, fake stories and irrelevant stories in the same hour, so the true ones cannot be separated in time to matter.",
      "It works because verification is slower than publication. Each item costs the press minutes to check and the source seconds to produce, and that asymmetry is the whole tactic - the flood does not have to convince anybody, only to keep them busy."
    ],
    "notes": [],
    "example": "\"Nine press releases before noon, two of them true, and **flood the zone** worked exactly as designed: by Friday the story was a list nobody had finished.\"",
    "cite": {
      "label": "Wikipedia · Firehose of falsehood",
      "url": "https://en.wikipedia.org/wiki/Firehose_of_falsehood"
    },
    "summary": "The move of releasing more than anyone can process: real stories, fake stories and irrelevant stories in the same hour, so the true ones cannot be...",
    "og": "/og/move/flood-the-zone.png?v=c0b7f169",
    "definition": "The move of releasing more than anyone can process: real stories, fake stories and irrelevant stories in the same hour, so the true ones cannot be separated in time to matter.",
    "confusedWith": [
      {
        "term": "Slopagandist",
        "slug": "slopagandist",
        "tell": "The slopagandist fills the feed with volume for money; flooding the zone fills it with volume for cover.",
        "path": "/species/slopagandist/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Dead cat",
        "slug": "dead-cat",
        "path": "/moves/dead-cat/",
        "kind": "move"
      },
      {
        "term": "The Feed",
        "slug": "the-feed",
        "path": "/habitats/the-feed/",
        "kind": "habitat"
      },
      {
        "term": "Briefing room",
        "slug": "briefing-room",
        "path": "/habitats/briefing-room/",
        "kind": "habitat"
      },
      {
        "term": "Ricochetoric",
        "slug": "ricochetoric",
        "path": "/species/ricochetoric/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Gish gallop",
        "slug": "gish-gallop",
        "path": "/fallacies/gish-gallop/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Shifting the burden of proof",
        "slug": "shifting-the-burden-of-proof",
        "path": "/fallacies/shifting-the-burden-of-proof/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "performs",
        "label": "Performed by",
        "term": "Ricochetoric",
        "slug": "ricochetoric",
        "path": "/species/ricochetoric/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Briefing room",
        "slug": "briefing-room",
        "path": "/habitats/briefing-room/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The audit",
        "slug": "the-audit",
        "path": "/remedies/the-audit/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Good cop, bad cop",
    "slug": "good-cop-bad-cop",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/good-cop-bad-cop.json",
    "path": "/moves/good-cop-bad-cop/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": "/ɡʊd kɒp bæd kɒp/",
    "position": 22,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "From the interview room, exported to diplomacy: two speakers, one demand, and the appearance of a range.",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "A subject who will not move, and two people who can take turns."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "One asks for everything, and the other asks for the same thing and calls it a compromise."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Answer the pair as one actor: ask which of the two is authorised to settle. The offer collapses the moment the roles have to be named."
      }
    ],
    "voice": "One asks for everything, and the other asks for the same thing and calls it a compromise.",
    "senses": [
      "The move of presenting a single position twice, once as a threat and once as a kindness, so that the second sounds like a concession: the sanctions, then the envoy with the same terms and a softer voice.",
      "It works because a range of options is easier to accept than an ultimatum, and two speakers are cheaper than one concession. The subject negotiates with the kind one, which is the point - the kind one is not authorised to move either."
    ],
    "notes": [],
    "example": "\"My colleague is being unreasonable, but I think we can work something out\" - the **good cop, bad cop** routine, with the something being the same something and a hand on the shoulder.",
    "cite": {
      "label": "Wikipedia · Good cop/bad cop",
      "url": "https://en.wikipedia.org/wiki/Good_cop/bad_cop"
    },
    "summary": "The move of presenting a single position twice, once as a threat and once as a kindness, so that the second sounds like a concession: the sanctions...",
    "og": "/og/move/good-cop-bad-cop.png?v=9b80dafe",
    "definition": "The move of presenting a single position twice, once as a threat and once as a kindness, so that the second sounds like a concession: the sanctions, then the envoy with the same terms and a softer voice.",
    "confusedWith": [
      {
        "term": "Bothsidesing",
        "slug": "bothsidesing",
        "tell": "Bothsidesing presents two positions as equally valid; good cop, bad cop presents two positions as a range, and both of them are the same position.",
        "path": "/moves/bothsidesing/",
        "kind": "move"
      }
    ],
    "related": [
      {
        "term": "Capitulectual",
        "slug": "capitulectual",
        "path": "/species/capitulectual/",
        "kind": "species"
      },
      {
        "term": "JAQing Off",
        "slug": "jaqing-off",
        "path": "/moves/jaqing-off/",
        "kind": "move"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "False dilemma",
        "slug": "false-dilemma",
        "path": "/fallacies/false-dilemma/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "performs",
        "label": "Performed by",
        "term": "Sophistroll",
        "slug": "sophistroll",
        "path": "/species/sophistroll/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Secret meeting",
        "slug": "secret-meeting",
        "path": "/habitats/secret-meeting/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Cross-examination",
        "slug": "cross-examination",
        "path": "/remedies/cross-examination/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Ad hominem",
    "slug": "ad-hominem",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/ad-hominem.json",
    "path": "/fallacies/ad-hominem/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 101,
    "sort": {
      "impact": 4,
      "abuse": 5,
      "blowback": 3
    },
    "etymology": "Latin: argumentum ad hominem, \"argument to the person\" - the target moves from the claim to the one who made it.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A claim has just been made that cannot be answered on the merits."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The reply contains no content about the claim, only about the claimant."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Restate the claim and ask what is wrong with it. Character is a separate question, and it can be answered later, by evidence."
      }
    ],
    "voice": "The reply contains no content about the claim, only about the claimant.",
    "senses": [
      "Answering an argument by attacking the person who advanced it rather than the claim they advanced.",
      "It works because people are credulous about character: once you dislike the speaker, their sentence loses weight even when it is true. The claim is never touched, so it is never answered."
    ],
    "notes": [],
    "example": "*\"You want to talk about the audit? You were late on your taxes in 2011.\"* The audit is still late, and now nobody is looking at it.",
    "cite": {
      "label": "Wikipedia · Ad hominem",
      "url": "https://en.wikipedia.org/wiki/Ad_hominem"
    },
    "summary": "Informal · Red herring fallacy: Answering an argument by attacking the person who advanced it rather than the claim they advanced.",
    "og": "/og/fallacy/ad-hominem.png?v=e0f53f2d",
    "definition": "Answering an argument by attacking the person who advanced it rather than the claim they advanced.",
    "confusedWith": [
      {
        "term": "Tone policing",
        "slug": "tone-policing",
        "tell": "Ad hominem attacks the person's record or character; tone policing attacks the manner of the delivery.",
        "path": "/fallacies/tone-policing/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Straw man",
        "slug": "straw-man",
        "path": "/fallacies/straw-man/",
        "kind": "fallacy"
      },
      {
        "term": "Association fallacy",
        "slug": "association-fallacy",
        "path": "/fallacies/association-fallacy/",
        "kind": "fallacy"
      },
      {
        "term": "Bulverism",
        "slug": "bulverism",
        "path": "/fallacies/bulverism/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Sophistroll",
        "slug": "sophistroll",
        "path": "/species/sophistroll/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Decorumancer",
        "slug": "decorumancer",
        "path": "/species/decorumancer/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      }
    ]
  },
  {
    "term": "Straw man",
    "slug": "straw-man",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/straw-man.json",
    "path": "/fallacies/straw-man/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 102,
    "sort": {
      "impact": 5,
      "abuse": 5,
      "blowback": 2
    },
    "etymology": "From the training dummy: a figure stuffed with straw is easier to knock down than the man holding the argument.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "An opponent's position is paraphrased before it is answered."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The refutation lands cleanly, and the person refuted never said the thing."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Quote the position back in its own words and ask whether the reply still lands. If it does not, the reply was aimed elsewhere."
      }
    ],
    "voice": "The refutation lands cleanly, and the person refuted never said the thing.",
    "senses": [
      "Replacing someone's position with a weaker, sillier version of it and then defeating the version you built.",
      "It works because the audience rarely holds the original wording in mind. Whoever supplies the paraphrase controls what gets refuted, so an argument can be lost without ever being made."
    ],
    "notes": [],
    "example": "*\"They want to fund the libraries because they think books are free and nobody should work.\"* Nobody said that. The library budget passed anyway, because the argument on the table was the straw one.",
    "cite": {
      "label": "Wikipedia · Straw man",
      "url": "https://en.wikipedia.org/wiki/Straw_man"
    },
    "summary": "Informal · Red herring fallacy: Replacing someone's position with a weaker, sillier version of it and then defeating the version you built.",
    "og": "/og/fallacy/straw-man.png?v=1d0354c6",
    "definition": "Replacing someone's position with a weaker, sillier version of it and then defeating the version you built.",
    "confusedWith": [
      {
        "term": "Motte-and-bailey fallacy",
        "slug": "motte-and-bailey-fallacy",
        "tell": "The straw man misstates a position you reject; the motte retreats to a modest claim you never disputed.",
        "path": "/fallacies/motte-and-bailey-fallacy/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Loaded question",
        "slug": "loaded-question",
        "path": "/fallacies/loaded-question/",
        "kind": "fallacy"
      },
      {
        "term": "False dilemma",
        "slug": "false-dilemma",
        "path": "/fallacies/false-dilemma/",
        "kind": "fallacy"
      },
      {
        "term": "The fallacy fallacy",
        "slug": "the-fallacy-fallacy",
        "path": "/fallacies/the-fallacy-fallacy/",
        "kind": "fallacy"
      },
      {
        "term": "False attribution",
        "slug": "false-attribution",
        "path": "/fallacies/false-attribution/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Patriotainer",
        "slug": "patriotainer",
        "path": "/species/patriotainer/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Sophistroll",
        "slug": "sophistroll",
        "path": "/species/sophistroll/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Equivangelist",
        "slug": "equivangelist",
        "path": "/species/equivangelist/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "School board meeting",
        "slug": "school-board-meeting",
        "path": "/habitats/school-board-meeting/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      }
    ]
  },
  {
    "term": "Appeal to authority",
    "slug": "appeal-to-authority",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/appeal-to-authority.json",
    "path": "/fallacies/appeal-to-authority/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 103,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "Latin: argumentum ad verecundiam, an appeal to deference - the argument from the shame of disagreeing with a great name.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A name with standing is available and the evidence is not."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The credentials arrive before the findings, and the findings never arrive."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what the expert's evidence is, and whether their expertise covers this question. A title is a pointer to evidence, not a substitute for it."
      }
    ],
    "voice": "The credentials arrive before the findings, and the findings never arrive.",
    "senses": [
      "Treating a claim as settled because someone respected said it, in place of the evidence that made them worth respecting.",
      "It works because expertise is a genuine shortcut: nobody can verify everything, so we trust the people who did. The fallacy is trusting the title outside the field, or after the field has moved."
    ],
    "notes": [],
    "example": "*\"A Nobel laureate says the water is safe.\"* He holds the prize in economics. The water has never met him.",
    "cite": {
      "label": "Wikipedia · Appeal to authority",
      "url": "https://en.wikipedia.org/wiki/Appeal_to_authority"
    },
    "summary": "Informal · Red herring fallacy: Treating a claim as settled because someone respected said it, in place of the evidence that made them worth respecting.",
    "og": "/og/fallacy/appeal-to-authority.png?v=c5dc8234",
    "definition": "Treating a claim as settled because someone respected said it, in place of the evidence that made them worth respecting.",
    "confusedWith": [
      {
        "term": "Circular reasoning",
        "slug": "circular-reasoning",
        "tell": "Authority outsources the premises to a person; the circle outsources them to the conclusion itself.",
        "path": "/fallacies/circular-reasoning/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Argument from ignorance",
        "slug": "argument-from-ignorance",
        "path": "/fallacies/argument-from-ignorance/",
        "kind": "fallacy"
      },
      {
        "term": "Argumentum ad populum",
        "slug": "argumentum-ad-populum",
        "path": "/fallacies/argumentum-ad-populum/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Nightdocket",
        "slug": "nightdocket",
        "path": "/abilities/nightdocket/",
        "kind": "ability"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Trust-Me-Brofessor",
        "slug": "trust-me-brofessor",
        "path": "/species/trust-me-brofessor/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Bleatkeeper",
        "slug": "bleatkeeper",
        "path": "/species/bleatkeeper/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Bootcurious",
        "slug": "bootcurious",
        "path": "/buffs/bootcurious/",
        "kind": "buff"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Cronycle",
        "slug": "cronycle",
        "path": "/abilities/cronycle/",
        "kind": "ability"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Bluecheck",
        "slug": "bluecheck",
        "path": "/buffs/bluecheck/",
        "kind": "buff"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Briefing room",
        "slug": "briefing-room",
        "path": "/habitats/briefing-room/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Frankincense",
        "slug": "frankincense",
        "path": "/buffs/frankincense/",
        "kind": "buff"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Access",
        "slug": "access",
        "path": "/buffs/access/",
        "kind": "buff"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "False dilemma",
    "slug": "false-dilemma",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/false-dilemma.json",
    "path": "/fallacies/false-dilemma/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 104,
    "sort": {
      "impact": 5,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Also the either-or fallacy: the Greek dilemma names two horns, and the trick is to admit only two.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Presumption"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A decision is framed as a choice between the speaker's option and a disaster."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The sentence has exactly two branches, and one of them is unthinkable."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Name the third option out loud. A dilemma dies the moment a listener can see a door in the wall."
      }
    ],
    "voice": "The sentence has exactly two branches, and one of them is unthinkable.",
    "senses": [
      "Presenting a choice between two options when more exist, so that refusing one is treated as choosing the other.",
      "It works by shrinking the field. Most real disputes have a third, boring option - wait, fund it differently, do half of it - and the boring option is exactly what the dilemma is built to hide."
    ],
    "notes": [],
    "example": "*\"You are either with us or with the terrorists.\"* There is a third position - a citizen with a question about the evidence - and the sentence has just made it unsayable.",
    "cite": {
      "label": "Wikipedia · False dilemma",
      "url": "https://en.wikipedia.org/wiki/False_dilemma"
    },
    "summary": "Informal · Presumption fallacy: Presenting a choice between two options when more exist, so that refusing one is treated as choosing the other.",
    "og": "/og/fallacy/false-dilemma.png?v=26f9a25e",
    "definition": "Presenting a choice between two options when more exist, so that refusing one is treated as choosing the other.",
    "confusedWith": [
      {
        "term": "False equivalence",
        "slug": "false-equivalence",
        "tell": "The dilemma collapses the field to two; equivalence claims those two weigh the same.",
        "path": "/fallacies/false-equivalence/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Argument to moderation",
        "slug": "argument-to-moderation",
        "path": "/fallacies/argument-to-moderation/",
        "kind": "fallacy"
      },
      {
        "term": "Nirvana fallacy",
        "slug": "nirvana-fallacy",
        "path": "/fallacies/nirvana-fallacy/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Shibbolether",
        "slug": "shibbolether",
        "path": "/species/shibbolether/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Omnibust",
        "slug": "omnibust",
        "path": "/abilities/omnibust/",
        "kind": "ability"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Illogician",
        "slug": "illogician",
        "path": "/species/illogician/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Good cop, bad cop",
        "slug": "good-cop-bad-cop",
        "path": "/moves/good-cop-bad-cop/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Crisisglow",
        "slug": "crisisglow",
        "path": "/buffs/crisisglow/",
        "kind": "buff"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Rally",
        "slug": "rally",
        "path": "/habitats/rally/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Loaded question",
    "slug": "loaded-question",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/loaded-question.json",
    "path": "/fallacies/loaded-question/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 105,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Also the fallacy of many questions: a question that carries its conclusion in the presupposition.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Improper premise"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "The speaker wants a concession that cannot be asked for directly."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The question has an assumption in it, and every answer is an admission."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Answer the presupposition, not the question: \"there is no plan yet, so the question does not apply.\""
      }
    ],
    "voice": "The question has an assumption in it, and every answer is an admission.",
    "senses": [
      "Asking a question that presupposes the very thing under dispute, so that any direct answer concedes it.",
      "It works because a question feels like an invitation, not an assertion. Answering accepts its frame; refusing looks evasive. The frame is the argument."
    ],
    "notes": [],
    "example": "*\"Why does your plan keep raising costs?\"* There is no plan yet. Answer the question and you have agreed there is one, and that it costs more.",
    "cite": {
      "label": "Wikipedia · Loaded question",
      "url": "https://en.wikipedia.org/wiki/Loaded_question"
    },
    "summary": "Informal · Improper premise fallacy: Asking a question that presupposes the very thing under dispute, so that any direct answer concedes it.",
    "og": "/og/fallacy/loaded-question.png?v=6b44d01a",
    "definition": "Asking a question that presupposes the very thing under dispute, so that any direct answer concedes it.",
    "confusedWith": [
      {
        "term": "Circular reasoning",
        "slug": "circular-reasoning",
        "tell": "Both smuggle the conclusion in; the loaded question does it through what it asks.",
        "path": "/fallacies/circular-reasoning/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Straw man",
        "slug": "straw-man",
        "path": "/fallacies/straw-man/",
        "kind": "fallacy"
      },
      {
        "term": "Proof by assertion",
        "slug": "proof-by-assertion",
        "path": "/fallacies/proof-by-assertion/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Shibbolether",
        "slug": "shibbolether",
        "path": "/species/shibbolether/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "JAQing Off",
        "slug": "jaqing-off",
        "path": "/moves/jaqing-off/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Push poll",
        "slug": "push-poll",
        "path": "/moves/push-poll/",
        "kind": "move"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Circular reasoning",
    "slug": "circular-reasoning",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/circular-reasoning.json",
    "path": "/fallacies/circular-reasoning/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 106,
    "sort": {
      "impact": 3,
      "abuse": 2,
      "blowback": 4
    },
    "etymology": "Latin: circulus in probando, \"a circle in the proving\" - the premise and the conclusion take turns holding each other up.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Improper premise"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A conclusion is wanted and the evidence is thin."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "Follow the chain of because, and it arrives back where it started."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Write the argument as a numbered list of premises. The moment a premise repeats the conclusion, the circle is visible."
      }
    ],
    "voice": "Follow the chain of because, and it arrives back where it started.",
    "senses": [
      "Using a claim as its own support, often with an extra step so the circle is harder to see.",
      "It works because a short loop reads as an argument. Each sentence sounds like it is adding something, and the last one sounds like a conclusion because it is the last one."
    ],
    "notes": [],
    "example": "*\"The policy is sound because it is what serious people support, and serious people support it because it is sound.\"* Two sentences, one step each, no ground.",
    "cite": {
      "label": "Wikipedia · Circular reasoning",
      "url": "https://en.wikipedia.org/wiki/Circular_reasoning"
    },
    "summary": "Informal · Improper premise fallacy: Using a claim as its own support, often with an extra step so the circle is harder to see.",
    "og": "/og/fallacy/circular-reasoning.png?v=f9265a7e",
    "definition": "Using a claim as its own support, often with an extra step so the circle is harder to see.",
    "confusedWith": [
      {
        "term": "Appeal to authority",
        "slug": "appeal-to-authority",
        "tell": "The circle restates itself; the appeal to authority borrows a person to stand where the premise should be.",
        "path": "/fallacies/appeal-to-authority/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Loaded question",
        "slug": "loaded-question",
        "path": "/fallacies/loaded-question/",
        "kind": "fallacy"
      },
      {
        "term": "Proof by assertion",
        "slug": "proof-by-assertion",
        "path": "/fallacies/proof-by-assertion/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Patriotainment",
        "slug": "patriotainment",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Illogician",
        "slug": "illogician",
        "path": "/species/illogician/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Bleatkeeper",
        "slug": "bleatkeeper",
        "path": "/species/bleatkeeper/",
        "kind": "species"
      }
    ],
    "committedFrom": [
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      }
    ]
  },
  {
    "term": "Argument from ignorance",
    "slug": "argument-from-ignorance",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/argument-from-ignorance.json",
    "path": "/fallacies/argument-from-ignorance/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 107,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 4
    },
    "etymology": "Latin: argumentum ad ignorantiam - the absence of proof is offered as proof.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Relevance"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "Nobody has produced evidence either way."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The conclusion rests on what has not been found."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask who holds the burden. A claim still needs support; an absence of evidence is evidence only when the evidence would be expected."
      }
    ],
    "voice": "The conclusion rests on what has not been found.",
    "senses": [
      "Treating a claim as true because it has not been proven false, or false because it has not been proven true.",
      "It works because the burden of proof feels like a formality. Most audiences assume a claim is either established or refuted, and the sentence supplies the third option, absence, as if it settled the matter."
    ],
    "notes": [],
    "example": "*\"Nobody has proven the machines are safe.\"* Nobody has proven them unsafe either; the sentence treats the missing study as a finding.",
    "cite": {
      "label": "Wikipedia · Argument from ignorance",
      "url": "https://en.wikipedia.org/wiki/Argument_from_ignorance"
    },
    "summary": "Informal · Relevance fallacy: Treating a claim as true because it has not been proven false, or false because it has not been proven true.",
    "og": "/og/fallacy/argument-from-ignorance.png?v=66b465b1",
    "definition": "Treating a claim as true because it has not been proven false, or false because it has not been proven true.",
    "confusedWith": [
      {
        "term": "Appeal to authority",
        "slug": "appeal-to-authority",
        "tell": "Both outsource the support; ignorance to a gap, authority to a person.",
        "path": "/fallacies/appeal-to-authority/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Loaded question",
        "slug": "loaded-question",
        "path": "/fallacies/loaded-question/",
        "kind": "fallacy"
      },
      {
        "term": "Kafka trap",
        "slug": "kafka-trap",
        "path": "/fallacies/kafka-trap/",
        "kind": "fallacy"
      },
      {
        "term": "Argument from silence",
        "slug": "argument-from-silence",
        "path": "/fallacies/argument-from-silence/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Critizen",
        "slug": "critizen",
        "path": "/species/critizen/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "JAQing Off",
        "slug": "jaqing-off",
        "path": "/moves/jaqing-off/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Trust-Me-Brofessor",
        "slug": "trust-me-brofessor",
        "path": "/species/trust-me-brofessor/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Subpoenado",
        "slug": "subpoenado",
        "path": "/abilities/subpoenado/",
        "kind": "ability"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Unawares",
        "slug": "unawares",
        "path": "/moves/unawares/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Depositioning",
        "slug": "depositioning",
        "path": "/moves/depositioning/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Briefing room",
        "slug": "briefing-room",
        "path": "/habitats/briefing-room/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      }
    ]
  },
  {
    "term": "Tone policing",
    "slug": "tone-policing",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/tone-policing.json",
    "path": "/fallacies/tone-policing/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 108,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "From policing: the offence is not what was said but the manner of saying it.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A claim has landed and its content is inconvenient."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The reply is about volume, spelling, or mood rather than the sentence that was said."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Separate the manner from the claim and answer the claim. If the manner really was the problem, it can be raised after."
      }
    ],
    "voice": "The reply is about volume, spelling, or mood rather than the sentence that was said.",
    "senses": [
      "Deflecting an argument by criticising how it was delivered - too angry, too shrill, too soon.",
      "It works because tone is a real problem sometimes and a distraction every time. The complaint is unfalsifiable, so answering it costs a turn and concedes the frame."
    ],
    "notes": [],
    "example": "*\"I agree with the concern, but the way you said it lost the room.\"* The room was lost by the sentence, not the volume, and the sentence is still standing.",
    "cite": {
      "label": "Wikipedia · Tone policing",
      "url": "https://en.wikipedia.org/wiki/Tone_policing"
    },
    "summary": "Informal · Red herring fallacy: Deflecting an argument by criticising how it was delivered - too angry, too shrill, too soon.",
    "og": "/og/fallacy/tone-policing.png?v=65631942",
    "definition": "Deflecting an argument by criticising how it was delivered - too angry, too shrill, too soon.",
    "confusedWith": [
      {
        "term": "Ad hominem",
        "slug": "ad-hominem",
        "tell": "Tone policing attacks how the speaker spoke; ad hominem attacks who the speaker is.",
        "path": "/fallacies/ad-hominem/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Straw man",
        "slug": "straw-man",
        "path": "/fallacies/straw-man/",
        "kind": "fallacy"
      },
      {
        "term": "Whataboutism",
        "slug": "whataboutism",
        "path": "/fallacies/whataboutism/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Decorumancer",
        "slug": "decorumancer",
        "path": "/species/decorumancer/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Nonpology",
        "slug": "nonpology",
        "path": "/moves/nonpology/",
        "kind": "move"
      }
    ],
    "committedFrom": [
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      }
    ]
  },
  {
    "term": "Motte-and-bailey fallacy",
    "slug": "motte-and-bailey-fallacy",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/motte-and-bailey-fallacy.json",
    "path": "/fallacies/motte-and-bailey-fallacy/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 109,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 4
    },
    "etymology": "From the medieval castle: a modest motte that is easy to defend, and a rich bailey that is not.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Presumption"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "The strong version of a claim has just been contested."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The position shrinks under pressure and grows again in the next conversation."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Name both claims and ask which one is being defended. Accepting the motte does not concede the bailey."
      }
    ],
    "voice": "The position shrinks under pressure and grows again in the next conversation.",
    "senses": [
      "Advancing a strong, controversial claim, then retreating to a modest, uncontroversial one when challenged - and re-advancing the strong claim once the pressure is off.",
      "It works because the two claims are related. The retreat is sincere-sounding because the modest claim is genuinely held; the strong claim is never withdrawn, only set down."
    ],
    "notes": [],
    "example": "*\"Defund the police\"* argued, then \"we only mean reallocating the overtime budget\" defended, then argued again by Thursday.",
    "cite": {
      "label": "Wikipedia · Motte-and-bailey fallacy",
      "url": "https://en.wikipedia.org/wiki/Motte-and-bailey_fallacy"
    },
    "summary": "Informal · Presumption fallacy: Advancing a strong, controversial claim, then retreating to a modest, uncontroversial one when challenged...",
    "og": "/og/fallacy/motte-and-bailey-fallacy.png?v=5729c8ca",
    "definition": "Advancing a strong, controversial claim, then retreating to a modest, uncontroversial one when challenged - and re-advancing the strong claim once the pressure is off.",
    "confusedWith": [
      {
        "term": "Equivocation",
        "slug": "equivocation",
        "tell": "The motte switches between two claims; equivocation switches between two meanings of one word.",
        "path": "/fallacies/equivocation/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Straw man",
        "slug": "straw-man",
        "path": "/fallacies/straw-man/",
        "kind": "fallacy"
      },
      {
        "term": "Moving the goalposts",
        "slug": "moving-the-goalposts",
        "path": "/fallacies/moving-the-goalposts/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Sophistroll",
        "slug": "sophistroll",
        "path": "/species/sophistroll/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Motte hop",
        "slug": "motte-hop",
        "path": "/moves/motte-hop/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Spin room",
        "slug": "spin-room",
        "path": "/habitats/spin-room/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      }
    ]
  },
  {
    "term": "Texas sharpshooter fallacy",
    "slug": "texas-sharpshooter-fallacy",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/texas-sharpshooter-fallacy.json",
    "path": "/fallacies/texas-sharpshooter-fallacy/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 110,
    "sort": {
      "impact": 4,
      "abuse": 2,
      "blowback": 5
    },
    "etymology": "From the marksman who fires into a barn and then paints the target around the tightest cluster.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Faulty generalization"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A large dataset is available and a story is wanted."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The hypothesis was formed after the data was seen, and this is not mentioned."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what the prediction was before the data arrived, and what the same measure shows in the cases not chosen."
      }
    ],
    "voice": "The hypothesis was formed after the data was seen, and this is not mentioned.",
    "senses": [
      "Finding a pattern in data after the fact, then presenting the pattern as though it had been predicted.",
      "It works because a cluster really is a cluster. With enough data, some grouping will be tight; the fallacy is the order of operations, which nobody can see in the finished result."
    ],
    "notes": [],
    "example": "*\"Crimes cluster around these three blocks.\"* So does every address in the city, when you draw the box around three blocks.",
    "cite": {
      "label": "Wikipedia · Texas sharpshooter fallacy",
      "url": "https://en.wikipedia.org/wiki/Texas_sharpshooter_fallacy"
    },
    "summary": "Informal · Faulty generalization fallacy: Finding a pattern in data after the fact, then presenting the pattern as though it had been predicted.",
    "og": "/og/fallacy/texas-sharpshooter-fallacy.png?v=fe2c5f1b",
    "definition": "Finding a pattern in data after the fact, then presenting the pattern as though it had been predicted.",
    "confusedWith": [
      {
        "term": "Cherry picking",
        "slug": "cherry-picking",
        "tell": "The sharpshooter keeps all the data and moves the target; the cherry picker keeps the target and drops the data.",
        "path": "/fallacies/cherry-picking/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Post hoc ergo propter hoc",
        "slug": "post-hoc-ergo-propter-hoc",
        "path": "/fallacies/post-hoc-ergo-propter-hoc/",
        "kind": "fallacy"
      },
      {
        "term": "McNamara fallacy",
        "slug": "mcnamara-fallacy",
        "path": "/fallacies/mcnamara-fallacy/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Gerrythm",
        "slug": "gerrythm",
        "path": "/abilities/gerrythm/",
        "kind": "ability"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Biasographer",
        "slug": "biasographer",
        "path": "/species/biasographer/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Ricochetoric",
        "slug": "ricochetoric",
        "path": "/species/ricochetoric/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Judge shopping",
        "slug": "judge-shopping",
        "path": "/abilities/judge-shopping/",
        "kind": "ability"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      }
    ]
  },
  {
    "term": "Poisoning the well",
    "slug": "poisoning-the-well",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/poisoning-the-well.json",
    "path": "/fallacies/poisoning-the-well/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 111,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "From the siege tactic: foul the water before the argument arrives, and it never has to be fought.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "Someone is about to be heard whose account would be inconvenient."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The discrediting arrives before the claim, and usually about something the audience cannot check."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Name the move, then judge the claim on its evidence. Whatever the source did, the claim is still either true or false."
      }
    ],
    "voice": "The discrediting arrives before the claim, and usually about something the audience cannot check.",
    "senses": [
      "Discrediting a source in advance, so that anything they say afterwards is discounted before it is heard.",
      "It works because a prior doubt is hard to unhear. The audience now listens for confirmation of the warning rather than for the content, and the content is never engaged."
    ],
    "notes": [],
    "example": "*\"Before you read that report, remember who wrote it.\"* The report is unread and already dismissed; nobody has said what is wrong in it.",
    "cite": {
      "label": "Wikipedia · Poisoning the well",
      "url": "https://en.wikipedia.org/wiki/Poisoning_the_well"
    },
    "summary": "Informal · Red herring fallacy: Discrediting a source in advance, so that anything they say afterwards is discounted before it is heard.",
    "og": "/og/fallacy/poisoning-the-well.png?v=bf64c6d3",
    "definition": "Discrediting a source in advance, so that anything they say afterwards is discounted before it is heard.",
    "confusedWith": [
      {
        "term": "Ad hominem",
        "slug": "ad-hominem",
        "tell": "Poisoning the well attacks in advance and by implication; ad hominem answers something that was actually said.",
        "path": "/fallacies/ad-hominem/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Appeal to motive",
        "slug": "appeal-to-motive",
        "path": "/fallacies/appeal-to-motive/",
        "kind": "fallacy"
      },
      {
        "term": "Tu quoque",
        "slug": "tu-quoque",
        "path": "/fallacies/tu-quoque/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Ismatic",
        "slug": "ismatic",
        "path": "/species/ismatic/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Sophistroll",
        "slug": "sophistroll",
        "path": "/species/sophistroll/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Vaguebooking",
        "slug": "vaguebooking",
        "path": "/moves/vaguebooking/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Group chat",
        "slug": "group-chat",
        "path": "/habitats/group-chat/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Indictbump",
        "slug": "indictbump",
        "path": "/buffs/indictbump/",
        "kind": "buff"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Push poll",
        "slug": "push-poll",
        "path": "/moves/push-poll/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Perp walk",
        "slug": "perp-walk",
        "path": "/habitats/perp-walk/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Nut-picking",
    "slug": "nut-picking",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/nut-picking.json",
    "path": "/fallacies/nut-picking/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 112,
    "sort": {
      "impact": 3,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "From \"nut\" in the American sense: cherry picking the most extreme case and calling it the group.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Faulty generalization"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A group's worst member is easier to find than its actual position."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The reply is a screenshot of someone unrepresentative, presented as the movement's face."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask whether the case is typical, and who speaks for the group. If nobody does, the loudest member is a poor proxy."
      }
    ],
    "voice": "The reply is a screenshot of someone unrepresentative, presented as the movement's face.",
    "senses": [
      "Judging a movement by its worst adherents, or defending it by its most reasonable ones.",
      "It works because the extreme case is vivid and the movement is large. Any sizeable group contains someone who will embarrass it, so the example is always available and never representative."
    ],
    "notes": [],
    "example": "*\"Look at this comment, this is what they all think.\"* One comment, four hundred thousand readers, no survey.",
    "cite": {
      "label": "Wikipedia · Nutpicking",
      "url": "https://en.wikipedia.org/wiki/Nutpicking"
    },
    "summary": "Informal · Faulty generalization fallacy: Judging a movement by its worst adherents, or defending it by its most reasonable ones.",
    "og": "/og/fallacy/nut-picking.png?v=c4e25874",
    "definition": "Judging a movement by its worst adherents, or defending it by its most reasonable ones.",
    "confusedWith": [
      {
        "term": "Cherry picking",
        "slug": "cherry-picking",
        "tell": "Nut-picking is cherry picking where the cherries are people, chosen for being the worst available.",
        "path": "/fallacies/cherry-picking/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Hasty generalization",
        "slug": "hasty-generalization",
        "path": "/fallacies/hasty-generalization/",
        "kind": "fallacy"
      },
      {
        "term": "Texas sharpshooter fallacy",
        "slug": "texas-sharpshooter-fallacy",
        "path": "/fallacies/texas-sharpshooter-fallacy/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Biasographer",
        "slug": "biasographer",
        "path": "/species/biasographer/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Gallopologist",
        "slug": "gallopologist",
        "path": "/species/gallopologist/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      }
    ]
  },
  {
    "term": "Sealioning",
    "slug": "sealioning",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/sealioning.json",
    "path": "/fallacies/sealioning/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 113,
    "sort": {
      "impact": 3,
      "abuse": 3,
      "blowback": 1
    },
    "etymology": "From the webcomic: a sea lion follows you home, politely demanding that you justify yourself, forever.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Relevance"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "Someone has made a point and stopped engaging."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "A polite question arrives, then another, each one requiring homework, none of them answering anything."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Name the pattern, not the message: state that the questions are endless and invite one. Answering the tenth is what keeps it going."
      }
    ],
    "voice": "A polite question arrives, then another, each one requiring homework, none of them answering anything.",
    "senses": [
      "Demanding endless evidence and civility from an opponent while offering none, so the exchange becomes the punishment.",
      "It works because every single request is reasonable. Only the sequence is the tactic, and a sequence is invisible in any one message - which is why it is so hard to call out without looking rude."
    ],
    "notes": [],
    "example": "*\"I am just asking for a source. And for the methodology. And for the raw data. And for your credentials.\"* Four polite requests, one derailed argument.",
    "cite": {
      "label": "Wikipedia · Sealioning",
      "url": "https://en.wikipedia.org/wiki/Sealioning"
    },
    "summary": "Informal · Relevance fallacy: Demanding endless evidence and civility from an opponent while offering none, so the exchange becomes the punishment.",
    "og": "/og/fallacy/sealioning.png?v=9f45f01c",
    "definition": "Demanding endless evidence and civility from an opponent while offering none, so the exchange becomes the punishment.",
    "confusedWith": [
      {
        "term": "Shifting the burden of proof",
        "slug": "shifting-the-burden-of-proof",
        "tell": "The shift hands over the burden once; sealioning hands it over indefinitely, one request at a time.",
        "path": "/fallacies/shifting-the-burden-of-proof/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Loaded question",
        "slug": "loaded-question",
        "path": "/fallacies/loaded-question/",
        "kind": "fallacy"
      },
      {
        "term": "Argument from ignorance",
        "slug": "argument-from-ignorance",
        "path": "/fallacies/argument-from-ignorance/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Sophistroll",
        "slug": "sophistroll",
        "path": "/species/sophistroll/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "JAQing Off",
        "slug": "jaqing-off",
        "path": "/moves/jaqing-off/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      }
    ]
  },
  {
    "term": "Kafka trap",
    "slug": "kafka-trap",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/kafka-trap.json",
    "path": "/fallacies/kafka-trap/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 114,
    "sort": {
      "impact": 5,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Named for Kafka's The Trial: the accusation is the process, and the defence is the evidence.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Presumption"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "An accusation has been made that nobody could disprove, and the accused denies it."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The denial is entered as proof. A second denial is entered as proof of the first."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what evidence would count as innocence, and refuse to move until somebody names one. A charge with no acquittal condition is not a charge; it is a status."
      }
    ],
    "voice": "The denial is entered as proof. A second denial is entered as proof of the first.",
    "senses": [
      "The structure in which denial is treated as confirmation: you are guilty, and your objection is what a guilty person would say.",
      "It works because the test is unfalsifiable by design. Any response - silence, anger, calm, evidence - can be read as consistent with guilt, so the accusation can never be closed and never has to be proved."
    ],
    "notes": [],
    "example": "\"He denied it, which is exactly what someone with something to hide would do.\"",
    "cite": {
      "label": "Unstrange Mind · Kafka trap",
      "url": "https://unstrangemind.com/kafka-trap/"
    },
    "summary": "Informal · Presumption fallacy: The structure in which denial is treated as confirmation: you are guilty, and your objection is what a guilty person would...",
    "og": "/og/fallacy/kafka-trap.png?v=97226f03",
    "definition": "The structure in which denial is treated as confirmation: you are guilty, and your objection is what a guilty person would say.",
    "confusedWith": [
      {
        "term": "Argument from ignorance",
        "slug": "argument-from-ignorance",
        "tell": "The argument from ignorance says the claim has not been proved; the Kafka trap says the denial proves it.",
        "path": "/fallacies/argument-from-ignorance/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Poisoning the well",
        "slug": "poisoning-the-well",
        "path": "/fallacies/poisoning-the-well/",
        "kind": "fallacy"
      },
      {
        "term": "Thought-terminating cliché",
        "slug": "thought-terminating-cliche",
        "path": "/fallacies/thought-terminating-cliche/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Ismatic",
        "slug": "ismatic",
        "path": "/species/ismatic/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Martyrholic",
        "slug": "martyrholic",
        "path": "/species/martyrholic/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Plutomartyr",
        "slug": "plutomartyr",
        "path": "/species/plutomartyr/",
        "kind": "species"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Bulverism",
    "slug": "bulverism",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/bulverism.json",
    "path": "/fallacies/bulverism/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 115,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Coined by C. S. Lewis in 1941: the habit of assuming a person is wrong and then explaining, at leisure, why they came to be so wrong.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "An argument has been made, and its psychology is easier to discuss than its evidence."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The reply explains why you believe it before establishing that it is false. The cause of the belief is offered in place of the truth of it."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the refutation first and the diagnosis second. A belief can have an unflattering cause and still be correct, so the cause is not the answer."
      }
    ],
    "voice": "The reply explains why you believe it before establishing that it is false. The cause of the belief is offered in place of the truth of it.",
    "senses": [
      "Refuting an argument by explaining why the person holds it: their class, their income, their resentments, their reading list.",
      "It works because causes are always available and usually unflattering. Any position can be given a psychology, and a psychology is much easier to produce than a counter-argument."
    ],
    "notes": [],
    "example": "*\"Of course he thinks the zoning reform is fine - he bought his house in 1998.\"* The reform is still on the table.",
    "cite": {
      "label": "Wikipedia · Bulverism",
      "url": "https://en.wikipedia.org/wiki/Bulverism"
    },
    "summary": "Informal · Red herring fallacy: Refuting an argument by explaining why the person holds it: their class, their income, their resentments, their reading list.",
    "og": "/og/fallacy/bulverism.png?v=a690dad4",
    "definition": "Refuting an argument by explaining why the person holds it: their class, their income, their resentments, their reading list.",
    "confusedWith": [
      {
        "term": "Ad hominem",
        "slug": "ad-hominem",
        "tell": "Ad hominem attacks the arguer; Bulverism explains the arguer and treats the explanation as the refutation.",
        "path": "/fallacies/ad-hominem/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Appeal to motive",
        "slug": "appeal-to-motive",
        "path": "/fallacies/appeal-to-motive/",
        "kind": "fallacy"
      },
      {
        "term": "Poisoning the well",
        "slug": "poisoning-the-well",
        "path": "/fallacies/poisoning-the-well/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Ismatic",
        "slug": "ismatic",
        "path": "/species/ismatic/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Shibbolether",
        "slug": "shibbolether",
        "path": "/species/shibbolether/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Biasographer",
        "slug": "biasographer",
        "path": "/species/biasographer/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Capitulectual",
        "slug": "capitulectual",
        "path": "/species/capitulectual/",
        "kind": "species"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      }
    ]
  },
  {
    "term": "Nirvana fallacy",
    "slug": "nirvana-fallacy",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/nirvana-fallacy.json",
    "path": "/fallacies/nirvana-fallacy/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 116,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "English, from the Buddhist state of perfect peace: the comparison of a real proposal with an unreal alternative.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Presumption"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A policy has been proposed that would improve something, and somebody has found a flaw in it."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The objection is measured against perfection and the status quo is measured against nothing. \"It won't fix everything\" is offered as a reason to do nothing."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what happens without it, and compare the two. A proposal is not competing with an ideal; it is competing with the world it would replace."
      }
    ],
    "voice": "The objection is measured against perfection and the status quo is measured against nothing. \"It won't fix everything\" is offered as a reason to do nothing.",
    "senses": [
      "Rejecting a measure because it is imperfect, while treating the present arrangement as though it had no cost.",
      "It works because the status quo is the invisible baseline. Nobody has to defend the current waiting list, the current price, or the current number of deaths - so any reform carries the burden of proof and the alternative carries none."
    ],
    "notes": [],
    "example": "*\"The bill only covers half the uninsured, so it doesn't really solve the problem.\"* Half the uninsured is the comparison, not the bill.",
    "cite": {
      "label": "Wikipedia · Nirvana fallacy",
      "url": "https://en.wikipedia.org/wiki/Nirvana_fallacy"
    },
    "summary": "Informal · Presumption fallacy: Rejecting a measure because it is imperfect, while treating the present arrangement as though it had no cost.",
    "og": "/og/fallacy/nirvana-fallacy.png?v=4c603324",
    "definition": "Rejecting a measure because it is imperfect, while treating the present arrangement as though it had no cost.",
    "confusedWith": [
      {
        "term": "False dilemma",
        "slug": "false-dilemma",
        "tell": "The false dilemma offers two options and hides a third; the Nirvana fallacy offers two and makes one of them perfect.",
        "path": "/fallacies/false-dilemma/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Appeal to the stone",
        "slug": "appeal-to-the-stone",
        "path": "/fallacies/appeal-to-the-stone/",
        "kind": "fallacy"
      },
      {
        "term": "Argument to moderation",
        "slug": "argument-to-moderation",
        "path": "/fallacies/argument-to-moderation/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Capitulectual",
        "slug": "capitulectual",
        "path": "/species/capitulectual/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "School board meeting",
        "slug": "school-board-meeting",
        "path": "/habitats/school-board-meeting/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Plutomartyr",
        "slug": "plutomartyr",
        "path": "/species/plutomartyr/",
        "kind": "species"
      }
    ],
    "committedFrom": [
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Base rate fallacy",
    "slug": "base-rate-fallacy",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/base-rate-fallacy.json",
    "path": "/fallacies/base-rate-fallacy/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 117,
    "sort": {
      "impact": 5,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "From the statistical base rate: how common a thing is before you know anything else about the particular case.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Statistical"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A vivid case is on the table and the question of how common it is has not been asked."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The number of incidents is quoted and the population is not. The story is true, the inference from it is not, and nobody multiplies."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask out of how many, and what the rate was before. A rise from two to four is a doubling and it is also two people."
      }
    ],
    "voice": "The number of incidents is quoted and the population is not. The story is true, the inference from it is not, and nobody multiplies.",
    "senses": [
      "Judging the frequency of an event by the salience of one instance, or by a test result, while ignoring how rare the event was to begin with.",
      "It works because the vivid case is the one that reaches you. Selection decides what you see, so the sample in your head is not the sample in the world - and the denominator is the part of the story that never travels."
    ],
    "notes": [],
    "example": "*\"Three of them in one month.\"* Three out of how many, in a city of how many, against a five-year average of what?",
    "cite": {
      "label": "Wikipedia · Base rate fallacy",
      "url": "https://en.wikipedia.org/wiki/Base_rate_fallacy"
    },
    "summary": "Informal · Statistical fallacy: Judging the frequency of an event by the salience of one instance, or by a test result, while ignoring how rare the event...",
    "og": "/og/fallacy/base-rate-fallacy.png?v=7c5eda20",
    "definition": "Judging the frequency of an event by the salience of one instance, or by a test result, while ignoring how rare the event was to begin with.",
    "confusedWith": [
      {
        "term": "Anecdotal evidence",
        "slug": "anecdotal-evidence",
        "tell": "Anecdotal evidence argues from one case; the base rate fallacy argues from one case while a rate sits unread beside it.",
        "path": "/fallacies/anecdotal-evidence/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Survivorship bias",
        "slug": "survivorship-bias",
        "path": "/fallacies/survivorship-bias/",
        "kind": "fallacy"
      },
      {
        "term": "Hasty generalization",
        "slug": "hasty-generalization",
        "path": "/fallacies/hasty-generalization/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Xenophobricator",
        "slug": "xenophobricator",
        "path": "/species/xenophobricator/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Algodemic",
        "slug": "algodemic",
        "path": "/species/algodemic/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "The Feed",
        "slug": "the-feed",
        "path": "/habitats/the-feed/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Appeal to force",
    "slug": "appeal-to-force",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/appeal-to-force.json",
    "path": "/fallacies/appeal-to-force/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 118,
    "sort": {
      "impact": 5,
      "abuse": 5,
      "blowback": 4
    },
    "etymology": "Latin: argumentum ad baculum, the argument to the stick - the reason offered with the implication of what happens if it is refused.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "An argument is being lost, and the person losing it has something the other person needs."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The conclusion arrives with a consequence attached: the funding, the permit, the job, the invitation, the quiet life."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Name the consequence out loud and separate it from the reason. A conclusion does not become true because disagreeing with it is expensive."
      }
    ],
    "voice": "The conclusion arrives with a consequence attached: the funding, the permit, the job, the invitation, the quiet life.",
    "senses": [
      "Persuasion by threat: the merits are not addressed because the cost of dissent has already been made clear.",
      "It works because it does not need to be stated. A reminder of who signs the contract is cheaper than an argument and much harder to complain about - and the person who complains has just demonstrated that they understood it."
    ],
    "notes": [],
    "example": "*\"I'd think carefully about how this looks for the department.\"* The policy was not discussed again.",
    "cite": {
      "label": "Wikipedia · Appeal to force",
      "url": "https://en.wikipedia.org/wiki/Appeal_to_force"
    },
    "summary": "Informal · Red herring fallacy: Persuasion by threat: the merits are not addressed because the cost of dissent has already been made clear.",
    "og": "/og/fallacy/appeal-to-force.png?v=bf8ddb91",
    "definition": "Persuasion by threat: the merits are not addressed because the cost of dissent has already been made clear.",
    "confusedWith": [
      {
        "term": "Appeal to fear",
        "slug": "appeal-to-fear",
        "tell": "Appeal to fear sells a threat to the audience; the appeal to force applies a threat to the person in the room.",
        "path": "/fallacies/appeal-to-fear/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Heckler's veto",
        "slug": "hecklers-veto",
        "path": "/moves/hecklers-veto/",
        "kind": "move"
      },
      {
        "term": "Appeal to consequences",
        "slug": "appeal-to-consequences",
        "path": "/fallacies/appeal-to-consequences/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Sabotriot",
        "slug": "sabotriot",
        "path": "/species/sabotriot/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Heckler's veto",
        "slug": "hecklers-veto",
        "path": "/moves/hecklers-veto/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Rally",
        "slug": "rally",
        "path": "/habitats/rally/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      }
    ]
  },
  {
    "term": "The fallacy fallacy",
    "slug": "the-fallacy-fallacy",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/the-fallacy-fallacy.json",
    "path": "/fallacies/the-fallacy-fallacy/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 119,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "English, from the informal-logic literature: the mistake of thinking that a bad argument makes a false conclusion.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Presumption"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "An argument has been shown to contain a named fallacy, and the conclusion is being discarded on that basis."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The fallacy is named with confidence and the conclusion is never examined. \"That's a slippery slope\" ends the discussion about the slope."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Separate the argument from the claim, then test the claim on its own. A conclusion can be true and badly defended, and a named fallacy is not a refutation."
      }
    ],
    "voice": "The fallacy is named with confidence and the conclusion is never examined. \"That's a slippery slope\" ends the discussion about the slope.",
    "senses": [
      "Concluding that a claim is false because the argument offered for it is invalid.",
      "It works because naming a fallacy is cheap and sounds decisive. The name does the work of an argument while leaving the actual question exactly where it was - which is why it is popular with people who want to win without reading."
    ],
    "notes": [],
    "example": "*\"That's an appeal to authority, so the study doesn't count.\"* The study is still a study.",
    "cite": {
      "label": "Wikipedia · Fallacy fallacy",
      "url": "https://en.wikipedia.org/wiki/Fallacy_fallacy"
    },
    "summary": "Informal · Presumption fallacy: Concluding that a claim is false because the argument offered for it is invalid.",
    "og": "/og/fallacy/the-fallacy-fallacy.png?v=df832cc8",
    "definition": "Concluding that a claim is false because the argument offered for it is invalid.",
    "confusedWith": [
      {
        "term": "Straw man",
        "slug": "straw-man",
        "tell": "The straw man misrepresents the argument; the fallacy fallacy accepts the argument as given and then discards the conclusion with it.",
        "path": "/fallacies/straw-man/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Ad hominem",
        "slug": "ad-hominem",
        "path": "/fallacies/ad-hominem/",
        "kind": "fallacy"
      },
      {
        "term": "Thought-terminating cliché",
        "slug": "thought-terminating-cliche",
        "path": "/fallacies/thought-terminating-cliche/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Sophistroll",
        "slug": "sophistroll",
        "path": "/species/sophistroll/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Illogician",
        "slug": "illogician",
        "path": "/species/illogician/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      }
    ]
  },
  {
    "term": "McNamara fallacy",
    "slug": "mcnamara-fallacy",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/mcnamara-fallacy.json",
    "path": "/fallacies/mcnamara-fallacy/",
    "chapter": "bad-faith-debate",
    "chapterRoman": "II",
    "chapterTitle": "Bad-Faith Debate & Epistemic Breakdown",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 120,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 2
    },
    "etymology": "Named for Robert McNamara's defence metrics: body counts offered as the measure of a war the counts could not describe.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Statistical"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A thing has to be judged, and only part of it can be counted."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The measurable part is reported to two decimal places and the unmeasured part is called anecdote. The dashboard is complete and the picture is missing."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what the metric leaves out, and who decided it was the metric. A number is a decision about what counts, made before the counting starts."
      }
    ],
    "voice": "The measurable part is reported to two decimal places and the unmeasured part is called anecdote. The dashboard is complete and the picture is missing.",
    "senses": [
      "Treating what can be measured as what matters: the waiting time is measured, the diagnosis is not; the arrest is counted, the charge is not.",
      "It works because numbers are auditable and judgements are not. A figure can be defended line by line, so the institution reports the figure - and the thing that could not be counted slowly stops being the thing that is managed."
    ],
    "notes": [],
    "example": "*\"Response times are down 12%.\"* The response is faster and the ambulance no longer comes.",
    "cite": {
      "label": "Wikipedia · McNamara fallacy",
      "url": "https://en.wikipedia.org/wiki/McNamara_fallacy"
    },
    "summary": "Informal · Statistical fallacy: Treating what can be measured as what matters: the waiting time is measured, the diagnosis is not; the arrest is counted...",
    "og": "/og/fallacy/mcnamara-fallacy.png?v=db4c22fe",
    "definition": "Treating what can be measured as what matters: the waiting time is measured, the diagnosis is not; the arrest is counted, the charge is not.",
    "confusedWith": [
      {
        "term": "Texas sharpshooter fallacy",
        "slug": "texas-sharpshooter-fallacy",
        "tell": "The sharpshooter picks the target after the shot; the McNamara fallacy picks the target because it is the one that can be scored.",
        "path": "/fallacies/texas-sharpshooter-fallacy/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Survivorship bias",
        "slug": "survivorship-bias",
        "path": "/fallacies/survivorship-bias/",
        "kind": "fallacy"
      },
      {
        "term": "Appeal to authority",
        "slug": "appeal-to-authority",
        "path": "/fallacies/appeal-to-authority/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "School board meeting",
        "slug": "school-board-meeting",
        "path": "/habitats/school-board-meeting/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Algodemic",
        "slug": "algodemic",
        "path": "/species/algodemic/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Slopagandist",
        "slug": "slopagandist",
        "path": "/species/slopagandist/",
        "kind": "species"
      }
    ],
    "committedFrom": [
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Hypocontortionist",
    "slug": "hypocontortionist",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/hypocontortionist.json",
    "path": "/species/hypocontortionist/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": "/ˌhɪp.oʊ.kənˈtɔːr.ʃən.ɪst/",
    "position": 1,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 4
    },
    "etymology": "Blend of \"hypocrite\" + \"contortionist\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A principle the speaker has just been caught applying to somebody else."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"That was different.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Principles that bend at the wallet",
          "Public austerity, private indulgence",
          "Repents only after the photo"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what the difference is, and who it protects. The contortion only shows when the same rule is read twice."
      }
    ],
    "voice": "\"That was different.\"",
    "senses": [
      "The pattern of holding a principle against opponents and releasing it for allies, with the release performed in public and never mentioned again.",
      "It works because most principles are asserted rather than written down, so the exemption never has to be argued - only survived. The tell is not the reversal but the speed."
    ],
    "notes": [],
    "example": "\"Years of demanding the strictest reading of the rules, then one afternoon of calling the plainest violation 'obviously a joke' - the **hypocontortionist** keeps two standards in the same drawer and hopes nobody opens it.\"",
    "cite": null,
    "summary": "The pattern of holding a principle against opponents and releasing it for allies, with the release performed in public and never mentioned again.",
    "og": "/og/species/hypocontortionist.png?v=9c059485",
    "definition": "The pattern of holding a principle against opponents and releasing it for allies, with the release performed in public and never mentioned again.",
    "confusedWith": [
      {
        "term": "Martyrholic",
        "slug": "martyrholic",
        "tell": "The hypocontortionist bends the principle; the martyrholic weeps about being judged for it.",
        "path": "/species/martyrholic/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Bootcurious",
        "slug": "bootcurious",
        "path": "/buffs/bootcurious/",
        "kind": "buff"
      },
      {
        "term": "Crookmaxxing",
        "slug": "crookmaxxing",
        "path": "/moves/crookmaxxing/",
        "kind": "move"
      },
      {
        "term": "Capitulectual",
        "slug": "capitulectual",
        "path": "/species/capitulectual/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Special pleading",
        "slug": "special-pleading",
        "path": "/fallacies/special-pleading/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Two wrongs make a right",
        "slug": "two-wrongs-make-a-right",
        "path": "/fallacies/two-wrongs-make-a-right/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Tu quoque",
        "slug": "tu-quoque",
        "path": "/fallacies/tu-quoque/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "No true Scotsman",
        "slug": "no-true-scotsman",
        "path": "/fallacies/no-true-scotsman/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Creeping normality",
        "slug": "creeping-normality",
        "path": "/fallacies/creeping-normality/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Good ol' boys club",
        "slug": "good-ol-boys-club",
        "path": "/habitats/good-ol-boys-club/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The archivist",
        "slug": "the-archivist",
        "path": "/keystones/the-archivist/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Mythstorian",
    "slug": "mythstorian",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/mythstorian.json",
    "path": "/species/mythstorian/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": "/ˈmɪθˌstɔːr.i.ən/",
    "position": 2,
    "sort": {
      "impact": 5,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "Blend of \"myth\" + \"historian\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A policy argument that has just been moved from the present into a golden age."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"In my day -\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Nostalgic for a decade it cannot date",
          "Sanitized, never sourced",
          "Confuses a monument with a record"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the year, the statute, and the source. Nostalgia cannot survive a date."
      }
    ],
    "voice": "\"In my day -\"",
    "senses": [
      "The pattern of moving an argument out of the present and into a golden age: the policy defended by a past that did not happen.",
      "It works because nostalgia is unfalsifiable by default - nobody was there - until somebody produces the year, the statute, and the source."
    ],
    "notes": [],
    "example": "\"Ban the primary documents, and describe the past as a peaceful utopia without systemic injustice: the **mythstorian** moves the argument to a golden age that cannot be checked.\"",
    "cite": null,
    "summary": "The pattern of moving an argument out of the present and into a golden age: the policy defended by a past that did not happen.",
    "og": "/og/species/mythstorian.png?v=58ebe3fa",
    "definition": "The pattern of moving an argument out of the present and into a golden age: the policy defended by a past that did not happen.",
    "confusedWith": [
      {
        "term": "Algodemic",
        "slug": "algodemic",
        "tell": "The mythstorian invents the past; the algodemic invents the study of it.",
        "path": "/species/algodemic/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Playtriot",
        "slug": "playtriot",
        "path": "/species/playtriot/",
        "kind": "species"
      },
      {
        "term": "Biasographer",
        "slug": "biasographer",
        "path": "/species/biasographer/",
        "kind": "species"
      },
      {
        "term": "Bleatkeeper",
        "slug": "bleatkeeper",
        "path": "/species/bleatkeeper/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Cherry picking",
        "slug": "cherry-picking",
        "path": "/fallacies/cherry-picking/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Post hoc ergo propter hoc",
        "slug": "post-hoc-ergo-propter-hoc",
        "path": "/fallacies/post-hoc-ergo-propter-hoc/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "False attribution",
        "slug": "false-attribution",
        "path": "/fallacies/false-attribution/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to nature",
        "slug": "appeal-to-nature",
        "path": "/fallacies/appeal-to-nature/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Patriotainment",
        "slug": "patriotainment",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The archivist",
        "slug": "the-archivist",
        "path": "/keystones/the-archivist/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Bootcurious",
    "slug": "bootcurious",
    "kind": "buff",
    "kindLabel": "Buff",
    "source": "data/entries/buffs/bootcurious.json",
    "path": "/buffs/bootcurious/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun / adjective",
    "ipa": "/ˈbuːtˌkjʊər.i.əs/",
    "position": 3,
    "sort": {
      "impact": 3,
      "abuse": 3,
      "blowback": 4
    },
    "etymology": "Blend of \"bootlicker\" + \"curious\"",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Excuses any contradiction for the length of one news cycle, and relabels deference as independence."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "\"I'm socially liberal, but -\" arrives before the argument does. Reads exactly one newsletter, and finds the boot reasonable."
      },
      {
        "key": "expires",
        "label": "Expires",
        "type": "text",
        "value": "The next story that forces a choice between the strongman and the neighbour - usually within a month, rarely at a ballot."
      }
    ],
    "voice": "\"I'm socially liberal, but -\" arrives before the argument does. Reads exactly one newsletter, and finds the boot reasonable.",
    "senses": [
      "The condition of finding authoritarianism interesting rather than alarming: the strongman interview watched twice, the emergency powers explained as efficiency, the banned book ordered \"for research\".",
      "It works because curiosity is the one enthusiasm nobody can object to - the bootcurious are only ever looking, and looking never has to become agreement."
    ],
    "notes": [],
    "example": "\"For someone who claims to hate government overreach, he sure acts **bootcurious** every time a strongman threatens to jail political rivals or crush protests.\"",
    "cite": null,
    "summary": "The condition of finding authoritarianism interesting rather than alarming: the strongman interview watched twice, the emergency powers explained...",
    "og": "/og/buff/bootcurious.png?v=53dab681",
    "definition": "The condition of finding authoritarianism interesting rather than alarming: the strongman interview watched twice, the emergency powers explained as efficiency, the banned book ordered \"for research\".",
    "confusedWith": [
      {
        "term": "Capitulectual",
        "slug": "capitulectual",
        "tell": "The capitulectual concedes out loud; the bootcurious one concedes in advance and calls it independence.",
        "path": "/species/capitulectual/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "LARPtarian",
        "slug": "larptarian",
        "path": "/species/larptarian/",
        "kind": "species"
      },
      {
        "term": "Hypocontortionist",
        "slug": "hypocontortionist",
        "path": "/species/hypocontortionist/",
        "kind": "species"
      },
      {
        "term": "Sabotriot",
        "slug": "sabotriot",
        "path": "/species/sabotriot/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Special pleading",
        "slug": "special-pleading",
        "path": "/fallacies/special-pleading/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to authority",
        "slug": "appeal-to-authority",
        "path": "/fallacies/appeal-to-authority/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Shifting the burden of proof",
        "slug": "shifting-the-burden-of-proof",
        "path": "/fallacies/shifting-the-burden-of-proof/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argument from silence",
        "slug": "argument-from-silence",
        "path": "/fallacies/argument-from-silence/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The transcript",
        "slug": "the-transcript",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Crookmaxxing",
    "slug": "crookmaxxing",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/crookmaxxing.json",
    "path": "/moves/crookmaxxing/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun / verb",
    "ipa": "/ˈkrʊkˌmæk.sɪŋ/",
    "position": 4,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 5
    },
    "etymology": "Blend of \"crook\" + \"-maxxing\"",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "An audit, a filing deadline, or a reporter holding the receipts - the moment the paperwork becomes the story."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "Blatant, unbothered, on the record: \"It's not illegal,\" delivered as a defence rather than a confession, while the same accusation is levelled at whoever is closest."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Price it in public - name the number, the hour, the invoice. Crookmaxxing runs on the cost staying abstract."
      }
    ],
    "voice": "Blatant, unbothered, on the record: \"It's not illegal,\" delivered as a defence rather than a confession, while the same accusation is levelled at whoever is closest.",
    "senses": [
      "The move of doing the thing in the open while accusing the other side of it: the family contract announced at a press conference, the token launch plugged from the podium, the indictment called a witch hunt in the week it lands.",
      "It works because an accusation is louder than a filing and it arrives first - by the time the receipts are public, the audience has already attached the crime to the other side, and every denial sounds like the denial the other side made."
    ],
    "notes": [],
    "example": "\"Using a public office to sell sketchy crypto tokens while screaming that your opponents are running a criminal syndicate is peak **crookmaxxing**.\"",
    "cite": null,
    "summary": "The move of doing the thing in the open while accusing the other side of it: the family contract announced at a press conference, the token launch...",
    "og": "/og/move/crookmaxxing.png?v=90230580",
    "definition": "The move of doing the thing in the open while accusing the other side of it: the family contract announced at a press conference, the token launch plugged from the podium, the indictment called a witch hunt in the week it lands.",
    "confusedWith": [
      {
        "term": "Critizen",
        "slug": "critizen",
        "tell": "The critizen believes the law does not apply; the crookmaxxer knows it does and prices it in.",
        "path": "/species/critizen/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Hypocontortionist",
        "slug": "hypocontortionist",
        "path": "/species/hypocontortionist/",
        "kind": "species"
      },
      {
        "term": "Angrineer",
        "slug": "angrineer",
        "path": "/species/angrineer/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Two wrongs make a right",
        "slug": "two-wrongs-make-a-right",
        "path": "/fallacies/two-wrongs-make-a-right/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Whataboutism",
        "slug": "whataboutism",
        "path": "/fallacies/whataboutism/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Rubber chicken circuit",
        "slug": "rubber-chicken-circuit",
        "path": "/habitats/rubber-chicken-circuit/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Records request",
        "slug": "records-request",
        "path": "/remedies/records-request/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Capitulectual",
    "slug": "capitulectual",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/capitulectual.json",
    "path": "/species/capitulectual/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": "/kəˌpɪtʃ.uˈlɛk.tʃu.əl/",
    "position": 5,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "Blend of \"capitulate\" + \"intellectual\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "An atrocity that has just happened, and a column that is due on Friday."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"We have to understand both sides.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Surrenders before the argument",
          "Prefaces every concession",
          "Finds symmetry where there is none"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what would be too far. An analysis that cannot name a limit is not analysis; it is a mood with footnotes."
      }
    ],
    "voice": "\"We have to understand both sides.\"",
    "senses": [
      "The pattern of conceding in advance: the hedge, the pre-apology, the retreat published as realism before the fight was joined.",
      "It works because the concession is rewarded as seriousness, so the speaker is thanked for arriving early at the conclusion that power wanted."
    ],
    "notes": [],
    "example": "\"The order hadn't been signed yet and the **capitulectual** already had a column explaining why resistance would be 'counterproductive' and 'unserious.'\"",
    "cite": null,
    "summary": "The pattern of conceding in advance: the hedge, the pre-apology, the retreat published as realism before the fight was joined.",
    "og": "/og/species/capitulectual.png?v=8b07ce46",
    "definition": "The pattern of conceding in advance: the hedge, the pre-apology, the retreat published as realism before the fight was joined.",
    "confusedWith": [
      {
        "term": "Equivangelist",
        "slug": "equivangelist",
        "tell": "The same surrender: the equivangelist frames it as fairness, the capitulectual as maturity.",
        "path": "/species/equivangelist/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Bootcurious",
        "slug": "bootcurious",
        "path": "/buffs/bootcurious/",
        "kind": "buff"
      },
      {
        "term": "Hypocontortionist",
        "slug": "hypocontortionist",
        "path": "/species/hypocontortionist/",
        "kind": "species"
      },
      {
        "term": "Decorumancer",
        "slug": "decorumancer",
        "path": "/species/decorumancer/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argument to moderation",
        "slug": "argument-to-moderation",
        "path": "/fallacies/argument-to-moderation/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "False equivalence",
        "slug": "false-equivalence",
        "path": "/fallacies/false-equivalence/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "False balance",
        "slug": "false-balance",
        "path": "/fallacies/false-balance/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Bulverism",
        "slug": "bulverism",
        "path": "/fallacies/bulverism/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Nirvana fallacy",
        "slug": "nirvana-fallacy",
        "path": "/fallacies/nirvana-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Shifting baseline",
        "slug": "shifting-baseline",
        "path": "/fallacies/shifting-baseline/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Spin room",
        "slug": "spin-room",
        "path": "/habitats/spin-room/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The written reason",
        "slug": "the-written-reason",
        "path": "/remedies/the-written-reason/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Subpoenado",
    "slug": "subpoenado",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/subpoenado.json",
    "path": "/abilities/subpoenado/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": "/səbˈpiː.nɑː.dəʊ/",
    "position": 6,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 4
    },
    "etymology": "Blend of \"subpoena\" + \"tornado\"",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Summons the truth with enormous force, spins for a news cycle, and sets down in an empty field."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "Any committee with a gavel, a camera, and a calendar that ends before the hearing does."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "A deadline that outlives the coverage, or a witness who answers in writing and publishes it."
      }
    ],
    "voice": "Summons the truth with enormous force, spins for a news cycle, and sets down in an empty field.",
    "senses": [
      "The oversight power of a legislative body to compel testimony and documents - a real capability that becomes theatre the moment the summons is timed for the cameras rather than the calendar.",
      "It works because a subpoena looks like accountability from a distance. The audience sees the summons and stops watching, the witness sees the clock and runs it out, and the file closes when the cycle does rather than when the question is answered."
    ],
    "notes": [],
    "example": "\"Three **subpoenados** in one month, each announced with a graphic, none of them producing a report - and the base counted it as three wins.\"",
    "cite": {
      "label": "Wikipedia · Subpoena",
      "url": "https://en.wikipedia.org/wiki/Subpoena"
    },
    "summary": "The oversight power of a legislative body to compel testimony and documents - a real capability that becomes theatre the moment the summons...",
    "og": "/og/ability/subpoenado.png?v=2f3b4566",
    "definition": "The oversight power of a legislative body to compel testimony and documents - a real capability that becomes theatre the moment the summons is timed for the cameras rather than the calendar.",
    "confusedWith": [
      {
        "term": "Cronycle",
        "slug": "cronycle",
        "tell": "The subpoenado investigates the enemy; the cronycle installs the friend. Same gavel, opposite direction.",
        "path": "/abilities/cronycle/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Omnibust",
        "slug": "omnibust",
        "path": "/abilities/omnibust/",
        "kind": "ability"
      },
      {
        "term": "Filibluster",
        "slug": "filibluster",
        "path": "/abilities/filibluster/",
        "kind": "ability"
      },
      {
        "term": "Plead the Fifth",
        "slug": "plead-the-fifth",
        "path": "/moves/plead-the-fifth/",
        "kind": "move"
      },
      {
        "term": "Depositioning",
        "slug": "depositioning",
        "path": "/moves/depositioning/",
        "kind": "move"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argument from ignorance",
        "slug": "argument-from-ignorance",
        "path": "/fallacies/argument-from-ignorance/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Shifting the burden of proof",
        "slug": "shifting-the-burden-of-proof",
        "path": "/fallacies/shifting-the-burden-of-proof/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The transcript",
        "slug": "the-transcript",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Cronycle",
    "slug": "cronycle",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/cronycle.json",
    "path": "/abilities/cronycle/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": "/ˈkrəʊ.nɪ.kəl/",
    "position": 7,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 4
    },
    "etymology": "Blend of \"crony\" + \"cycle\" - and a chronicle is what it writes over the machinery",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Converts a hiring freeze into a family reunion."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "An incoming administration with a spreadsheet, a schedule, and a legal opinion about the schedule."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "A civil-service rule with a spine, or a senate that reads resumes instead of counting them."
      }
    ],
    "voice": "Converts a hiring freeze into a family reunion.",
    "senses": [
      "The capability of an administration to replace the people who run the machinery with the people who donated to it - not by firing anyone, but by reclassifying the jobs until loyalty is a qualification.",
      "It works because the machinery is invisible. Nobody votes on a personnel schedule, so a government can be rebuilt in a year and no headline has to say so; the effect surfaces later, as a service that quietly stops answering."
    ],
    "notes": [],
    "example": "\"The agency's new senior advisers were the donor list with titles, and the **cronycle** had finished before the ethics waiver was filed.\"",
    "cite": null,
    "summary": "The capability of an administration to replace the people who run the machinery with the people who donated to it - not by firing anyone...",
    "og": "/og/ability/cronycle.png?v=1b73d46d",
    "definition": "The capability of an administration to replace the people who run the machinery with the people who donated to it - not by firing anyone, but by reclassifying the jobs until loyalty is a qualification.",
    "confusedWith": [
      {
        "term": "Subpoenado",
        "slug": "subpoenado",
        "tell": "The subpoenado investigates the enemy; the cronycle installs the friend. Both are the same gavel.",
        "path": "/abilities/subpoenado/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Plutomartyr",
        "slug": "plutomartyr",
        "path": "/species/plutomartyr/",
        "kind": "species"
      },
      {
        "term": "Good ol' boys club",
        "slug": "good-ol-boys-club",
        "path": "/habitats/good-ol-boys-club/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to authority",
        "slug": "appeal-to-authority",
        "path": "/fallacies/appeal-to-authority/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Special pleading",
        "slug": "special-pleading",
        "path": "/fallacies/special-pleading/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The auditor",
        "slug": "the-auditor",
        "path": "/keystones/the-auditor/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Nonpology",
    "slug": "nonpology",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/nonpology.json",
    "path": "/moves/nonpology/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun / verb",
    "ipa": "/nɒnˈpɒl.ə.dʒi/",
    "position": 8,
    "sort": {
      "impact": 4,
      "abuse": 5,
      "blowback": 3
    },
    "etymology": "Blend of \"non-\" + \"apology\"",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "The offence is documented, the audience has noticed, and the sponsor has not yet pulled the slot."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "\"I'm sorry if anyone was offended\" - the conditional does the work, and the second sentence explains why the offended person is the problem."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the sentence that names the act, the person, and the remedy. Anything less is the move continuing."
      }
    ],
    "voice": "\"I'm sorry if anyone was offended\" - the conditional does the work, and the second sentence explains why the offended person is the problem.",
    "senses": [
      "The move of answering a documented harm with regret about its reception, so that the apology becomes a second accusation.",
      "It works because the form is satisfied without the substance. Listeners hear the cadence of contrition and stop listening for the object of it; the record now shows an apology, and the harm is still standing."
    ],
    "notes": [],
    "example": "\"He **nonpologised** for ninety seconds - sorry if people misread it, sorry the media was unfair - and by the end the only person still at fault was the one who complained.\"",
    "cite": {
      "label": "Wikipedia · Non-apology apology",
      "url": "https://en.wikipedia.org/wiki/Non-apology_apology"
    },
    "summary": "The move of answering a documented harm with regret about its reception, so that the apology becomes a second accusation.",
    "og": "/og/move/nonpology.png?v=f0159c50",
    "definition": "The move of answering a documented harm with regret about its reception, so that the apology becomes a second accusation.",
    "confusedWith": [
      {
        "term": "Bothsidesing",
        "slug": "bothsidesing",
        "tell": "The bothsideser spreads the blame across the aisle; the nonpologiser spreads it across the audience.",
        "path": "/moves/bothsidesing/",
        "kind": "move"
      }
    ],
    "related": [
      {
        "term": "Hypocontortionist",
        "slug": "hypocontortionist",
        "path": "/species/hypocontortionist/",
        "kind": "species"
      },
      {
        "term": "Hot mic",
        "slug": "hot-mic",
        "path": "/buffs/hot-mic/",
        "kind": "buff"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Tu quoque",
        "slug": "tu-quoque",
        "path": "/fallacies/tu-quoque/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Tone policing",
        "slug": "tone-policing",
        "path": "/fallacies/tone-policing/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Briefing room",
        "slug": "briefing-room",
        "path": "/habitats/briefing-room/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The written reason",
        "slug": "the-written-reason",
        "path": "/remedies/the-written-reason/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "School board meeting",
    "slug": "school-board-meeting",
    "kind": "habitat",
    "kindLabel": "Habitat",
    "source": "data/entries/habitats/school-board-meeting.json",
    "path": "/habitats/school-board-meeting/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": "/ˈskuːl bɔːd ˌmiː.tɪŋ/",
    "position": 9,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "English: the smallest chamber in the republic, named for the building it meets in.",
    "identification": [
      {
        "key": "carriers",
        "label": "Carriers",
        "type": "text",
        "value": "A library basement, a folding table, a public-comment card, and a livestream that will be clipped by morning."
      },
      {
        "key": "economics",
        "label": "Economics",
        "type": "text",
        "value": "Unpaid members, a municipal budget, and a national audience. The clip pays better than the seat ever will."
      },
      {
        "key": "signature",
        "label": "Signature",
        "type": "text",
        "value": "Three minutes at the microphone, a parent who has never spoken publicly before, and a camera that is not local."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "A packet published before the meeting and public comment that is properly noticed. The meeting is already the remedy - it stops being one when the paperwork arrives after the vote."
      }
    ],
    "voice": "Three minutes at the microphone, a parent who has never spoken publicly before, and a camera that is not local.",
    "senses": [
      "The room where a national argument goes to be local: the smallest elected body with the largest camera, deciding what a library stocks while the country watches the clip.",
      "It works because the stakes are real and the audience is not. A curriculum vote can be swung by people who will never send a child to the school, and the members who live there have to sit through it, in public, on a Tuesday."
    ],
    "notes": [],
    "example": "\"The **school board meeting** ran four hours, three of them about a book, and the budget passed at eleven with nobody left in the room.\"",
    "cite": {
      "label": "Wikipedia · Board of education",
      "url": "https://en.wikipedia.org/wiki/Board_of_education"
    },
    "summary": "The room where a national argument goes to be local: the smallest elected body with the largest camera, deciding what a library stocks while...",
    "og": "/og/habitat/school-board-meeting.png?v=2892a615",
    "definition": "The room where a national argument goes to be local: the smallest elected body with the largest camera, deciding what a library stocks while the country watches the clip.",
    "confusedWith": [
      {
        "term": "Cable panel",
        "slug": "cable-panel",
        "tell": "The panel is booked and the board is elected. Both are lit for cameras, but only one of them can change a policy by Friday.",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      }
    ],
    "related": [
      {
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "term": "Group chat",
        "slug": "group-chat",
        "path": "/habitats/group-chat/",
        "kind": "habitat"
      },
      {
        "term": "Patriotainment",
        "slug": "patriotainment",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Bothsidesing",
        "slug": "bothsidesing",
        "path": "/moves/bothsidesing/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Appeal to fear",
        "slug": "appeal-to-fear",
        "path": "/fallacies/appeal-to-fear/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Straw man",
        "slug": "straw-man",
        "path": "/fallacies/straw-man/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argumentum ad populum",
        "slug": "argumentum-ad-populum",
        "path": "/fallacies/argumentum-ad-populum/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Heckler's veto",
        "slug": "hecklers-veto",
        "path": "/moves/hecklers-veto/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Critizen",
        "slug": "critizen",
        "path": "/species/critizen/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Decorumancer",
        "slug": "decorumancer",
        "path": "/species/decorumancer/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Sabotriot",
        "slug": "sabotriot",
        "path": "/species/sabotriot/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "McNamara fallacy",
        "slug": "mcnamara-fallacy",
        "path": "/fallacies/mcnamara-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Moving the goalposts",
        "slug": "moving-the-goalposts",
        "path": "/fallacies/moving-the-goalposts/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Nirvana fallacy",
        "slug": "nirvana-fallacy",
        "path": "/fallacies/nirvana-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Shifting baseline",
        "slug": "shifting-baseline",
        "path": "/fallacies/shifting-baseline/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Sunk cost fallacy",
        "slug": "sunk-cost-fallacy",
        "path": "/fallacies/sunk-cost-fallacy/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Notice and comment",
        "slug": "notice-and-comment",
        "path": "/remedies/notice-and-comment/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Blueslip",
    "slug": "blueslip",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/blueslip.json",
    "path": "/abilities/blueslip/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": "/ˈbluː.slɪp/",
    "position": 10,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "English: the slip of blue paper a home-state senator returns, or does not, on a judicial nominee.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Deletes a nominee from the map with a piece of paper that never enters the record."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "A home-state senator on the judiciary committee, with a nominee the president would like confirmed."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Publish the slips, or retire the practice. A veto that leaves no trace cannot be argued with."
      }
    ],
    "voice": "Deletes a nominee from the map with a piece of paper that never enters the record.",
    "senses": [
      "Senatorial courtesy as a procedure: the committee asks both home-state senators to return a blue slip on each nominee, and a slip that never comes back is a nomination that never gets a hearing.",
      "It works because the courtesy is custom, not rule. Nothing requires the committee to honour a withheld slip, which makes the veto real but unattributable - the nominee is not rejected, only never scheduled, and the seat is not empty, only unfilled."
    ],
    "notes": [],
    "example": "\"The judge had been confirmed twice before, and never got a hearing - the **blueslip** went out in March and came back in a drawer.\"",
    "cite": {
      "label": "Wikipedia · Blue slip",
      "url": "https://en.wikipedia.org/wiki/Blue_slip"
    },
    "summary": "Senatorial courtesy as a procedure: the committee asks both home-state senators to return a blue slip on each nominee, and a slip that never comes...",
    "og": "/og/ability/blueslip.png?v=d6a32b29",
    "definition": "Senatorial courtesy as a procedure: the committee asks both home-state senators to return a blue slip on each nominee, and a slip that never comes back is a nomination that never gets a hearing.",
    "confusedWith": [
      {
        "term": "Cronycle",
        "slug": "cronycle",
        "tell": "The cronycle fills the seat with a friend; the blueslip makes sure the seat stays empty long enough to matter.",
        "path": "/abilities/cronycle/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Nightdocket",
        "slug": "nightdocket",
        "path": "/abilities/nightdocket/",
        "kind": "ability"
      },
      {
        "term": "Recessure",
        "slug": "recessure",
        "path": "/abilities/recessure/",
        "kind": "ability"
      },
      {
        "term": "Subpoenado",
        "slug": "subpoenado",
        "path": "/abilities/subpoenado/",
        "kind": "ability"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to tradition",
        "slug": "appeal-to-tradition",
        "path": "/fallacies/appeal-to-tradition/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argument from silence",
        "slug": "argument-from-silence",
        "path": "/fallacies/argument-from-silence/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Records request",
        "slug": "records-request",
        "path": "/remedies/records-request/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Recessure",
    "slug": "recessure",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/recessure.json",
    "path": "/abilities/recessure/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": "/rɪˈsɛʃ.ə/",
    "position": 11,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "Blend of \"recess\" + \"seizure\"",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Installs an official while the chamber is empty, and calls the emptiness a recess."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "A president, a Senate that has left town, and a vacancy that has been waiting for a vote."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Pro forma sessions. A gavel every few days means the Senate is never in recess, and the appointment never happens."
      }
    ],
    "voice": "Installs an official while the chamber is empty, and calls the emptiness a recess.",
    "senses": [
      "The recess appointment: a constitutional power to fill a vacancy while the Senate is out of session, good only until the end of the next session - a temporary official holding a permanent-looking title.",
      "It works because recess is a word the Senate can disprove by showing up. The power is real but the trigger is procedural, so the fight is never about the nominee's qualifications; it is about whether anyone is standing in the chamber to object."
    ],
    "notes": [],
    "example": "\"The nominee had been stalled for eight months, so the **recessure** happened on a Tuesday when the Senate was technically out of town, and the oath was administered by Thursday.\"",
    "cite": {
      "label": "Wikipedia · Recess appointment",
      "url": "https://en.wikipedia.org/wiki/Recess_appointment"
    },
    "summary": "The recess appointment: a constitutional power to fill a vacancy while the Senate is out of session, good only until the end of the next session...",
    "og": "/og/ability/recessure.png?v=c9e4246f",
    "definition": "The recess appointment: a constitutional power to fill a vacancy while the Senate is out of session, good only until the end of the next session - a temporary official holding a permanent-looking title.",
    "confusedWith": [
      {
        "term": "Cronycle",
        "slug": "cronycle",
        "tell": "The cronycle installs friends with the chamber's consent; the recessure installs them without it.",
        "path": "/abilities/cronycle/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Pocketveto",
        "slug": "pocketveto",
        "path": "/abilities/pocketveto/",
        "kind": "ability"
      },
      {
        "term": "Nightdocket",
        "slug": "nightdocket",
        "path": "/abilities/nightdocket/",
        "kind": "ability"
      },
      {
        "term": "Unelected official",
        "slug": "unelected-official",
        "path": "/buffs/unelected-official/",
        "kind": "buff"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Special pleading",
        "slug": "special-pleading",
        "path": "/fallacies/special-pleading/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The clerk",
        "slug": "the-clerk",
        "path": "/keystones/the-clerk/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Signaway",
    "slug": "signaway",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/signaway.json",
    "path": "/abilities/signaway/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun / verb",
    "ipa": "/ˈsaɪn.əˌweɪ/",
    "position": 12,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 4
    },
    "etymology": "Blend of \"signing statement\" + \"sign away\"",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Signs the law, then publishes a note explaining which parts of it the signature did not mean."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "A president, a bill he cannot afford to veto, and a legal office with a printer."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Read the statement into the record, fund only what the statute says, and let a court decide what the signature bought."
      }
    ],
    "voice": "Signs the law, then publishes a note explaining which parts of it the signature did not mean.",
    "senses": [
      "The signing statement: a message issued alongside a signature, claiming a constitutional objection to part of the law just signed - a veto that arrives after the bill is already law.",
      "It works because a signature is the only thing the Constitution actually requires. The statement carries no vote and binds no court, but it is a public instruction to the agencies that have to enforce the statute, and instructions are followed more often than they are litigated."
    ],
    "notes": [],
    "example": "\"He signed the oversight bill with a **signaway** attached, and the agency read the note instead of the statute.\"",
    "cite": {
      "label": "Wikipedia · Signing statement",
      "url": "https://en.wikipedia.org/wiki/Signing_statement"
    },
    "summary": "The signing statement: a message issued alongside a signature, claiming a constitutional objection to part of the law just signed - a veto...",
    "og": "/og/ability/signaway.png?v=eae41fe6",
    "definition": "The signing statement: a message issued alongside a signature, claiming a constitutional objection to part of the law just signed - a veto that arrives after the bill is already law.",
    "confusedWith": [
      {
        "term": "Pocketveto",
        "slug": "pocketveto",
        "tell": "The pocketveto kills the bill; the signaway keeps the bill and kills the part of it he dislikes.",
        "path": "/abilities/pocketveto/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Omnibust",
        "slug": "omnibust",
        "path": "/abilities/omnibust/",
        "kind": "ability"
      },
      {
        "term": "Notice and comment",
        "slug": "notice-and-comment",
        "path": "/remedies/notice-and-comment/",
        "kind": "remedy"
      },
      {
        "term": "Breaking treaties",
        "slug": "breaking-treaties",
        "path": "/abilities/breaking-treaties/",
        "kind": "ability"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Special pleading",
        "slug": "special-pleading",
        "path": "/fallacies/special-pleading/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Equivocation",
        "slug": "equivocation",
        "path": "/fallacies/equivocation/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Notice and comment",
        "slug": "notice-and-comment",
        "path": "/remedies/notice-and-comment/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Lame duck",
    "slug": "lame-duck",
    "kind": "buff",
    "kindLabel": "Buff",
    "source": "data/entries/buffs/lame-duck.json",
    "path": "/buffs/lame-duck/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": "/leɪm dʌk/",
    "position": 13,
    "sort": {
      "impact": 5,
      "abuse": 2,
      "blowback": 3
    },
    "etymology": "English: from the exchange, where a lame duck was a broker who could not pay - a duck that cannot fly.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Lets a defeated officeholder govern without consequences until a date everybody knows and nobody enforces."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "A pardon list, a regulation filed in December, and a press office that has stopped scheduling interviews."
      },
      {
        "key": "expires",
        "label": "Expires",
        "type": "text",
        "value": "Inauguration Day, or the moment the successor's transition team starts answering the phone instead."
      }
    ],
    "voice": "A pardon list, a regulation filed in December, and a press office that has stopped scheduling interviews.",
    "senses": [
      "The condition of an officeholder whose replacement is already elected: still holding the powers, no longer holding the future - the stretch between the vote and the oath.",
      "It works because the clock is the only constraint left. The voters have spoken, the donors have moved on, and the remaining costs are historical - which is why the last weeks of a term produce the pardons, the midnight rules, and the appointments nobody would defend on a ballot."
    ],
    "notes": [],
    "example": "\"In six weeks of **lame duck** he issued forty-one pardons, three of them for people who had donated to the transition.\"",
    "cite": {
      "label": "Wikipedia · Lame duck (politics)",
      "url": "https://en.wikipedia.org/wiki/Lame_duck_(politics)"
    },
    "summary": "The condition of an officeholder whose replacement is already elected: still holding the powers, no longer holding the future - the stretch between...",
    "og": "/og/buff/lame-duck.png?v=25ae7202",
    "definition": "The condition of an officeholder whose replacement is already elected: still holding the powers, no longer holding the future - the stretch between the vote and the oath.",
    "confusedWith": [
      {
        "term": "Honeymoan",
        "slug": "honeymoan",
        "tell": "The honeymoan is the grace before the first mistake; the lame duck is the grace after the last election.",
        "path": "/buffs/honeymoan/",
        "kind": "buff"
      }
    ],
    "related": [
      {
        "term": "Plutomartyr",
        "slug": "plutomartyr",
        "path": "/species/plutomartyr/",
        "kind": "species"
      },
      {
        "term": "Pocketveto",
        "slug": "pocketveto",
        "path": "/abilities/pocketveto/",
        "kind": "ability"
      },
      {
        "term": "Martyrholic",
        "slug": "martyrholic",
        "path": "/species/martyrholic/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Special pleading",
        "slug": "special-pleading",
        "path": "/fallacies/special-pleading/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "Judge shopping",
    "slug": "judge-shopping",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/judge-shopping.json",
    "path": "/abilities/judge-shopping/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun / verb",
    "ipa": "/dʒʌdʒ ˈʃɒp.ɪŋ/",
    "position": 14,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "English: from forum shopping, the older practice of choosing the courtroom most likely to agree with you.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Lets a litigant choose which judge hears the case, by choosing which courthouse to file in."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "Any party with a lawyer, a choice of venue, and a case that can be filed in more than one district."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Random assignment across a district, and a rule that a related case follows the first filing. Both are administrative choices, which is to say both can be made."
      }
    ],
    "voice": "Lets a litigant choose which judge hears the case, by choosing which courthouse to file in.",
    "senses": [
      "The practice of filing where the bench is favourable: in districts split into single-judge divisions, a case's outcome can be shaped by a courthouse choice that never once mentions a judge.",
      "It works because venue is procedure and procedure is unglamorous. Nobody campaigns on a filing rule, so a litigant can select a forum without having to defend the selection - and the ruling that follows looks like law rather than like a choice."
    ],
    "notes": [],
    "example": "\"The challenge was filed in a division with one judge, nine hundred miles from the agency it challenged, and the **judge shopping** was over before the docket sheet printed.\"",
    "cite": {
      "label": "Wikipedia · Judge shopping",
      "url": "https://en.wikipedia.org/wiki/Judge_shopping"
    },
    "summary": "The practice of filing where the bench is favourable: in districts split into single-judge divisions, a case's outcome can be shaped...",
    "og": "/og/ability/judge-shopping.png?v=78a93fdd",
    "definition": "The practice of filing where the bench is favourable: in districts split into single-judge divisions, a case's outcome can be shaped by a courthouse choice that never once mentions a judge.",
    "confusedWith": [
      {
        "term": "Gerrythm",
        "slug": "gerrythm",
        "tell": "The gerrythm chooses the voters; judge shopping chooses the judge. Both are map-making done before the argument starts.",
        "path": "/abilities/gerrythm/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Nightdocket",
        "slug": "nightdocket",
        "path": "/abilities/nightdocket/",
        "kind": "ability"
      },
      {
        "term": "SLAPP",
        "slug": "slapp",
        "path": "/abilities/slapp/",
        "kind": "ability"
      },
      {
        "term": "Random draw",
        "slug": "random-draw",
        "path": "/remedies/random-draw/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Texas sharpshooter fallacy",
        "slug": "texas-sharpshooter-fallacy",
        "path": "/fallacies/texas-sharpshooter-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Cherry picking",
        "slug": "cherry-picking",
        "path": "/fallacies/cherry-picking/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Random draw",
        "slug": "random-draw",
        "path": "/remedies/random-draw/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "SLAPP",
    "slug": "slapp",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/slapp.json",
    "path": "/abilities/slapp/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun / verb",
    "ipa": "/slæp/",
    "position": 15,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 4
    },
    "etymology": "Acronym: Strategic Lawsuit Against Public Participation - a suit whose purpose is the chilling, not the winning.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Turns a lawsuit into a gag order by making the cost of speaking the punishment."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "Anyone with a lawyer, a thin-skinned client, and a critic with fewer resources."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "An anti-SLAPP statute with an automatic stay and a fee shift, so the defendant's costs land on the plaintiff who filed it."
      }
    ],
    "voice": "Turns a lawsuit into a gag order by making the cost of speaking the punishment.",
    "senses": [
      "A suit filed not to win but to cost: the claim is weak, the discovery is wide, and the point is that defending it takes years the critic does not have.",
      "It works because the legal system prices speech in billable hours. Winning is optional; the filing alone raises the price of the next article, and the next editor remembers the last one."
    ],
    "notes": [],
    "example": "\"The review was accurate and the **SLAPP** was dismissed in fourteen months, by which time the writer had spent her savings and the magazine had stopped assigning the beat.\"",
    "cite": {
      "label": "Wikipedia · Strategic lawsuit against public participation",
      "url": "https://en.wikipedia.org/wiki/Strategic_lawsuit_against_public_participation"
    },
    "summary": "A suit filed not to win but to cost: the claim is weak, the discovery is wide, and the point is that defending it takes years the critic does not...",
    "og": "/og/ability/slapp.png?v=cdb3e28d",
    "definition": "A suit filed not to win but to cost: the claim is weak, the discovery is wide, and the point is that defending it takes years the critic does not have.",
    "confusedWith": [
      {
        "term": "NDA",
        "slug": "nda",
        "tell": "The NDA buys silence before publication; the SLAPP bills for it afterwards.",
        "path": "/abilities/nda/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Qualified immunity",
        "slug": "qualified-immunity",
        "path": "/abilities/qualified-immunity/",
        "kind": "ability"
      },
      {
        "term": "Judge shopping",
        "slug": "judge-shopping",
        "path": "/abilities/judge-shopping/",
        "kind": "ability"
      },
      {
        "term": "Fee shift",
        "slug": "fee-shift",
        "path": "/remedies/fee-shift/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to fear",
        "slug": "appeal-to-fear",
        "path": "/fallacies/appeal-to-fear/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argument from silence",
        "slug": "argument-from-silence",
        "path": "/fallacies/argument-from-silence/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Fee shift",
        "slug": "fee-shift",
        "path": "/remedies/fee-shift/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "NDA",
    "slug": "nda",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/nda.json",
    "path": "/abilities/nda/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": "/ˌen.diːˈeɪ/",
    "position": 16,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Initialism: non-disclosure agreement - a contract to be quiet, signed before anyone knows what the quiet is for.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Makes silence a term of employment, and the cost of speaking a debt."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "Any employer with a lawyer, any settlement with a cheque, any volunteer with a badge."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Read it before signing, and legislate the categories that cannot be contracted away - harassment, wages, safety."
      }
    ],
    "voice": "Makes silence a term of employment, and the cost of speaking a debt.",
    "senses": [
      "The contract that converts a fact into a liability: sign it to work, sign it to settle, sign it to volunteer, and the fact becomes something you owe rather than something you know.",
      "It works because contracts are private and rights are public. A clause nobody can see is a rule nobody can challenge, and the signature makes the silence look voluntary - which is what the doctrine requires and what the power imbalance supplies."
    ],
    "notes": [],
    "example": "\"She settled, signed the **NDA**, and spent four years unable to say the word harassment in an interview without a lawyer on the line.\"",
    "cite": {
      "label": "Wikipedia · Non-disclosure agreement",
      "url": "https://en.wikipedia.org/wiki/Non-disclosure_agreement"
    },
    "summary": "The contract that converts a fact into a liability: sign it to work, sign it to settle, sign it to volunteer, and the fact becomes something you...",
    "og": "/og/ability/nda.png?v=3c96ecec",
    "definition": "The contract that converts a fact into a liability: sign it to work, sign it to settle, sign it to volunteer, and the fact becomes something you owe rather than something you know.",
    "confusedWith": [
      {
        "term": "SLAPP",
        "slug": "slapp",
        "tell": "The NDA buys the silence before publication; the SLAPP bills for it after.",
        "path": "/abilities/slapp/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "The carve-out",
        "slug": "the-carve-out",
        "path": "/remedies/the-carve-out/",
        "kind": "remedy"
      },
      {
        "term": "Consent decree",
        "slug": "consent-decree",
        "path": "/abilities/consent-decree/",
        "kind": "ability"
      },
      {
        "term": "Qualified immunity",
        "slug": "qualified-immunity",
        "path": "/abilities/qualified-immunity/",
        "kind": "ability"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argument from silence",
        "slug": "argument-from-silence",
        "path": "/fallacies/argument-from-silence/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The carve-out",
        "slug": "the-carve-out",
        "path": "/remedies/the-carve-out/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Qualified immunity",
    "slug": "qualified-immunity",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/qualified-immunity.json",
    "path": "/abilities/qualified-immunity/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": "/ˈkwɒl.ɪ.faɪd ɪˈmjuː.nɪ.ti/",
    "position": 17,
    "sort": {
      "impact": 5,
      "abuse": 4,
      "blowback": 4
    },
    "etymology": "English: immunity qualified by a condition - the right must have been clearly established before the suit.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Ends a suit against an official before the facts are heard, by asking whether an identical case had already spelled the rule out."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "Any official sued in a personal capacity, and the lawyers whose job is to file the motion."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "A state law that removes the defence, or a court that treats the Constitution as clearly established on its own terms."
      }
    ],
    "voice": "Ends a suit against an official before the facts are heard, by asking whether an identical case had already spelled the rule out.",
    "senses": [
      "The doctrine that shields a public official from damages unless the violated right was clearly established at the time - which means the first person to be wronged usually loses, and the rule is established by losing.",
      "It works because it is a rule about rules. The question is not what happened but whether a previous court had described it precisely enough, so each new fact pattern restarts the clock and the law develops only as fast as the plaintiffs who can afford to lose."
    ],
    "notes": [],
    "example": "\"The video was clear, the policy was clear, and **qualified immunity** turned on whether a 2011 case from another circuit had described the same handcuffs.\"",
    "cite": {
      "label": "Wikipedia · Qualified immunity",
      "url": "https://en.wikipedia.org/wiki/Qualified_immunity"
    },
    "summary": "The doctrine that shields a public official from damages unless the violated right was clearly established at the time - which means the first...",
    "og": "/og/ability/qualified-immunity.png?v=6f2846e1",
    "definition": "The doctrine that shields a public official from damages unless the violated right was clearly established at the time - which means the first person to be wronged usually loses, and the rule is established by losing.",
    "confusedWith": [
      {
        "term": "Consent decree",
        "slug": "consent-decree",
        "tell": "Qualified immunity ends the case before the facts; a consent decree ends it after, with an inspector attached.",
        "path": "/abilities/consent-decree/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "SLAPP",
        "slug": "slapp",
        "path": "/abilities/slapp/",
        "kind": "ability"
      },
      {
        "term": "Judge shopping",
        "slug": "judge-shopping",
        "path": "/abilities/judge-shopping/",
        "kind": "ability"
      },
      {
        "term": "NDA",
        "slug": "nda",
        "path": "/abilities/nda/",
        "kind": "ability"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Special pleading",
        "slug": "special-pleading",
        "path": "/fallacies/special-pleading/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The public defender",
        "slug": "the-public-defender",
        "path": "/keystones/the-public-defender/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Consent decree",
    "slug": "consent-decree",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/consent-decree.json",
    "path": "/abilities/consent-decree/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": "/kənˈsɛnt dɪˈkriː/",
    "position": 18,
    "sort": {
      "impact": 4,
      "abuse": 2,
      "blowback": 3
    },
    "etymology": "English: a decree issued by consent - a court order both sides agreed to and neither can walk away from.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Converts a lawsuit into a supervisor, and a promise into a court order with a deadline."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "A regulator with a case it would rather settle, and a defendant with a budget it would rather not spend."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Publish the decree, keep the monitor independent, and write the exit criteria before the parties are tired."
      }
    ],
    "voice": "Converts a lawsuit into a supervisor, and a promise into a court order with a deadline.",
    "senses": [
      "The settlement that becomes an order: the parties agree a remedy, a judge signs it, and the agreement acquires a docket number, a monitor, and a schedule.",
      "It works because enforcement outlives the news cycle. A press conference ends; a decree has reporting deadlines, and the department that signed it has to file paperwork with a judge who is still there next year."
    ],
    "notes": [],
    "example": "\"The **consent decree** gave the department eighteen months, an independent monitor and a reporting requirement, and the monitor's third report was the first thing anyone had read about the department in a decade.\"",
    "cite": {
      "label": "Wikipedia · Consent decree",
      "url": "https://en.wikipedia.org/wiki/Consent_decree"
    },
    "summary": "The settlement that becomes an order: the parties agree a remedy, a judge signs it, and the agreement acquires a docket number, a monitor...",
    "og": "/og/ability/consent-decree.png?v=21205dbd",
    "definition": "The settlement that becomes an order: the parties agree a remedy, a judge signs it, and the agreement acquires a docket number, a monitor, and a schedule.",
    "confusedWith": [
      {
        "term": "Qualified immunity",
        "slug": "qualified-immunity",
        "tell": "Qualified immunity ends the case before the facts; a consent decree ends it after, with a monitor attached.",
        "path": "/abilities/qualified-immunity/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Subpoenado",
        "slug": "subpoenado",
        "path": "/abilities/subpoenado/",
        "kind": "ability"
      },
      {
        "term": "Nightdocket",
        "slug": "nightdocket",
        "path": "/abilities/nightdocket/",
        "kind": "ability"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The auditor",
        "slug": "the-auditor",
        "path": "/keystones/the-auditor/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Breaking treaties",
    "slug": "breaking-treaties",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/breaking-treaties.json",
    "path": "/abilities/breaking-treaties/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": "/ˈbreɪ.kɪŋ ˈtriː.tiz/",
    "position": 19,
    "sort": {
      "impact": 5,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "English: the signature withdrawn by the hand that wrote it - exit announced as sovereignty.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "The capability of a signatory to leave an agreement it wrote: the obligations are kept as options, and withdrawal is presented as a return to first principles."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "Any state whose word is worth more abroad than its exit is worth at home."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Make the exit cost something durable: a successor agreement that names the withdrawal penalty, and allies who price the exit into everything that follows."
      }
    ],
    "voice": "The capability of a signatory to leave an agreement it wrote: the obligations are kept as options, and withdrawal is presented as a return to first principles.",
    "senses": [
      "The capability of a government to treat its own treaty as a policy preference: the accord is binding until it is inconvenient, and the withdrawal is announced in the language of liberation.",
      "It works because the benefit of a treaty is paid over decades and the cost of leaving is paid once, in a news cycle. A signatory that keeps the benefits and drops the obligations has arbitraged its own credibility, and the bill arrives as a premium on every later promise."
    ],
    "notes": [],
    "example": "\"We are withdrawing from the agreement to protect our sovereignty\" - the treaty had been drafted by the same government, and **breaking treaties** was the sovereignty in question.",
    "cite": {
      "label": "Wikipedia · Vienna Convention on the Law of Treaties",
      "url": "https://en.wikipedia.org/wiki/Vienna_Convention_on_the_Law_of_Treaties"
    },
    "summary": "The capability of a government to treat its own treaty as a policy preference: the accord is binding until it is inconvenient, and the withdrawal...",
    "og": "/og/ability/breaking-treaties.png?v=a81a362d",
    "definition": "The capability of a government to treat its own treaty as a policy preference: the accord is binding until it is inconvenient, and the withdrawal is announced in the language of liberation.",
    "confusedWith": [
      {
        "term": "Signaway",
        "slug": "signaway",
        "tell": "Signaway gives away a right in the fine print; breaking treaties takes back a promise in the headline.",
        "path": "/abilities/signaway/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Forever war",
        "slug": "forever-war",
        "path": "/abilities/forever-war/",
        "kind": "ability"
      },
      {
        "term": "The withdrawal clause",
        "slug": "the-withdrawal-clause",
        "path": "/remedies/the-withdrawal-clause/",
        "kind": "remedy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The withdrawal clause",
        "slug": "the-withdrawal-clause",
        "path": "/remedies/the-withdrawal-clause/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Secret meeting",
    "slug": "secret-meeting",
    "kind": "habitat",
    "kindLabel": "Habitat",
    "source": "data/entries/habitats/secret-meeting.json",
    "path": "/habitats/secret-meeting/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": "/ˈsiː.krɪt ˈmiː.tɪŋ/",
    "position": 20,
    "sort": {
      "impact": 4,
      "abuse": 5,
      "blowback": 2
    },
    "etymology": "English: the meeting that is not on the calendar and has no minutes, so the only record is the decision.",
    "identification": [
      {
        "key": "carriers",
        "label": "Carriers",
        "type": "text",
        "value": "Cabinets, boards, caucuses, the dinner that appears on nobody's schedule, and the hunting camp where the season's legislation is agreed before the season opens."
      },
      {
        "key": "economics",
        "label": "Economics",
        "type": "text",
        "value": "The meeting is cheap and the minutes are expensive, so the minutes are what gets cut."
      },
      {
        "key": "signature",
        "label": "Signature",
        "type": "text",
        "value": "A decision that arrives fully formed, attributed to a process nobody watched, and a guest list nobody kept."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "A calendar rule: no decision without a record, and no record without a date. What cannot be minuted cannot be appealed."
      }
    ],
    "voice": "A decision that arrives fully formed, attributed to a process nobody watched, and a guest list nobody kept.",
    "senses": [
      "The room where the thing was decided before the meeting where it was announced: no agenda, no minutes, no list of who was in the room, and a decision that emerges with a quorum's authority and none of a quorum's exposure.",
      "It works because deliberation is the part of government that can be watched, and watching is expensive. Move the deliberation one room over and the public process becomes theatre - the vote is real, the argument happened somewhere else. It is the same room at every scale: four trustees in a kitchen, a caucus in a cabin, a cabinet at a weekend retreat."
    ],
    "notes": [],
    "example": "\"The decision was made in the ordinary course\" - in a room with no minutes and no names: a **secret meeting**, with the announcement as its only record.",
    "cite": {
      "label": "Wikipedia · Executive session",
      "url": "https://en.wikipedia.org/wiki/Executive_session"
    },
    "summary": "The room where the thing was decided before the meeting where it was announced: no agenda, no minutes, no list of who was in the room...",
    "og": "/og/habitat/secret-meeting.png?v=2d5fd05b",
    "definition": "The room where the thing was decided before the meeting where it was announced: no agenda, no minutes, no list of who was in the room, and a decision that emerges with a quorum's authority and none of a quorum's exposure.",
    "confusedWith": [
      {
        "term": "Nightdocket",
        "slug": "nightdocket",
        "tell": "The night docket is a court deciding without explanation; a secret meeting is a room deciding without a witness.",
        "path": "/abilities/nightdocket/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Good ol' boys club",
        "slug": "good-ol-boys-club",
        "path": "/habitats/good-ol-boys-club/",
        "kind": "habitat"
      },
      {
        "term": "Pseudo-event",
        "slug": "pseudo-event",
        "path": "/habitats/pseudo-event/",
        "kind": "habitat"
      },
      {
        "term": "Unawares",
        "slug": "unawares",
        "path": "/moves/unawares/",
        "kind": "move"
      }
    ],
    "edges": [
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Friday news dump",
        "slug": "friday-news-dump",
        "path": "/moves/friday-news-dump/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Good cop, bad cop",
        "slug": "good-cop-bad-cop",
        "path": "/moves/good-cop-bad-cop/",
        "kind": "move"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The archivist",
        "slug": "the-archivist",
        "path": "/keystones/the-archivist/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Good ol' boys club",
    "slug": "good-ol-boys-club",
    "kind": "habitat",
    "kindLabel": "Habitat",
    "source": "data/entries/habitats/good-ol-boys-club.json",
    "path": "/habitats/good-ol-boys-club/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": "/ɡʊd ɒl bɔɪz klʌb/",
    "position": 21,
    "sort": {
      "impact": 4,
      "abuse": 5,
      "blowback": 2
    },
    "etymology": "Southern American English: the informal network whose membership is assumed rather than applied for.",
    "identification": [
      {
        "key": "carriers",
        "label": "Carriers",
        "type": "text",
        "value": "The alumni network, the county party, the trade association, the fraternity that became a hiring pipeline, and the lodge whose parking lot is full on a Tuesday night."
      },
      {
        "key": "economics",
        "label": "Economics",
        "type": "text",
        "value": "Membership is free and admission is not: the dues are paid in favours, and the ledger is never written down."
      },
      {
        "key": "signature",
        "label": "Signature",
        "type": "text",
        "value": "Every post is filled before it is advertised, every candidate is somebody's nephew, and the vote is a formality held in a room with no chairs for the public."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Post the job, publish the shortlist, and count the room. A club survives on the assumption that nobody is counting."
      }
    ],
    "voice": "Every post is filled before it is advertised, every candidate is somebody's nephew, and the vote is a formality held in a room with no chairs for the public.",
    "senses": [
      "The habitat where the decision is made by the people who already know each other: the hiring that happens at the tailgate, the contract that goes to the brother-in-law, the seat that is warm before the vacancy is announced.",
      "It works because it does not need to conspire. Nobody has to be excluded by name if the room is chosen by acquaintance - the filter is the guest list, and the guest list is never a document. It scales without changing shape: the same room picks the shift supervisor and the attorney general, and the lodge hall and the cabinet differ only in the size of the parking lot."
    ],
    "notes": [],
    "example": "\"He's one of us\" - the whole interview, in four words, before the résumé was opened: the **good ol' boys club** doing its hiring in the open.",
    "cite": {
      "label": "Wikipedia · Old boy network",
      "url": "https://en.wikipedia.org/wiki/Old_boy_network"
    },
    "summary": "The habitat where the decision is made by the people who already know each other: the hiring that happens at the tailgate, the contract that goes...",
    "og": "/og/habitat/good-ol-boys-club.png?v=6ea809be",
    "definition": "The habitat where the decision is made by the people who already know each other: the hiring that happens at the tailgate, the contract that goes to the brother-in-law, the seat that is warm before the vacancy is announced.",
    "confusedWith": [
      {
        "term": "Cronycle",
        "slug": "cronycle",
        "tell": "The cronycle is the cycle that fills the posts; the club is the room the cycle recruits from.",
        "path": "/abilities/cronycle/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Secret meeting",
        "slug": "secret-meeting",
        "path": "/habitats/secret-meeting/",
        "kind": "habitat"
      },
      {
        "term": "Rubber chicken circuit",
        "slug": "rubber-chicken-circuit",
        "path": "/habitats/rubber-chicken-circuit/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Hypocontortionist",
        "slug": "hypocontortionist",
        "path": "/species/hypocontortionist/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Trust-Me-Brofessor",
        "slug": "trust-me-brofessor",
        "path": "/species/trust-me-brofessor/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Special pleading",
        "slug": "special-pleading",
        "path": "/fallacies/special-pleading/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The public count",
        "slug": "the-public-count",
        "path": "/remedies/the-public-count/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Unelected official",
    "slug": "unelected-official",
    "kind": "buff",
    "kindLabel": "Buff",
    "source": "data/entries/buffs/unelected-official.json",
    "path": "/buffs/unelected-official/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": "/ˌʌn.ɪˈlek.tɪd əˈfɪʃ.əl/",
    "position": 22,
    "sort": {
      "impact": 4,
      "abuse": 5,
      "blowback": 1
    },
    "etymology": "English: the office with a budget and no constituency - accountable to the appointment, not the public.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "A temporary condition in which an office holds power without a mandate: the title is real, the authority is borrowed, and the public has no lever short of a scandal."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "The press release says the administration rather than a name, and the brief is answered by whoever appointed them."
      },
      {
        "key": "expires",
        "label": "Expires",
        "type": "text",
        "value": "At the next appointment, at the next election that is not about them, or at the next scandal that makes them expendable."
      }
    ],
    "voice": "The press release says the administration rather than a name, and the brief is answered by whoever appointed them.",
    "senses": [
      "The condition of governing without having been on a ballot: the administrator, the commissioner, the special adviser, the board that sets the rate and answers to nobody who votes.",
      "It works because expertise is a real defence and a convenient one. Some offices should be insulated from the electorate - and the insulation is exactly what makes the office useful to the people who appointed it."
    ],
    "notes": [],
    "example": "\"Per the guidance issued by the office\" - an **unelected official** whose name nobody in the room could give, exercising a power nobody in the room could vote on.",
    "cite": null,
    "summary": "The condition of governing without having been on a ballot: the administrator, the commissioner, the special adviser, the board that sets the rate...",
    "og": "/og/buff/unelected-official.png?v=c551b9db",
    "definition": "The condition of governing without having been on a ballot: the administrator, the commissioner, the special adviser, the board that sets the rate and answers to nobody who votes.",
    "confusedWith": [
      {
        "term": "Recessure",
        "slug": "recessure",
        "tell": "Recessure is the appointment made while the chamber is empty; the unelected official is what the appointment leaves behind.",
        "path": "/abilities/recessure/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Nightdocket",
        "slug": "nightdocket",
        "path": "/abilities/nightdocket/",
        "kind": "ability"
      },
      {
        "term": "Lame duck",
        "slug": "lame-duck",
        "path": "/buffs/lame-duck/",
        "kind": "buff"
      }
    ],
    "edges": [],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "Unawares",
    "slug": "unawares",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/unawares.json",
    "path": "/moves/unawares/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": "/ˌʌn.əˈwɛəz/",
    "position": 23,
    "sort": {
      "impact": 4,
      "abuse": 5,
      "blowback": 3
    },
    "etymology": "From \"unawares\" - taken unawares - turned into a state a witness can occupy on purpose.",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "A decision that has come out, and a question about who made it."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "The answer is about information rather than the decision: I was not aware of that, it did not come to me, I was not briefed. Nobody in the chain was aware of the thing four people signed."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask who was aware, then produce the circulation list: the signature, the calendar entry, the meeting where it was agreed. Awareness leaves a paper trail, and the trail is the answer he did not give."
      }
    ],
    "voice": "The answer is about information rather than the decision: I was not aware of that, it did not come to me, I was not briefed. Nobody in the chain was aware of the thing four people signed.",
    "senses": [
      "The move of answering a question about a decision with a statement about knowledge: not \"we did it\" and not \"we did not\", but \"I was not aware\" - which is neither, and cannot be contradicted by the decision itself.",
      "It works because knowledge is the one fact only the actor can testify to, and the one fact that matters to culpability. A decision can be proved from the outside; awareness has to be admitted from the inside - so the move walks the question into the only room where he is the sole witness, and answers it there."
    ],
    "notes": [],
    "example": "\"The order went out under his signature, and by the afternoon he was **unawares** - not briefed, not told, not in the room where the four of them agreed it.\"",
    "cite": {
      "label": "Wikipedia · Plausible deniability",
      "url": "https://en.wikipedia.org/wiki/Plausible_deniability"
    },
    "summary": "The move of answering a question about a decision with a statement about knowledge: not \"we did it\" and not \"we did not\"...",
    "og": "/og/move/unawares.png?v=b80c9472",
    "definition": "The move of answering a question about a decision with a statement about knowledge: not \"we did it\" and not \"we did not\", but \"I was not aware\" - which is neither, and cannot be contradicted by the decision itself.",
    "confusedWith": [
      {
        "term": "Nonpology",
        "slug": "nonpology",
        "tell": "The nonpology apologizes for the reaction to the thing; the unawares never concedes that there was a thing.",
        "path": "/moves/nonpology/",
        "kind": "move"
      }
    ],
    "related": [
      {
        "term": "Secret meeting",
        "slug": "secret-meeting",
        "path": "/habitats/secret-meeting/",
        "kind": "habitat"
      },
      {
        "term": "Crookmaxxing",
        "slug": "crookmaxxing",
        "path": "/moves/crookmaxxing/",
        "kind": "move"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Shifting the burden of proof",
        "slug": "shifting-the-burden-of-proof",
        "path": "/fallacies/shifting-the-burden-of-proof/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argument from ignorance",
        "slug": "argument-from-ignorance",
        "path": "/fallacies/argument-from-ignorance/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "Plead the Fifth",
    "slug": "plead-the-fifth",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/plead-the-fifth.json",
    "path": "/moves/plead-the-fifth/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "verb phrase",
    "ipa": "/pliːd ðə fɪfθ/",
    "position": 24,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "From the Fifth Amendment, which says no person shall be compelled to witness against himself - a right, and now a move.",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "A question whose answer would be evidence, asked in a room where nobody is being prosecuted."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "The answer arrives as a procedure: on the advice of counsel, I decline to answer. It is the same sentence for every question, including the ones that would have cleared him, and it is never followed by a second sentence."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Take the questions the privilege cannot reach - the documents, the staff, the same question to the next witness - and read the refusal into the record by name. The Fifth protects the answer, not the fact that he would not give one."
      }
    ],
    "voice": "The answer arrives as a procedure: on the advice of counsel, I decline to answer. It is the same sentence for every question, including the ones that would have cleared him, and it is never followed by a second sentence.",
    "senses": [
      "The move of answering with a right: the question is put, and what comes back is the Fifth Amendment, in the voice of counsel, identically, for every question on the list.",
      "It works because the privilege is real, and it is his, and it turns a refusal into a status - the silence is lawful, so it cannot be held against him, and it cannot be read either. The right is old and this guide is not against it; the move is what the right becomes when it is the only sentence in the answer, offered in a hearing where what is at stake is a headline, not a cell."
    ],
    "notes": [],
    "example": "\"Forty questions and forty times he **pleaded the Fifth** - including the one about a meeting that was already in his own calendar.\"",
    "cite": {
      "label": "Legal Information Institute · Fifth Amendment",
      "url": "https://www.law.cornell.edu/constitution/fifth_amendment"
    },
    "summary": "The move of answering with a right: the question is put, and what comes back is the Fifth Amendment, in the voice of counsel, identically...",
    "og": "/og/move/plead-the-fifth.png?v=52021263",
    "definition": "The move of answering with a right: the question is put, and what comes back is the Fifth Amendment, in the voice of counsel, identically, for every question on the list.",
    "confusedWith": [
      {
        "term": "Unawares",
        "slug": "unawares",
        "tell": "The unawares claims he never knew; the Fifth says he knows and will not say. One leaves a hole in the record, the other puts a wall where the record should be.",
        "path": "/moves/unawares/",
        "kind": "move"
      }
    ],
    "related": [
      {
        "term": "Subpoenado",
        "slug": "subpoenado",
        "path": "/abilities/subpoenado/",
        "kind": "ability"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Thought-terminating cliché",
        "slug": "thought-terminating-cliche",
        "path": "/fallacies/thought-terminating-cliche/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The transcript",
        "slug": "the-transcript",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Depositioning",
    "slug": "depositioning",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/depositioning.json",
    "path": "/moves/depositioning/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun / verb",
    "ipa": "/ˌdɛp.əˈzɪʃ.ən.ɪŋ/",
    "position": 25,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 2
    },
    "etymology": "Blend of \"deposition\" + \"de-position\" - the move of taking a witness out of their position, one objection at a time.",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "A deposition where the witness's account is the thing that would settle it, and the clock belongs to the side that talks."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "The objections are spoken, not reserved: form, foundation, asked and answered, vague - each one a pause, each pause a page, and the instruction not to answer arrives before the answer does."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Object in one word and let the answer land on the record: objection, form, then the answer, then a ruling at the end. The derailment needs the objection to be a speech, and no rule requires a speech."
      }
    ],
    "voice": "The objections are spoken, not reserved: form, foundation, asked and answered, vague - each one a pause, each pause a page, and the instruction not to answer arrives before the answer does.",
    "senses": [
      "The move of derailing a deposition from inside the format: speaking objections, instructions not to answer, a break every twenty minutes, so that six hours of testimony produce a transcript with nothing in it that can be read out.",
      "It works because the record is the product, and a record can be made useless without being made wrong. Nothing in the transcript is false; it is only unreadable, and unreadable is enough."
    ],
    "notes": [],
    "example": "\"Six hours of **depositioning** produced four hundred pages, and the only complete answer in them was the witness's name.\"",
    "cite": {
      "label": "Legal Information Institute · Rule 30. Depositions by Oral Examination",
      "url": "https://www.law.cornell.edu/rules/frcp/rule_30"
    },
    "summary": "The move of derailing a deposition from inside the format: speaking objections, instructions not to answer, a break every twenty minutes...",
    "og": "/og/move/depositioning.png?v=a7551aba",
    "definition": "The move of derailing a deposition from inside the format: speaking objections, instructions not to answer, a break every twenty minutes, so that six hours of testimony produce a transcript with nothing in it that can be read out.",
    "confusedWith": [
      {
        "term": "Sealioning",
        "slug": "sealioning",
        "tell": "The sealion will not accept an answer and keeps asking; the depositioning will not allow an answer and keeps objecting.",
        "path": "/fallacies/sealioning/",
        "kind": "fallacy"
      },
      {
        "term": "Heckler's veto",
        "slug": "hecklers-veto",
        "tell": "The heckler's veto stops the room; the depositioning stops the record, and the room goes on looking orderly.",
        "path": "/moves/hecklers-veto/",
        "kind": "move"
      }
    ],
    "related": [
      {
        "term": "Subpoenado",
        "slug": "subpoenado",
        "path": "/abilities/subpoenado/",
        "kind": "ability"
      },
      {
        "term": "The transcript",
        "slug": "the-transcript",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argument from ignorance",
        "slug": "argument-from-ignorance",
        "path": "/fallacies/argument-from-ignorance/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "Two wrongs make a right",
    "slug": "two-wrongs-make-a-right",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/two-wrongs-make-a-right.json",
    "path": "/fallacies/two-wrongs-make-a-right/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 101,
    "sort": {
      "impact": 3,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "From the proverb, inverted: the move takes a well-known warning and uses it as a defence.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "One's own side has just been caught doing something."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The answer is a comparison, and the comparison is accurate."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Point out that both acts are still wrong, and that the ledger being even is not the same as it being clean."
      }
    ],
    "voice": "The answer is a comparison, and the comparison is accurate.",
    "senses": [
      "Defending an act by pointing at an equivalent act on the other side, as though symmetry settled the question.",
      "It works because fairness is a stronger instinct than consistency. The hearer wants the ledger balanced, and the sentence offers balance without ever asking whether either entry was wrong."
    ],
    "notes": [],
    "example": "*\"They gerrymandered too.\"* Both maps are still rigged; the sentence has only arranged for nobody to fix either.",
    "cite": {
      "label": "Wikipedia · Two wrongs make a right",
      "url": "https://en.wikipedia.org/wiki/Two_wrongs_make_a_right"
    },
    "summary": "Informal · Red herring fallacy: Defending an act by pointing at an equivalent act on the other side, as though symmetry settled the question.",
    "og": "/og/fallacy/two-wrongs-make-a-right.png?v=7891b8e6",
    "definition": "Defending an act by pointing at an equivalent act on the other side, as though symmetry settled the question.",
    "confusedWith": [
      {
        "term": "Ad hominem",
        "slug": "ad-hominem",
        "tell": "The tu quoque changes the subject to the accuser's conduct; ad hominem changes it to the accuser's character.",
        "path": "/fallacies/ad-hominem/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Special pleading",
        "slug": "special-pleading",
        "path": "/fallacies/special-pleading/",
        "kind": "fallacy"
      },
      {
        "term": "Whataboutism",
        "slug": "whataboutism",
        "path": "/fallacies/whataboutism/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Freeclaimant",
        "slug": "freeclaimant",
        "path": "/species/freeclaimant/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Hypocontortionist",
        "slug": "hypocontortionist",
        "path": "/species/hypocontortionist/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Crookmaxxing",
        "slug": "crookmaxxing",
        "path": "/moves/crookmaxxing/",
        "kind": "move"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      }
    ]
  },
  {
    "term": "Post hoc ergo propter hoc",
    "slug": "post-hoc-ergo-propter-hoc",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/post-hoc-ergo-propter-hoc.json",
    "path": "/fallacies/post-hoc-ergo-propter-hoc/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 102,
    "sort": {
      "impact": 3,
      "abuse": 3,
      "blowback": 4
    },
    "etymology": "Latin: \"after this, therefore because of this\" - the first reason children believe the rooster makes the sun rise.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Questionable cause"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "Two events happened in sequence and a cause is being claimed."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The evidence is the calendar, not the mechanism."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the mechanism and the comparison: what happened where the first event did not occur?"
      }
    ],
    "voice": "The evidence is the calendar, not the mechanism.",
    "senses": [
      "Concluding that one event caused another because it happened first.",
      "It works because sequence is the one causal cue an audience can observe directly. Order is visible; mechanism has to be argued, so order wins by default."
    ],
    "notes": [],
    "example": "*\"I took the supplement and the cough cleared in a week.\"* A week is also how long a cough lasts.",
    "cite": {
      "label": "Wikipedia · Post hoc ergo propter hoc",
      "url": "https://en.wikipedia.org/wiki/Post_hoc_ergo_propter_hoc"
    },
    "summary": "Informal · Questionable cause fallacy: Concluding that one event caused another because it happened first.",
    "og": "/og/fallacy/post-hoc-ergo-propter-hoc.png?v=bac35bac",
    "definition": "Concluding that one event caused another because it happened first.",
    "confusedWith": [
      {
        "term": "Cherry picking",
        "slug": "cherry-picking",
        "tell": "Post hoc invents a cause from sequence; cherry picking hides the cases where the sequence did not hold.",
        "path": "/fallacies/cherry-picking/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Slippery slope",
        "slug": "slippery-slope",
        "path": "/fallacies/slippery-slope/",
        "kind": "fallacy"
      },
      {
        "term": "Hasty generalization",
        "slug": "hasty-generalization",
        "path": "/fallacies/hasty-generalization/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Mythstorian",
        "slug": "mythstorian",
        "path": "/species/mythstorian/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Xenophobricator",
        "slug": "xenophobricator",
        "path": "/species/xenophobricator/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "The Feed",
        "slug": "the-feed",
        "path": "/habitats/the-feed/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Special pleading",
    "slug": "special-pleading",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/special-pleading.json",
    "path": "/fallacies/special-pleading/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 103,
    "sort": {
      "impact": 3,
      "abuse": 3,
      "blowback": 4
    },
    "etymology": "From law: a plea that asks the court to apply a different rule to this case, with no reason given for the exception.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Presumption"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A rule the speaker has just applied to someone else would now apply to the speaker."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The rule holds, except here, for reasons that are never stated as a rule."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what makes this case different in a way that could be written down and applied to everyone."
      }
    ],
    "voice": "The rule holds, except here, for reasons that are never stated as a rule.",
    "senses": [
      "Applying a standard to others while exempting oneself, without giving a reason that would not also exempt the others.",
      "It works because the exemption is usually framed as context. Every rule has context; the fallacy is invoking it only for one side."
    ],
    "notes": [],
    "example": "*\"Attacking a public official's family is out of bounds.\"* Said by the account that spent last spring on a mayor's brother.",
    "cite": {
      "label": "Wikipedia · Special pleading",
      "url": "https://en.wikipedia.org/wiki/Special_pleading"
    },
    "summary": "Informal · Presumption fallacy: Applying a standard to others while exempting oneself, without giving a reason that would not also exempt the others.",
    "og": "/og/fallacy/special-pleading.png?v=b9da63fc",
    "definition": "Applying a standard to others while exempting oneself, without giving a reason that would not also exempt the others.",
    "confusedWith": [
      {
        "term": "Two wrongs make a right",
        "slug": "two-wrongs-make-a-right",
        "tell": "Special pleading asks for an exemption from the standard; two wrongs argues the standard is void because someone else broke it.",
        "path": "/fallacies/two-wrongs-make-a-right/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Moving the goalposts",
        "slug": "moving-the-goalposts",
        "path": "/fallacies/moving-the-goalposts/",
        "kind": "fallacy"
      },
      {
        "term": "No true Scotsman",
        "slug": "no-true-scotsman",
        "path": "/fallacies/no-true-scotsman/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Honeymoan",
        "slug": "honeymoan",
        "path": "/buffs/honeymoan/",
        "kind": "buff"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Nightdocket",
        "slug": "nightdocket",
        "path": "/abilities/nightdocket/",
        "kind": "ability"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Hypocontortionist",
        "slug": "hypocontortionist",
        "path": "/species/hypocontortionist/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Bootcurious",
        "slug": "bootcurious",
        "path": "/buffs/bootcurious/",
        "kind": "buff"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Cronycle",
        "slug": "cronycle",
        "path": "/abilities/cronycle/",
        "kind": "ability"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Recessure",
        "slug": "recessure",
        "path": "/abilities/recessure/",
        "kind": "ability"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Signaway",
        "slug": "signaway",
        "path": "/abilities/signaway/",
        "kind": "ability"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Lame duck",
        "slug": "lame-duck",
        "path": "/buffs/lame-duck/",
        "kind": "buff"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Qualified immunity",
        "slug": "qualified-immunity",
        "path": "/abilities/qualified-immunity/",
        "kind": "ability"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Good ol' boys club",
        "slug": "good-ol-boys-club",
        "path": "/habitats/good-ol-boys-club/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      }
    ]
  },
  {
    "term": "Argument to moderation",
    "slug": "argument-to-moderation",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/argument-to-moderation.json",
    "path": "/fallacies/argument-to-moderation/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 104,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Also the middle ground fallacy: the midpoint between two positions is treated as the truth by construction.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Presumption"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "Two positions are on the table and the speaker wants to look reasonable."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The recommendation is arithmetic - halfway - rather than an account of what is true."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask which position the evidence supports. A compromise between a measured claim and a fabricated one is a partial fabrication."
      }
    ],
    "voice": "The recommendation is arithmetic - halfway - rather than an account of what is true.",
    "senses": [
      "Assuming that the correct answer must lie between two stated positions, regardless of what either position says.",
      "It works because compromise is a genuine virtue in negotiation. The sentence borrows that virtue for questions of fact, where the midpoint of true and false is still false."
    ],
    "notes": [],
    "example": "*\"One side says the water is safe, the other says it is poison - surely the truth is in the middle.\"* The test results are not in the middle; they are in the lab.",
    "cite": {
      "label": "Wikipedia · Argument to moderation",
      "url": "https://en.wikipedia.org/wiki/Argument_to_moderation"
    },
    "summary": "Informal · Presumption fallacy: Assuming that the correct answer must lie between two stated positions, regardless of what either position says.",
    "og": "/og/fallacy/argument-to-moderation.png?v=2713118d",
    "definition": "Assuming that the correct answer must lie between two stated positions, regardless of what either position says.",
    "confusedWith": [
      {
        "term": "False equivalence",
        "slug": "false-equivalence",
        "tell": "Equivalence says the two sides are equally wrong; moderation says the truth is arithmetically between them.",
        "path": "/fallacies/false-equivalence/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "False dilemma",
        "slug": "false-dilemma",
        "path": "/fallacies/false-dilemma/",
        "kind": "fallacy"
      },
      {
        "term": "Nirvana fallacy",
        "slug": "nirvana-fallacy",
        "path": "/fallacies/nirvana-fallacy/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Bothsidesing",
        "slug": "bothsidesing",
        "path": "/moves/bothsidesing/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Capitulectual",
        "slug": "capitulectual",
        "path": "/species/capitulectual/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      }
    ]
  },
  {
    "term": "False balance",
    "slug": "false-balance",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/false-balance.json",
    "path": "/fallacies/false-balance/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 105,
    "sort": {
      "impact": 5,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "Also bothsidesism: the studio graph with two guests, as though the shape of the panel were the shape of the evidence.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Statistical"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "One position is supported by the evidence and the other by its existence."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The two sides get the same airtime, and the audience infers the same standing."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what the evidence weighs, not what the panel looks like. Balance is about who gets heard; accuracy is about what is true."
      }
    ],
    "voice": "The two sides get the same airtime, and the audience infers the same standing.",
    "senses": [
      "Presenting two sides as equally supported when the evidence is lopsided, because a balanced panel feels fairer than an accurate one.",
      "It works because fairness is a real journalistic virtue and symmetry looks like it. But a coin that lands heads ninety times out of a hundred is not evenly disputed, and equal time misrepresents it as such."
    ],
    "notes": [],
    "example": "*\"Some say the bridge is safe, others say it will fall.\"* One of those groups has the inspection report.",
    "cite": {
      "label": "Wikipedia · False balance",
      "url": "https://en.wikipedia.org/wiki/False_balance"
    },
    "summary": "Informal · Statistical fallacy: Presenting two sides as equally supported when the evidence is lopsided, because a balanced panel feels fairer...",
    "og": "/og/fallacy/false-balance.png?v=9af71485",
    "definition": "Presenting two sides as equally supported when the evidence is lopsided, because a balanced panel feels fairer than an accurate one.",
    "confusedWith": [
      {
        "term": "False equivalence",
        "slug": "false-equivalence",
        "tell": "Equivalence says the two claims are alike; false balance gives them alike treatment and lets the audience draw the first conclusion.",
        "path": "/fallacies/false-equivalence/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Argument to moderation",
        "slug": "argument-to-moderation",
        "path": "/fallacies/argument-to-moderation/",
        "kind": "fallacy"
      },
      {
        "term": "Bothsidesing",
        "slug": "bothsidesing",
        "path": "/moves/bothsidesing/",
        "kind": "move"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Bothsidesing",
        "slug": "bothsidesing",
        "path": "/moves/bothsidesing/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Capitulectual",
        "slug": "capitulectual",
        "path": "/species/capitulectual/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      }
    ]
  },
  {
    "term": "Argument from silence",
    "slug": "argument-from-silence",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/argument-from-silence.json",
    "path": "/fallacies/argument-from-silence/",
    "chapter": "hypocrisy-revisionism",
    "chapterRoman": "III",
    "chapterTitle": "Hypocrisy, Revisionism & Authoritarian Submission",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 106,
    "sort": {
      "impact": 3,
      "abuse": 2,
      "blowback": 4
    },
    "etymology": "Latin: argumentum ex silentio - nothing was said, so the nothing is read as a statement.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Relevance"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A record is missing and a conclusion is convenient."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The argument rests on what nobody wrote down."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask whether anyone would have written it down. If the answer is no, the silence is not evidence of anything."
      }
    ],
    "voice": "The argument rests on what nobody wrote down.",
    "senses": [
      "Concluding something from the absence of a record, when the record would not have mentioned it either way.",
      "It works because silence is genuinely informative sometimes. Whether it is depends entirely on whether the silence was supposed to be broken, and that question is the one the sentence skips."
    ],
    "notes": [],
    "example": "*\"No complaints were filed, so everyone was satisfied.\"* Nobody knew there was a form.",
    "cite": {
      "label": "Wikipedia · Argument from silence",
      "url": "https://en.wikipedia.org/wiki/Argument_from_silence"
    },
    "summary": "Informal · Relevance fallacy: Concluding something from the absence of a record, when the record would not have mentioned it either way.",
    "og": "/og/fallacy/argument-from-silence.png?v=ca87a1a8",
    "definition": "Concluding something from the absence of a record, when the record would not have mentioned it either way.",
    "confusedWith": [
      {
        "term": "Argument from ignorance",
        "slug": "argument-from-ignorance",
        "tell": "Ignorance is about missing evidence in general; silence is about a specific record that was never kept.",
        "path": "/fallacies/argument-from-ignorance/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Survivorship bias",
        "slug": "survivorship-bias",
        "path": "/fallacies/survivorship-bias/",
        "kind": "fallacy"
      },
      {
        "term": "Shifting the burden of proof",
        "slug": "shifting-the-burden-of-proof",
        "path": "/fallacies/shifting-the-burden-of-proof/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Pocketveto",
        "slug": "pocketveto",
        "path": "/abilities/pocketveto/",
        "kind": "ability"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Friday news dump",
        "slug": "friday-news-dump",
        "path": "/moves/friday-news-dump/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Bootcurious",
        "slug": "bootcurious",
        "path": "/buffs/bootcurious/",
        "kind": "buff"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Blueslip",
        "slug": "blueslip",
        "path": "/abilities/blueslip/",
        "kind": "ability"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "SLAPP",
        "slug": "slapp",
        "path": "/abilities/slapp/",
        "kind": "ability"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "NDA",
        "slug": "nda",
        "path": "/abilities/nda/",
        "kind": "ability"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Group chat",
        "slug": "group-chat",
        "path": "/habitats/group-chat/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      }
    ]
  },
  {
    "term": "Xenophobricator",
    "slug": "xenophobricator",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/xenophobricator.json",
    "path": "/species/xenophobricator/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˌzɛn.əˈfoʊ.brɪ.keɪ.tər/",
    "position": 1,
    "sort": {
      "impact": 5,
      "abuse": 4,
      "blowback": 5
    },
    "etymology": "Blend of \"xenophobe\" + \"fabricator\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A census, a lease, or a school roster that has just made a change visible."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"They're taking over.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Manufactures the threat, then fears it",
          "Recycles an older panic",
          "Numbers never sourced"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the number and the year. A panic that cannot produce a denominator is a rumour with a map."
      }
    ],
    "voice": "\"They're taking over.\"",
    "senses": [
      "The pattern of explaining a complex failure by the presence of a small group: the budget, the waiting list, or the roster attributed to the newest arrivals.",
      "It works because a scapegoat supplies a cause where the real one is diffuse - and a denominator is the one thing a panic never volunteers."
    ],
    "notes": [],
    "example": "\"A shortfall nobody can explain and a small group close at hand: the **xenophobricator** produces a cause from the nearest difference and never produces the number.\"",
    "cite": null,
    "summary": "The pattern of explaining a complex failure by the presence of a small group: the budget, the waiting list, or the roster attributed to the newest...",
    "og": "/og/species/xenophobricator.png?v=2ff05ab9",
    "definition": "The pattern of explaining a complex failure by the presence of a small group: the budget, the waiting list, or the roster attributed to the newest arrivals.",
    "confusedWith": [
      {
        "term": "Dramagogue",
        "slug": "dramagogue",
        "tell": "The xenophobricator needs a specific outsider; the dramagogue only needs a crowd.",
        "path": "/species/dramagogue/",
        "kind": "species"
      },
      {
        "term": "Ismatic",
        "slug": "ismatic",
        "tell": "The xenophobricator names a suspect; the ismatic names a slogan. One blames a group for the outcome, the other blames the outcome with a group's word.",
        "path": "/species/ismatic/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Angrineer",
        "slug": "angrineer",
        "path": "/species/angrineer/",
        "kind": "species"
      },
      {
        "term": "The statistician",
        "slug": "the-statistician",
        "path": "/keystones/the-statistician/",
        "kind": "keystone"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Hasty generalization",
        "slug": "hasty-generalization",
        "path": "/fallacies/hasty-generalization/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Association fallacy",
        "slug": "association-fallacy",
        "path": "/fallacies/association-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to motive",
        "slug": "appeal-to-motive",
        "path": "/fallacies/appeal-to-motive/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Post hoc ergo propter hoc",
        "slug": "post-hoc-ergo-propter-hoc",
        "path": "/fallacies/post-hoc-ergo-propter-hoc/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Base rate fallacy",
        "slug": "base-rate-fallacy",
        "path": "/fallacies/base-rate-fallacy/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Rally",
        "slug": "rally",
        "path": "/habitats/rally/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The statistician",
        "slug": "the-statistician",
        "path": "/keystones/the-statistician/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Dramagogue",
    "slug": "dramagogue",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/dramagogue.json",
    "path": "/species/dramagogue/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˈdræm.ə.ɡɒɡ/",
    "position": 2,
    "sort": {
      "impact": 5,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "Blend of \"drama\" + \"demagogue\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A crisis real enough to sell, and an audience that has already been frightened once."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Everything you know is a lie.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Theatrical, never specific",
          "Apocalypse on a schedule",
          "Sells the cure"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for one verifiable thing: a name, a date, a document. An apocalypse on a schedule never survives a specific question."
      }
    ],
    "voice": "\"Everything you know is a lie.\"",
    "senses": [
      "The pattern of converting a real worry into an apocalypse: the threat escalated until it explains everything, and the remedy escalated with it.",
      "It works because fear is the cheapest way to hold attention, and an emergency is the fastest route to powers that would otherwise need an argument."
    ],
    "notes": [],
    "example": "\"A routine permit, a changed bus route, a new sign on the corner: the **dramagogue** takes the smallest administrative fact in the room and returns it as the end of a civilisation.\"",
    "cite": null,
    "summary": "The pattern of converting a real worry into an apocalypse: the threat escalated until it explains everything, and the remedy escalated with it.",
    "og": "/og/species/dramagogue.png?v=a7e1aff2",
    "definition": "The pattern of converting a real worry into an apocalypse: the threat escalated until it explains everything, and the remedy escalated with it.",
    "confusedWith": [
      {
        "term": "Angrineer",
        "slug": "angrineer",
        "tell": "The dramagogue sells the apocalypse; the angrineer sells the anger you feel waiting for it.",
        "path": "/species/angrineer/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Xenophobricator",
        "slug": "xenophobricator",
        "path": "/species/xenophobricator/",
        "kind": "species"
      },
      {
        "term": "Martyrholic",
        "slug": "martyrholic",
        "path": "/species/martyrholic/",
        "kind": "species"
      },
      {
        "term": "The public defender",
        "slug": "the-public-defender",
        "path": "/keystones/the-public-defender/",
        "kind": "keystone"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to fear",
        "slug": "appeal-to-fear",
        "path": "/fallacies/appeal-to-fear/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to consequences",
        "slug": "appeal-to-consequences",
        "path": "/fallacies/appeal-to-consequences/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to motive",
        "slug": "appeal-to-motive",
        "path": "/fallacies/appeal-to-motive/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Slippery slope",
        "slug": "slippery-slope",
        "path": "/fallacies/slippery-slope/",
        "kind": "fallacy"
      },
      {
        "rel": "performs",
        "label": "Performs",
        "term": "WMD mongering",
        "slug": "wmd-mongering",
        "path": "/moves/wmd-mongering/",
        "kind": "move"
      },
      {
        "rel": "uses",
        "label": "Uses",
        "term": "Forever war",
        "slug": "forever-war",
        "path": "/abilities/forever-war/",
        "kind": "ability"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Rally",
        "slug": "rally",
        "path": "/habitats/rally/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The public defender",
        "slug": "the-public-defender",
        "path": "/keystones/the-public-defender/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Angrineer",
    "slug": "angrineer",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/angrineer.json",
    "path": "/species/angrineer/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˌæŋ.ɡrɪˈnɪər/",
    "position": 3,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "Blend of \"anger\" + \"engineer\" - one who builds anger on a schedule and invoices the attention",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A segment that has to hold an audience across a commercial break."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Are you angry yet?\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Outrage as a business model",
          "Never satisfied, always fed",
          "Monetizes the wound"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what the anger is for. Outrage that cannot name a remedy is a product, not a politics."
      }
    ],
    "voice": "\"Are you angry yet?\"",
    "senses": [
      "The pattern of producing anger as a product: the segment timed to the break, the grievance renewed on schedule, the remedy never named.",
      "It works because outrage travels further than explanation and needs no conclusion - so the one thing it must never supply is the thing that would end it."
    ],
    "notes": [],
    "example": "\"A segment built to end at the break, a grievance renewed on schedule, a remedy that never arrives: the **angrineer** manufactures the anger and invoices the attention.\"",
    "cite": null,
    "summary": "The pattern of producing anger as a product: the segment timed to the break, the grievance renewed on schedule, the remedy never named.",
    "og": "/og/species/angrineer.png?v=a6e4b5f5",
    "definition": "The pattern of producing anger as a product: the segment timed to the break, the grievance renewed on schedule, the remedy never named.",
    "confusedWith": [
      {
        "term": "Dramagogue",
        "slug": "dramagogue",
        "tell": "The dramagogue wants your fear; the angrineer wants your feed.",
        "path": "/species/dramagogue/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Crookmaxxing",
        "slug": "crookmaxxing",
        "path": "/moves/crookmaxxing/",
        "kind": "move"
      },
      {
        "term": "Slopagandist",
        "slug": "slopagandist",
        "path": "/species/slopagandist/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to fear",
        "slug": "appeal-to-fear",
        "path": "/fallacies/appeal-to-fear/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to emotion",
        "slug": "appeal-to-emotion",
        "path": "/fallacies/appeal-to-emotion/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "The Feed",
        "slug": "the-feed",
        "path": "/habitats/the-feed/",
        "kind": "habitat"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Rally",
        "slug": "rally",
        "path": "/habitats/rally/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Notice and comment",
        "slug": "notice-and-comment",
        "path": "/remedies/notice-and-comment/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Martyrholic",
    "slug": "martyrholic",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/martyrholic.json",
    "path": "/species/martyrholic/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˌmɑːr.tərˈhɒl.ɪk/",
    "position": 4,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Blend of \"martyr\" + \"-holic\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A criticism that has just been made, accurately, in front of witnesses."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"So I'm the bad guy now?\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Persecuted by a policy they wrote",
          "Suffers loudly, profits quietly",
          "Never the aggressor in their own story"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Name the act, not the person, and refuse to argue about who suffers more. Suffering is not a rebuttal."
      }
    ],
    "voice": "\"So I'm the bad guy now?\"",
    "senses": [
      "The pattern of meeting a criticism with a wound: the accurate point answered by the size of the speaker's suffering.",
      "It works because suffering cannot be measured in public, so the argument is moved to ground where no evidence can be produced - and the criticism is left unanswered while it is being deplored."
    ],
    "notes": [],
    "example": "\"Comfortable, unharmed, and entirely certain the library, the school board, and the weather report are all aimed at him personally - the **martyrholic** needs a wound the way other people need a reason.\"",
    "cite": null,
    "summary": "The pattern of meeting a criticism with a wound: the accurate point answered by the size of the speaker's suffering.",
    "og": "/og/species/martyrholic.png?v=7ae44fba",
    "definition": "The pattern of meeting a criticism with a wound: the accurate point answered by the size of the speaker's suffering.",
    "confusedWith": [
      {
        "term": "Plutomartyr",
        "slug": "plutomartyr",
        "tell": "Both suffer in public; the martyrholic has no jet.",
        "path": "/species/plutomartyr/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Dramagogue",
        "slug": "dramagogue",
        "path": "/species/dramagogue/",
        "kind": "species"
      },
      {
        "term": "Cross-examination",
        "slug": "cross-examination",
        "path": "/remedies/cross-examination/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Anecdotal evidence",
        "slug": "anecdotal-evidence",
        "path": "/fallacies/anecdotal-evidence/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to emotion",
        "slug": "appeal-to-emotion",
        "path": "/fallacies/appeal-to-emotion/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to pity",
        "slug": "appeal-to-pity",
        "path": "/fallacies/appeal-to-pity/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Kafka trap",
        "slug": "kafka-trap",
        "path": "/fallacies/kafka-trap/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Perp walk",
        "slug": "perp-walk",
        "path": "/habitats/perp-walk/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Cross-examination",
        "slug": "cross-examination",
        "path": "/remedies/cross-examination/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Algodemic",
    "slug": "algodemic",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/algodemic.json",
    "path": "/species/algodemic/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˌæl.ɡoʊˈdɛm.ɪk/",
    "position": 5,
    "sort": {
      "impact": 5,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "Blend of \"algorithm\" + \"academic\" / \"pandemic\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A decision that has to look evidence-based, and a chart that arrived without its context."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"The data doesn't lie.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "A chart with no axis",
          "One study, no authors",
          "Cites a preprint that does not exist"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the axis, the sample, and where the number came from. A chart that cannot produce them is a poster, not a finding."
      }
    ],
    "voice": "\"The data doesn't lie.\"",
    "senses": [
      "The pattern of assembling a worldview from what the feed supplied: unrelated dots connected, context stripped, the conclusion arriving first.",
      "It works because recommendation systems are optimised for the next click rather than the last fact, so a curiosity can be walked - one suggestion at a time - into a cosmology."
    ],
    "notes": [],
    "example": "\"'I escaped the matrix', delivered word for word from a supplement-selling YouTube algorithm: the **algodemic** assembles a worldview from what the feed supplied and calls the assembly independent thought.\"",
    "cite": null,
    "summary": "The pattern of assembling a worldview from what the feed supplied: unrelated dots connected, context stripped, the conclusion arriving first.",
    "og": "/og/species/algodemic.png?v=bc64a761",
    "definition": "The pattern of assembling a worldview from what the feed supplied: unrelated dots connected, context stripped, the conclusion arriving first.",
    "confusedWith": [
      {
        "term": "Bleatkeeper",
        "slug": "bleatkeeper",
        "tell": "The bleatkeeper trusts nothing; the algodemic trusts one chart he cannot read.",
        "path": "/species/bleatkeeper/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Trust-Me-Brofessor",
        "slug": "trust-me-brofessor",
        "path": "/species/trust-me-brofessor/",
        "kind": "species"
      },
      {
        "term": "Angrineer",
        "slug": "angrineer",
        "path": "/species/angrineer/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Cherry picking",
        "slug": "cherry-picking",
        "path": "/fallacies/cherry-picking/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Survivorship bias",
        "slug": "survivorship-bias",
        "path": "/fallacies/survivorship-bias/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Ad nauseam",
        "slug": "ad-nauseam",
        "path": "/fallacies/ad-nauseam/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to novelty",
        "slug": "appeal-to-novelty",
        "path": "/fallacies/appeal-to-novelty/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Base rate fallacy",
        "slug": "base-rate-fallacy",
        "path": "/fallacies/base-rate-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "McNamara fallacy",
        "slug": "mcnamara-fallacy",
        "path": "/fallacies/mcnamara-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Normalcy bias",
        "slug": "normalcy-bias",
        "path": "/fallacies/normalcy-bias/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "The Feed",
        "slug": "the-feed",
        "path": "/habitats/the-feed/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Lateral reading",
        "slug": "lateral-reading",
        "path": "/remedies/lateral-reading/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Plutomartyr",
    "slug": "plutomartyr",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/plutomartyr.json",
    "path": "/species/plutomartyr/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˈpluː.toʊ.ˌmɑːr.tər/",
    "position": 6,
    "sort": {
      "impact": 3,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "Blend of \"plutocrat\" + \"martyr\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A tax or a regulation that has just been applied to someone with a lawyer."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"They're coming for people like me.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Wealth worn as hardship",
          "Persecution with a legal team",
          "Suffers in a private jet"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what is being taken, and by whom. Hardship with a legal team is a negotiating position."
      }
    ],
    "voice": "\"They're coming for people like me.\"",
    "senses": [
      "The pattern of converting accountability into persecution: the subpoena, the audit, or the declined invitation described as a campaign against the speaker.",
      "It works because the powerful are rarely inconvenienced, so any inconvenience reads as extraordinary - and a grievance is the cheapest available evidence of virtue."
    ],
    "notes": [],
    "example": "\"A subpoena, an audit, a declined invitation, each one described to the audience as a campaign against the speaker: the **plutomartyr** converts being asked a question into being persecuted.\"",
    "cite": null,
    "summary": "The pattern of converting accountability into persecution: the subpoena, the audit, or the declined invitation described as a campaign against...",
    "og": "/og/species/plutomartyr.png?v=91891754",
    "definition": "The pattern of converting accountability into persecution: the subpoena, the audit, or the declined invitation described as a campaign against the speaker.",
    "confusedWith": [
      {
        "term": "Martyrholic",
        "slug": "martyrholic",
        "tell": "The martyrholic is persecuted by a policy; the plutomartyr is persecuted by a tax rate.",
        "path": "/species/martyrholic/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Bootcurious",
        "slug": "bootcurious",
        "path": "/buffs/bootcurious/",
        "kind": "buff"
      },
      {
        "term": "Indictbump",
        "slug": "indictbump",
        "path": "/buffs/indictbump/",
        "kind": "buff"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "False equivalence",
        "slug": "false-equivalence",
        "path": "/fallacies/false-equivalence/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to emotion",
        "slug": "appeal-to-emotion",
        "path": "/fallacies/appeal-to-emotion/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to pity",
        "slug": "appeal-to-pity",
        "path": "/fallacies/appeal-to-pity/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to consequences",
        "slug": "appeal-to-consequences",
        "path": "/fallacies/appeal-to-consequences/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Kafka trap",
        "slug": "kafka-trap",
        "path": "/fallacies/kafka-trap/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Nirvana fallacy",
        "slug": "nirvana-fallacy",
        "path": "/fallacies/nirvana-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Just-world hypothesis",
        "slug": "just-world-hypothesis",
        "path": "/fallacies/just-world-hypothesis/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Rubber chicken circuit",
        "slug": "rubber-chicken-circuit",
        "path": "/habitats/rubber-chicken-circuit/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The caseworker",
        "slug": "the-caseworker",
        "path": "/keystones/the-caseworker/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Slopagandist",
    "slug": "slopagandist",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/slopagandist.json",
    "path": "/species/slopagandist/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˈslɒp.ə.ˌɡæn.dɪst/",
    "position": 7,
    "sort": {
      "impact": 5,
      "abuse": 5,
      "blowback": 2
    },
    "etymology": "Blend of \"slop\" + \"propagandist\"",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A feed that needs volume, and a story that needs only to be published."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Sources say.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Volume over verification",
          "Written by no one, read by millions",
          "Corrections never issued"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask who wrote it and who would correct it. A byline and a corrections policy are the two things slop cannot fake for long."
      }
    ],
    "voice": "\"Sources say.\"",
    "senses": [
      "The pattern of publishing at the speed of the feed: the claim generated, the byline optional, the correction never written because nobody was accountable for the piece.",
      "It works because volume beats verification on a time budget - a fact-checker answers one item while the pipeline ships twenty - so the race is lost before it is run."
    ],
    "notes": [],
    "example": "\"Twelve accounts, one prompt, four hundred posts before lunch: the **slopagandist** ships what nobody has read, at a speed that makes reading it somebody else's problem.\"",
    "cite": null,
    "summary": "The pattern of publishing at the speed of the feed: the claim generated, the byline optional, the correction never written because nobody was...",
    "og": "/og/species/slopagandist.png?v=0f377e22",
    "definition": "The pattern of publishing at the speed of the feed: the claim generated, the byline optional, the correction never written because nobody was accountable for the piece.",
    "confusedWith": [
      {
        "term": "Algodemic",
        "slug": "algodemic",
        "tell": "The algodemic believes the nonsense; the slopagandist bills for it.",
        "path": "/species/algodemic/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Angrineer",
        "slug": "angrineer",
        "path": "/species/angrineer/",
        "kind": "species"
      },
      {
        "term": "Perp walk",
        "slug": "perp-walk",
        "path": "/habitats/perp-walk/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Proof by assertion",
        "slug": "proof-by-assertion",
        "path": "/fallacies/proof-by-assertion/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Moving the goalposts",
        "slug": "moving-the-goalposts",
        "path": "/fallacies/moving-the-goalposts/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Ad nauseam",
        "slug": "ad-nauseam",
        "path": "/fallacies/ad-nauseam/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Thought-terminating cliché",
        "slug": "thought-terminating-cliche",
        "path": "/fallacies/thought-terminating-cliche/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Gish gallop",
        "slug": "gish-gallop",
        "path": "/fallacies/gish-gallop/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "McNamara fallacy",
        "slug": "mcnamara-fallacy",
        "path": "/fallacies/mcnamara-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Shifting baseline",
        "slug": "shifting-baseline",
        "path": "/fallacies/shifting-baseline/",
        "kind": "fallacy"
      },
      {
        "rel": "uses",
        "label": "Uses",
        "term": "Lobbyism",
        "slug": "lobbyism",
        "path": "/abilities/lobbyism/",
        "kind": "ability"
      },
      {
        "rel": "uses",
        "label": "Uses",
        "term": "Climate hoax",
        "slug": "climate-hoax",
        "path": "/abilities/climate-hoax/",
        "kind": "ability"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "The Feed",
        "slug": "the-feed",
        "path": "/habitats/the-feed/",
        "kind": "habitat"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Perp walk",
        "slug": "perp-walk",
        "path": "/habitats/perp-walk/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The editor",
        "slug": "the-editor",
        "path": "/keystones/the-editor/",
        "kind": "keystone"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The second source",
        "slug": "the-second-source",
        "path": "/remedies/the-second-source/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Cable panel",
    "slug": "cable-panel",
    "kind": "habitat",
    "kindLabel": "Habitat",
    "source": "data/entries/habitats/cable-panel.json",
    "path": "/habitats/cable-panel/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˈkeɪ.bəl ˈpæn.əl/",
    "position": 8,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 2
    },
    "etymology": "English: a panel is a flat board, and then a group of people arranged in front of one.",
    "identification": [
      {
        "key": "carriers",
        "label": "Carriers",
        "type": "text",
        "value": "The 8pm segment, the Sunday show, the podcast studio with four microphones and no clock."
      },
      {
        "key": "economics",
        "label": "Economics",
        "type": "text",
        "value": "Ad rates, and a book deal for whoever shouts the most quotable thing."
      },
      {
        "key": "signature",
        "label": "Signature",
        "type": "text",
        "value": "Four people, one topic, and a countdown to the break."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "The transcript, read the next morning. The format is built for the moment it airs; the transcript is built for the day after."
      }
    ],
    "voice": "Four people, one topic, and a countdown to the break.",
    "senses": [
      "A produced argument: a fixed panel, a fixed clock, and a topic chosen for heat rather than for answerability.",
      "It rewards the claim that fits before the break. A false claim costs nothing inside ninety seconds and an answer costs most of them, so the format systematically favours the gallop over the reply."
    ],
    "notes": [],
    "example": "\"Ninety seconds, four panellists, eleven claims on the **cable panel**, and a hard break before anyone could ask what the second one meant.\"",
    "cite": {
      "label": "Wikipedia · Panel discussion",
      "url": "https://en.wikipedia.org/wiki/Panel_discussion"
    },
    "summary": "A produced argument: a fixed panel, a fixed clock, and a topic chosen for heat rather than for answerability.",
    "og": "/og/habitat/cable-panel.png?v=64a1a906",
    "definition": "A produced argument: a fixed panel, a fixed clock, and a topic chosen for heat rather than for answerability.",
    "confusedWith": [
      {
        "term": "Comment section",
        "slug": "comment-section",
        "tell": "The panel is produced and timed; the comment section is neither. Both punish the answer and reward the claim.",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      }
    ],
    "related": [
      {
        "term": "Patriotainment",
        "slug": "patriotainment",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      },
      {
        "term": "School board meeting",
        "slug": "school-board-meeting",
        "path": "/habitats/school-board-meeting/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Gish gallop",
        "slug": "gish-gallop",
        "path": "/fallacies/gish-gallop/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "False balance",
        "slug": "false-balance",
        "path": "/fallacies/false-balance/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Ad nauseam",
        "slug": "ad-nauseam",
        "path": "/fallacies/ad-nauseam/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Appeal to ridicule",
        "slug": "appeal-to-ridicule",
        "path": "/fallacies/appeal-to-ridicule/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Loaded question",
        "slug": "loaded-question",
        "path": "/fallacies/loaded-question/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Proof by assertion",
        "slug": "proof-by-assertion",
        "path": "/fallacies/proof-by-assertion/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Nonpology",
        "slug": "nonpology",
        "path": "/moves/nonpology/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "The fallacy fallacy",
        "slug": "the-fallacy-fallacy",
        "path": "/fallacies/the-fallacy-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Biasographer",
        "slug": "biasographer",
        "path": "/species/biasographer/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Equivangelist",
        "slug": "equivangelist",
        "path": "/species/equivangelist/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Gallopologist",
        "slug": "gallopologist",
        "path": "/species/gallopologist/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Appeal to authority",
        "slug": "appeal-to-authority",
        "path": "/fallacies/appeal-to-authority/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Argument to moderation",
        "slug": "argument-to-moderation",
        "path": "/fallacies/argument-to-moderation/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "False equivalence",
        "slug": "false-equivalence",
        "path": "/fallacies/false-equivalence/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Texas sharpshooter fallacy",
        "slug": "texas-sharpshooter-fallacy",
        "path": "/fallacies/texas-sharpshooter-fallacy/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The transcript",
        "slug": "the-transcript",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Group chat",
    "slug": "group-chat",
    "kind": "habitat",
    "kindLabel": "Habitat",
    "source": "data/entries/habitats/group-chat.json",
    "path": "/habitats/group-chat/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˈɡruːp tʃæt/",
    "position": 9,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 1
    },
    "etymology": "English: a chat that is also a group, which is the whole problem.",
    "identification": [
      {
        "key": "carriers",
        "label": "Carriers",
        "type": "text",
        "value": "The family thread, the neighbours' thread, the school parents' thread, and the one with the uncle."
      },
      {
        "key": "economics",
        "label": "Economics",
        "type": "text",
        "value": "Free, which is why it is where the forward lives and the correction never arrives."
      },
      {
        "key": "signature",
        "label": "Signature",
        "type": "text",
        "value": "A screenshot, a forward, and no link."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "The screenshot, sent to the whole chat. A group where nothing can be quoted is a group where a rumour can live indefinitely."
      }
    ],
    "voice": "A screenshot, a forward, and no link.",
    "senses": [
      "A private, high-trust, low-correction forum - the room where a claim arrives from someone you love and is therefore not audited.",
      "It exploits trust rather than speed. Nobody fact-checks their aunt, so the habitat runs almost entirely on Appeals to Authority and Pity, and the correction that would fix it never gets forwarded."
    ],
    "notes": [],
    "example": "\"Three forwards before breakfast in the **group chat**: one about a bank, one about a vaccine, one about a school - all from the same uncle, none with a link.\"",
    "cite": {
      "label": "Wikipedia · Group chat",
      "url": "https://en.wikipedia.org/wiki/Group_chat"
    },
    "summary": "A private, high-trust, low-correction forum - the room where a claim arrives from someone you love and is therefore not audited.",
    "og": "/og/habitat/group-chat.png?v=4a9de6e8",
    "definition": "A private, high-trust, low-correction forum - the room where a claim arrives from someone you love and is therefore not audited.",
    "confusedWith": [
      {
        "term": "Comment section",
        "slug": "comment-section",
        "tell": "The comment section is public and adversarial; the group chat is private and trusting. Same fallacies, opposite selection pressure.",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      }
    ],
    "related": [
      {
        "term": "Patriotainment",
        "slug": "patriotainment",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      },
      {
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "houses",
        "label": "Houses",
        "term": "False attribution",
        "slug": "false-attribution",
        "path": "/fallacies/false-attribution/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Appeal to pity",
        "slug": "appeal-to-pity",
        "path": "/fallacies/appeal-to-pity/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Argument from silence",
        "slug": "argument-from-silence",
        "path": "/fallacies/argument-from-silence/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Thought-terminating cliché",
        "slug": "thought-terminating-cliche",
        "path": "/fallacies/thought-terminating-cliche/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Whataboutism",
        "slug": "whataboutism",
        "path": "/fallacies/whataboutism/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Appeal to tradition",
        "slug": "appeal-to-tradition",
        "path": "/fallacies/appeal-to-tradition/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Passoffist",
        "slug": "passoffist",
        "path": "/species/passoffist/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Anecdotal evidence",
        "slug": "anecdotal-evidence",
        "path": "/fallacies/anecdotal-evidence/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Hasty generalization",
        "slug": "hasty-generalization",
        "path": "/fallacies/hasty-generalization/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Poisoning the well",
        "slug": "poisoning-the-well",
        "path": "/fallacies/poisoning-the-well/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Association fallacy",
        "slug": "association-fallacy",
        "path": "/fallacies/association-fallacy/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The transcript",
        "slug": "the-transcript",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Bluecheck",
    "slug": "bluecheck",
    "kind": "buff",
    "kindLabel": "Buff",
    "source": "data/entries/buffs/bluecheck.json",
    "path": "/buffs/bluecheck/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˈbluː.tʃɛk/",
    "position": 10,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Blend of \"blue check\" + the verb \"to check\" - the mark and the act of vouching",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Raises the price of contradicting the bearer, because the platform has already vouched for them."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "A small blue tick, a large claim, and a reply that begins \"as a verified-\""
      },
      {
        "key": "expires",
        "label": "Expires",
        "type": "text",
        "value": "When the platform sells the mark to anyone, which is the same week it stops meaning anything."
      }
    ],
    "voice": "A small blue tick, a large claim, and a reply that begins \"as a verified-\"",
    "senses": [
      "A temporary platform condition in which the site's own endorsement is mistaken for the reader's: the tick says the account is real, and gets heard as the account being right.",
      "It works because verification is a claim about identity that audiences receive as a claim about authority. The bearer does not have to argue better; the interface has already agreed with them in advance."
    ],
    "notes": [],
    "example": "\"He lost the thread, then posted a screenshot of his own tick, and the **bluecheck** did the rest of the arguing for him.\"",
    "cite": {
      "label": "Wikipedia · Twitter verification",
      "url": "https://en.wikipedia.org/wiki/Twitter_verification"
    },
    "summary": "A temporary platform condition in which the site's own endorsement is mistaken for the reader's: the tick says the account is real...",
    "og": "/og/buff/bluecheck.png?v=ad8bb793",
    "definition": "A temporary platform condition in which the site's own endorsement is mistaken for the reader's: the tick says the account is real, and gets heard as the account being right.",
    "confusedWith": [
      {
        "term": "Bootcurious",
        "slug": "bootcurious",
        "tell": "The bootcurious one defers to power; the bluecheck has been handed a little of it and spends it immediately.",
        "path": "/buffs/bootcurious/",
        "kind": "buff"
      }
    ],
    "related": [
      {
        "term": "Trust-Me-Brofessor",
        "slug": "trust-me-brofessor",
        "path": "/species/trust-me-brofessor/",
        "kind": "species"
      },
      {
        "term": "The Feed",
        "slug": "the-feed",
        "path": "/habitats/the-feed/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to authority",
        "slug": "appeal-to-authority",
        "path": "/fallacies/appeal-to-authority/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Proof by assertion",
        "slug": "proof-by-assertion",
        "path": "/fallacies/proof-by-assertion/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The editor",
        "slug": "the-editor",
        "path": "/keystones/the-editor/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Crisisglow",
    "slug": "crisisglow",
    "kind": "buff",
    "kindLabel": "Buff",
    "source": "data/entries/buffs/crisisglow.json",
    "path": "/buffs/crisisglow/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˈkraɪ.sɪsˌɡləʊ/",
    "position": 11,
    "sort": {
      "impact": 5,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "Blend of \"crisis\" + \"afterglow\"",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Makes the bearer the only adult in the room for as long as the emergency lasts, and suspends the questions that were due this week."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "\"Now is not the time to politicise this\", from someone who has been politicising everything else since Tuesday."
      },
      {
        "key": "expires",
        "label": "Expires",
        "type": "text",
        "value": "When the emergency is declared over - a decision the bearer also gets to make."
      }
    ],
    "voice": "\"Now is not the time to politicise this\", from someone who has been politicising everything else since Tuesday.",
    "senses": [
      "A temporary condition in which an emergency converts the office-holder into the responsible one, and every objection into a distraction.",
      "It works because urgency is real and disagreement is slow. A crisis genuinely does compress the timetable, and the bearer decides how long the compression lasts - which is why so few emergencies end on schedule."
    ],
    "notes": [],
    "example": "\"For six weeks of **crisisglow** the mayor could not be criticised without someone asking whether you supported the recovery.\"",
    "cite": null,
    "summary": "A temporary condition in which an emergency converts the office-holder into the responsible one, and every objection into a distraction.",
    "og": "/og/buff/crisisglow.png?v=de7f7ba1",
    "definition": "A temporary condition in which an emergency converts the office-holder into the responsible one, and every objection into a distraction.",
    "confusedWith": [
      {
        "term": "Indictbump",
        "slug": "indictbump",
        "tell": "The indictbump is sympathy for a defendant; the crisisglow is authority for an incumbent. One is a wound, the other a uniform.",
        "path": "/buffs/indictbump/",
        "kind": "buff"
      }
    ],
    "related": [
      {
        "term": "Honeymoan",
        "slug": "honeymoan",
        "path": "/buffs/honeymoan/",
        "kind": "buff"
      },
      {
        "term": "Dramagogue",
        "slug": "dramagogue",
        "path": "/species/dramagogue/",
        "kind": "species"
      },
      {
        "term": "Outrage fatigue",
        "slug": "outrage-fatigue",
        "path": "/buffs/outrage-fatigue/",
        "kind": "buff"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to fear",
        "slug": "appeal-to-fear",
        "path": "/fallacies/appeal-to-fear/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "False dilemma",
        "slug": "false-dilemma",
        "path": "/fallacies/false-dilemma/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Sunset clause",
        "slug": "sunset-clause",
        "path": "/remedies/sunset-clause/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Indictbump",
    "slug": "indictbump",
    "kind": "buff",
    "kindLabel": "Buff",
    "source": "data/entries/buffs/indictbump.json",
    "path": "/buffs/indictbump/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ɪnˈdaɪt.bʌmp/",
    "position": 12,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 2
    },
    "etymology": "Blend of \"indictment\" + \"bump\", the poll movement",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Converts a charge into a fundraising total, and a courtroom into a stage with better lighting."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "A legal defence fund launched before the arraignment, and merchandise with the case number printed on it."
      },
      {
        "key": "expires",
        "label": "Expires",
        "type": "text",
        "value": "At the verdict, or at the next indictment - whichever the base finds more energising."
      }
    ],
    "voice": "A legal defence fund launched before the arraignment, and merchandise with the case number printed on it.",
    "senses": [
      "A temporary condition in which being charged raises the bearer's standing with their own audience, because persecution is the strongest evidence of authenticity a movement can be handed.",
      "It works because the charge is processed as proof of sincerity rather than proof of conduct. The base never has to believe the defendant is innocent; it only has to believe the prosecution is political, and any prosecution is political once you have said so first."
    ],
    "notes": [],
    "example": "\"Four counts, and the **indictbump** cleared two million by Friday; the mugshot was on a coffee mug by Monday.\"",
    "cite": {
      "label": "Wikipedia · Rally 'round the flag effect",
      "url": "https://en.wikipedia.org/wiki/Rally_%27round_the_flag_effect"
    },
    "summary": "A temporary condition in which being charged raises the bearer's standing with their own audience, because persecution is the strongest...",
    "og": "/og/buff/indictbump.png?v=759fef41",
    "definition": "A temporary condition in which being charged raises the bearer's standing with their own audience, because persecution is the strongest evidence of authenticity a movement can be handed.",
    "confusedWith": [
      {
        "term": "Martyrholic",
        "slug": "martyrholic",
        "tell": "The martyrholic seeks the wound; the indictbump is what the wound pays. One is a temperament, the other a yield.",
        "path": "/species/martyrholic/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Plutomartyr",
        "slug": "plutomartyr",
        "path": "/species/plutomartyr/",
        "kind": "species"
      },
      {
        "term": "Bluecheck",
        "slug": "bluecheck",
        "path": "/buffs/bluecheck/",
        "kind": "buff"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Tu quoque",
        "slug": "tu-quoque",
        "path": "/fallacies/tu-quoque/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Poisoning the well",
        "slug": "poisoning-the-well",
        "path": "/fallacies/poisoning-the-well/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "The Feed",
    "slug": "the-feed",
    "kind": "habitat",
    "kindLabel": "Habitat",
    "source": "data/entries/habitats/the-feed.json",
    "path": "/habitats/the-feed/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ðə fiːd/",
    "position": 13,
    "sort": {
      "impact": 5,
      "abuse": 5,
      "blowback": 3
    },
    "etymology": "English: the stream - named for something that is consumed rather than entered.",
    "identification": [
      {
        "key": "carriers",
        "label": "Carriers",
        "type": "text",
        "value": "An infinite scroll, a recommendation model, a phone at two in the morning, and the sixty seconds after a strong emotion."
      },
      {
        "key": "economics",
        "label": "Economics",
        "type": "text",
        "value": "Attention sold forward. The audience is the inventory, and the inventory is priced by how much of it can be held."
      },
      {
        "key": "signature",
        "label": "Signature",
        "type": "text",
        "value": "The next item is already loaded, and it is angrier than the last one."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "A subscription and a saved list: a feed you chose, read at an hour you chose. The algorithm is a default, and defaults can be changed in a settings screen."
      }
    ],
    "voice": "The next item is already loaded, and it is angrier than the last one.",
    "senses": [
      "The habitat that chooses its own inhabitants: a place with no address, no closing time, and an editor that is a model trained on what you paused on.",
      "It works because it is not a venue but a selection pressure. Nothing in the feed has to be true, or even popular in general; it only has to keep one person on the page, and the person most likely to stay is the one who has just been made angry."
    ],
    "notes": [],
    "example": "\"He opened the app to check the weather, and the **feed** gave him a war, a grievance, and a supplement in ninety seconds.\"",
    "cite": {
      "label": "Wikipedia · News feed",
      "url": "https://en.wikipedia.org/wiki/News_feed"
    },
    "summary": "The habitat that chooses its own inhabitants: a place with no address, no closing time, and an editor that is a model trained on what you paused on.",
    "og": "/og/habitat/the-feed.png?v=ef2ddd5a",
    "definition": "The habitat that chooses its own inhabitants: a place with no address, no closing time, and an editor that is a model trained on what you paused on.",
    "confusedWith": [
      {
        "term": "Comment section",
        "slug": "comment-section",
        "tell": "The comment section is under a thing somebody made; the feed is the thing, and nobody made it.",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      }
    ],
    "related": [
      {
        "term": "Group chat",
        "slug": "group-chat",
        "path": "/habitats/group-chat/",
        "kind": "habitat"
      },
      {
        "term": "Algodemic",
        "slug": "algodemic",
        "path": "/species/algodemic/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Algodemic",
        "slug": "algodemic",
        "path": "/species/algodemic/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Angrineer",
        "slug": "angrineer",
        "path": "/species/angrineer/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Slopagandist",
        "slug": "slopagandist",
        "path": "/species/slopagandist/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Appeal to emotion",
        "slug": "appeal-to-emotion",
        "path": "/fallacies/appeal-to-emotion/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Dead cat",
        "slug": "dead-cat",
        "path": "/moves/dead-cat/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Push poll",
        "slug": "push-poll",
        "path": "/moves/push-poll/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Astroturfing",
        "slug": "astroturfing",
        "path": "/moves/astroturfing/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Base rate fallacy",
        "slug": "base-rate-fallacy",
        "path": "/fallacies/base-rate-fallacy/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Appeal to novelty",
        "slug": "appeal-to-novelty",
        "path": "/fallacies/appeal-to-novelty/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Creeping normality",
        "slug": "creeping-normality",
        "path": "/fallacies/creeping-normality/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Normalcy bias",
        "slug": "normalcy-bias",
        "path": "/fallacies/normalcy-bias/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Post hoc ergo propter hoc",
        "slug": "post-hoc-ergo-propter-hoc",
        "path": "/fallacies/post-hoc-ergo-propter-hoc/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Lateral reading",
        "slug": "lateral-reading",
        "path": "/remedies/lateral-reading/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Rubber chicken circuit",
    "slug": "rubber-chicken-circuit",
    "kind": "habitat",
    "kindLabel": "Habitat",
    "source": "data/entries/habitats/rubber-chicken-circuit.json",
    "path": "/habitats/rubber-chicken-circuit/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˈrʌb.ə ˈtʃɪk.ɪn ˈsɜː.kɪt/",
    "position": 14,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 2
    },
    "etymology": "American English: the banquet circuit, named for the only reliably edible course.",
    "identification": [
      {
        "key": "carriers",
        "label": "Carriers",
        "type": "text",
        "value": "Hotel ballrooms, county dinners, a head table, a cash bar, and a photographer who has done this before."
      },
      {
        "key": "economics",
        "label": "Economics",
        "type": "text",
        "value": "Per-plate donations, a photo line, and a speaking fee that is really a transfer with a receipt."
      },
      {
        "key": "signature",
        "label": "Signature",
        "type": "text",
        "value": "A joke about the local team, a story about a diner, and a policy nobody will mention again after dessert."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "One unscripted question from the floor, and the answer written down before the plates are cleared."
      }
    ],
    "voice": "A joke about the local team, a story about a diner, and a policy nobody will mention again after dessert.",
    "senses": [
      "The travelling dinner circuit where money meets a candidate in a room with a rubberised meal and no reporters - the grift's front porch.",
      "It works because access is the product. Nobody buys a chicken dinner for the chicken; they buy four minutes at the head table, and the receipt is written off as a political contribution."
    ],
    "notes": [],
    "example": "\"Nine counties in four days, four **rubber chicken circuit** dinners, and the same joke about the local football team told nine times to nine rooms that all laughed.\"",
    "cite": {
      "label": "Wikipedia · Rubber chicken circuit",
      "url": "https://en.wikipedia.org/wiki/Rubber_chicken_circuit"
    },
    "summary": "The travelling dinner circuit where money meets a candidate in a room with a rubberised meal and no reporters - the grift's front porch.",
    "og": "/og/habitat/rubber-chicken-circuit.png?v=b99c66f1",
    "definition": "The travelling dinner circuit where money meets a candidate in a room with a rubberised meal and no reporters - the grift's front porch.",
    "confusedWith": [
      {
        "term": "Patriotainment",
        "slug": "patriotainment",
        "tell": "Patriotainment is broadcast and paid by the ad; the circuit is in the room and paid by the plate. Same speech, different invoice.",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      }
    ],
    "related": [
      {
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      },
      {
        "term": "Plutomartyr",
        "slug": "plutomartyr",
        "path": "/species/plutomartyr/",
        "kind": "species"
      },
      {
        "term": "Industry conference",
        "slug": "industry-conference",
        "path": "/habitats/industry-conference/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Plutomartyr",
        "slug": "plutomartyr",
        "path": "/species/plutomartyr/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Crookmaxxing",
        "slug": "crookmaxxing",
        "path": "/moves/crookmaxxing/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Patriotainer",
        "slug": "patriotainer",
        "path": "/species/patriotainer/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Vague promises",
        "slug": "vague-promises",
        "path": "/moves/vague-promises/",
        "kind": "move"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The moderator",
        "slug": "the-moderator",
        "path": "/keystones/the-moderator/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Push poll",
    "slug": "push-poll",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/push-poll.json",
    "path": "/moves/push-poll/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun / verb",
    "ipa": "/pʊʃ pəʊl/",
    "position": 15,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "English: a survey pushed at you rather than taken from you.",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "A primary that is closer than the campaign would like, and a phone list."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "A survey that asks whether you would still support the candidate 'if you knew' something, and never asks anything else."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Demand the script, the sample, and the crosstabs. A poll that cannot produce them was never measuring anything."
      }
    ],
    "voice": "A survey that asks whether you would still support the candidate 'if you knew' something, and never asks anything else.",
    "senses": [
      "The move of dressing a smear as a survey: a caller reads a loaded question to thousands of voters and records nothing but the smear's delivery.",
      "It works because the form of a poll is a claim to neutrality. Nobody expects a phone survey to persuade them, which is why an accusation delivered in the register of a questionnaire gets past the defence a leaflet would trigger. The polling profession's own standards body says plainly that a push poll is not a poll - it is telemarketing with a clipboard."
    ],
    "notes": [],
    "example": "\"The **push poll** called nine thousand households to ask whether they would still vote for her if they knew about the investigation - there was no investigation, and the poll was the only place it existed.\"",
    "cite": {
      "label": "Wikipedia · Push poll",
      "url": "https://en.wikipedia.org/wiki/Push_poll"
    },
    "summary": "The move of dressing a smear as a survey: a caller reads a loaded question to thousands of voters and records nothing but the smear's delivery.",
    "og": "/og/move/push-poll.png?v=f2c0167c",
    "definition": "The move of dressing a smear as a survey: a caller reads a loaded question to thousands of voters and records nothing but the smear's delivery.",
    "confusedWith": [
      {
        "term": "Biasographer",
        "slug": "biasographer",
        "tell": "The biasographer reads the data and finds what it wants; the push poll writes the data it wants read.",
        "path": "/species/biasographer/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Slopagandist",
        "slug": "slopagandist",
        "path": "/species/slopagandist/",
        "kind": "species"
      },
      {
        "term": "Rally",
        "slug": "rally",
        "path": "/habitats/rally/",
        "kind": "habitat"
      },
      {
        "term": "The Feed",
        "slug": "the-feed",
        "path": "/habitats/the-feed/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Loaded question",
        "slug": "loaded-question",
        "path": "/fallacies/loaded-question/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Poisoning the well",
        "slug": "poisoning-the-well",
        "path": "/fallacies/poisoning-the-well/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "The Feed",
        "slug": "the-feed",
        "path": "/habitats/the-feed/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The statistician",
        "slug": "the-statistician",
        "path": "/keystones/the-statistician/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Briefing room",
    "slug": "briefing-room",
    "kind": "habitat",
    "kindLabel": "Habitat",
    "source": "data/entries/habitats/briefing-room.json",
    "path": "/habitats/briefing-room/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˈbriː.fɪŋ ruːm/",
    "position": 16,
    "sort": {
      "impact": 3,
      "abuse": 5,
      "blowback": 2
    },
    "etymology": "English: the room where a government answers the questions it has already chosen.",
    "identification": [
      {
        "key": "carriers",
        "label": "Carriers",
        "type": "text",
        "value": "A podium, a flag, a bank of cameras, and a seating chart that decides who gets the second question."
      },
      {
        "key": "economics",
        "label": "Economics",
        "type": "text",
        "value": "Public salary, private ratings: the briefing is free to produce and pays the network in clips."
      },
      {
        "key": "signature",
        "label": "Signature",
        "type": "text",
        "value": "'I'll circle back to you on that' - and the next question goes to the front row."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "The records request. The room speaks in documents, and the documents outlast the room."
      }
    ],
    "voice": "'I'll circle back to you on that' - and the next question goes to the front row.",
    "senses": [
      "The room where a government answers questions in public: a daily ritual in which the press and the podium perform accountability for cameras neither side controls.",
      "It works because access is the currency on both sides. The reporter needs the room for a quote, the podium needs the room for a clip, and neither can afford to say the questions are not being answered - so the ritual repeats, and the record shows that a press conference happened."
    ],
    "notes": [],
    "example": "\"Eleven questions in the **briefing room**, four answered, and the transcript read like a conversation because both sides needed it to.\"",
    "cite": {
      "label": "Wikipedia · James S. Brady Press Briefing Room",
      "url": "https://en.wikipedia.org/wiki/James_S._Brady_Press_Briefing_Room"
    },
    "summary": "The room where a government answers questions in public: a daily ritual in which the press and the podium perform accountability for cameras...",
    "og": "/og/habitat/briefing-room.png?v=ab83bcfb",
    "definition": "The room where a government answers questions in public: a daily ritual in which the press and the podium perform accountability for cameras neither side controls.",
    "confusedWith": [
      {
        "term": "Cable panel",
        "slug": "cable-panel",
        "tell": "The panel is booked for an argument; the room is booked for an answer, and reliably produces neither.",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      }
    ],
    "related": [
      {
        "term": "Spin room",
        "slug": "spin-room",
        "path": "/habitats/spin-room/",
        "kind": "habitat"
      },
      {
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "term": "Access",
        "slug": "access",
        "path": "/buffs/access/",
        "kind": "buff"
      }
    ],
    "edges": [
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Bothsidesing",
        "slug": "bothsidesing",
        "path": "/moves/bothsidesing/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Nonpology",
        "slug": "nonpology",
        "path": "/moves/nonpology/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to authority",
        "slug": "appeal-to-authority",
        "path": "/fallacies/appeal-to-authority/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Flood the zone",
        "slug": "flood-the-zone",
        "path": "/moves/flood-the-zone/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Bleatkeeper",
        "slug": "bleatkeeper",
        "path": "/species/bleatkeeper/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "JAQing Off",
        "slug": "jaqing-off",
        "path": "/moves/jaqing-off/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Trial balloon",
        "slug": "trial-balloon",
        "path": "/moves/trial-balloon/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "WMD mongering",
        "slug": "wmd-mongering",
        "path": "/moves/wmd-mongering/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Argument from ignorance",
        "slug": "argument-from-ignorance",
        "path": "/fallacies/argument-from-ignorance/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Cherry picking",
        "slug": "cherry-picking",
        "path": "/fallacies/cherry-picking/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Shifting the burden of proof",
        "slug": "shifting-the-burden-of-proof",
        "path": "/fallacies/shifting-the-burden-of-proof/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Records request",
        "slug": "records-request",
        "path": "/remedies/records-request/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Spin room",
    "slug": "spin-room",
    "kind": "habitat",
    "kindLabel": "Habitat",
    "source": "data/entries/habitats/spin-room.json",
    "path": "/habitats/spin-room/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/spɪn ruːm/",
    "position": 17,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "English: 'spin alley', the room behind a debate where each side declares what the audience just saw.",
    "identification": [
      {
        "key": "carriers",
        "label": "Carriers",
        "type": "text",
        "value": "A hotel ballroom behind the stage, a folding table per campaign, and a camera crew that has to file in twenty minutes."
      },
      {
        "key": "economics",
        "label": "Economics",
        "type": "text",
        "value": "Free airtime for whichever table talks first, paid for by a debate the network had already sold."
      },
      {
        "key": "signature",
        "label": "Signature",
        "type": "text",
        "value": "A surrogate declaring victory before the closing statements are over, and a 'what the American people heard tonight' that nobody heard."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "The written reason, published after the spin. The spin room is where a decision is explained; the reason is where it is checked."
      }
    ],
    "voice": "A surrogate declaring victory before the closing statements are over, and a 'what the American people heard tonight' that nobody heard.",
    "senses": [
      "The room behind the stage where campaigns send their talkers to say what the audience just saw - the post-debate scrum that writes the morning's story.",
      "It works because the first interpretation usually wins. Viewers form a verdict in minutes and reporters file in minutes, so the campaign that names the story first sets the frame the rest of the coverage has to argue with."
    ],
    "notes": [],
    "example": "\"The **spin room** had three tables and four winners, and by midnight the debate was being remembered the way the loudest table had described it.\"",
    "cite": {
      "label": "Wikipedia · Spin room",
      "url": "https://en.wikipedia.org/wiki/Spin_room"
    },
    "summary": "The room behind the stage where campaigns send their talkers to say what the audience just saw - the post-debate scrum that writes...",
    "og": "/og/habitat/spin-room.png?v=1d602062",
    "definition": "The room behind the stage where campaigns send their talkers to say what the audience just saw - the post-debate scrum that writes the morning's story.",
    "confusedWith": [
      {
        "term": "Cable panel",
        "slug": "cable-panel",
        "tell": "The panel is the argument; the spin room is the verdict about the argument, delivered while it is still happening.",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      }
    ],
    "related": [
      {
        "term": "Briefing room",
        "slug": "briefing-room",
        "path": "/habitats/briefing-room/",
        "kind": "habitat"
      },
      {
        "term": "Patriotainment",
        "slug": "patriotainment",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      },
      {
        "term": "Patriotainer",
        "slug": "patriotainer",
        "path": "/species/patriotainer/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Bothsidesing",
        "slug": "bothsidesing",
        "path": "/moves/bothsidesing/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argumentum ad populum",
        "slug": "argumentum-ad-populum",
        "path": "/fallacies/argumentum-ad-populum/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Capitulectual",
        "slug": "capitulectual",
        "path": "/species/capitulectual/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Equivocation",
        "slug": "equivocation",
        "path": "/fallacies/equivocation/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Motte-and-bailey fallacy",
        "slug": "motte-and-bailey-fallacy",
        "path": "/fallacies/motte-and-bailey-fallacy/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The written reason",
        "slug": "the-written-reason",
        "path": "/remedies/the-written-reason/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Rally",
    "slug": "rally",
    "kind": "habitat",
    "kindLabel": "Habitat",
    "source": "data/entries/habitats/rally.json",
    "path": "/habitats/rally/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˈræl.i/",
    "position": 18,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "English: from 'rally' - to gather again, and to recover.",
    "identification": [
      {
        "key": "carriers",
        "label": "Carriers",
        "type": "text",
        "value": "An arena, a rope line, a sound system rented by the hour, and a crowd that arrived in a convoy."
      },
      {
        "key": "economics",
        "label": "Economics",
        "type": "text",
        "value": "Tickets are free, the merchandise is not, and the footage is worth more than the venue."
      },
      {
        "key": "signature",
        "label": "Signature",
        "type": "text",
        "value": "A chant the crowd already knows, a pause to let them say it, and a crowd estimate disputed by two police departments."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "The transcript and the roll, read in the same week: what was said, and what was voted. The chant is the offer; the vote is the receipt."
      }
    ],
    "voice": "A chant the crowd already knows, a pause to let them say it, and a crowd estimate disputed by two police departments.",
    "senses": [
      "The arena event where a political identity is performed in unison: the chant, the boo, the sign held up for the cameras at the back.",
      "It works because a crowd is evidence. Attendance gets reported as support, the chant gets reported as a position, and the room's enthusiasm becomes a data point in coverage that has no way to count the people who stayed home."
    ],
    "notes": [],
    "example": "\"Twelve thousand in the **rally**, a chant that had been running since the primaries, and a news cycle about the crowd size rather than the speech.\"",
    "cite": {
      "label": "Wikipedia · Political rally",
      "url": "https://en.wikipedia.org/wiki/Political_rally"
    },
    "summary": "The arena event where a political identity is performed in unison: the chant, the boo, the sign held up for the cameras at the back.",
    "og": "/og/habitat/rally.png?v=7813171d",
    "definition": "The arena event where a political identity is performed in unison: the chant, the boo, the sign held up for the cameras at the back.",
    "confusedWith": [
      {
        "term": "Patriotainment",
        "slug": "patriotainment",
        "tell": "Patriotainment sells the seat; the rally gives it away and sells the shirt.",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      }
    ],
    "related": [
      {
        "term": "Playtriot",
        "slug": "playtriot",
        "path": "/species/playtriot/",
        "kind": "species"
      },
      {
        "term": "Pseudo-event",
        "slug": "pseudo-event",
        "path": "/habitats/pseudo-event/",
        "kind": "habitat"
      },
      {
        "term": "Angrineer",
        "slug": "angrineer",
        "path": "/species/angrineer/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Playtriot",
        "slug": "playtriot",
        "path": "/species/playtriot/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Angrineer",
        "slug": "angrineer",
        "path": "/species/angrineer/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Appeal to force",
        "slug": "appeal-to-force",
        "path": "/fallacies/appeal-to-force/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Provocrop",
        "slug": "provocrop",
        "path": "/species/provocrop/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Dramagogue",
        "slug": "dramagogue",
        "path": "/species/dramagogue/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "LARPtarian",
        "slug": "larptarian",
        "path": "/species/larptarian/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Xenophobricator",
        "slug": "xenophobricator",
        "path": "/species/xenophobricator/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Appeal to consequences",
        "slug": "appeal-to-consequences",
        "path": "/fallacies/appeal-to-consequences/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Appeal to nature",
        "slug": "appeal-to-nature",
        "path": "/fallacies/appeal-to-nature/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Argumentum ad populum",
        "slug": "argumentum-ad-populum",
        "path": "/fallacies/argumentum-ad-populum/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "False dilemma",
        "slug": "false-dilemma",
        "path": "/fallacies/false-dilemma/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Slippery slope",
        "slug": "slippery-slope",
        "path": "/fallacies/slippery-slope/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The transcript",
        "slug": "the-transcript",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The public count",
        "slug": "the-public-count",
        "path": "/remedies/the-public-count/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Frankincense",
    "slug": "frankincense",
    "kind": "buff",
    "kindLabel": "Buff",
    "source": "data/entries/buffs/frankincense.json",
    "path": "/buffs/frankincense/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˈfræŋ.kɪnˌsɛns/",
    "position": 19,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "Blend of \"franking\", the privilege of free official mail, + \"incense\", to inflame",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Lets the bearer write to every voter at public expense, in an envelope that looks like a favour and reads like a campaign."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "A glossy mailer from the incumbent, postage paid by the office, with a survey card and a 'tell me what you think' that is already a mailing list."
      },
      {
        "key": "expires",
        "label": "Expires",
        "type": "text",
        "value": "The day the franking rules are read aloud, or the day the challenger mails the envelope back with the incumbent's own words circled."
      }
    ],
    "voice": "A glossy mailer from the incumbent, postage paid by the office, with a survey card and a 'tell me what you think' that is already a mailing list.",
    "senses": [
      "The franking privilege: the right of a member of Congress to send official mail to constituents without paying postage - an old perquisite, and the reason the mailbox fills before every election.",
      "It works because the line between official and campaign mail is drawn by the institution that benefits from it. The frank pays for the paper, the constituent sees a letter from their representative, and whether that letter is service or solicitation is decided by a commission of members - which is to say, by the people whose mail it is."
    ],
    "notes": [],
    "example": "\"Four **frankincense** mailers in one month, all marked official, all carrying the same photograph, and the challenger's first ad was a picture of them in a pile.\"",
    "cite": null,
    "summary": "The franking privilege: the right of a member of Congress to send official mail to constituents without paying postage - an old perquisite...",
    "og": "/og/buff/frankincense.png?v=83b63bfd",
    "definition": "The franking privilege: the right of a member of Congress to send official mail to constituents without paying postage - an old perquisite, and the reason the mailbox fills before every election.",
    "confusedWith": [
      {
        "term": "Rubber chicken circuit",
        "slug": "rubber-chicken-circuit",
        "tell": "The circuit asks for the cheque in person; the frank asks for the vote by post, at public expense.",
        "path": "/habitats/rubber-chicken-circuit/",
        "kind": "habitat"
      }
    ],
    "related": [
      {
        "term": "Playtriot",
        "slug": "playtriot",
        "path": "/species/playtriot/",
        "kind": "species"
      },
      {
        "term": "Patriotainer",
        "slug": "patriotainer",
        "path": "/species/patriotainer/",
        "kind": "species"
      },
      {
        "term": "Plutomartyr",
        "slug": "plutomartyr",
        "path": "/species/plutomartyr/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to authority",
        "slug": "appeal-to-authority",
        "path": "/fallacies/appeal-to-authority/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The audit",
        "slug": "the-audit",
        "path": "/remedies/the-audit/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Pseudo-event",
    "slug": "pseudo-event",
    "kind": "habitat",
    "kindLabel": "Habitat",
    "source": "data/entries/habitats/pseudo-event.json",
    "path": "/habitats/pseudo-event/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˈsjuː.dəʊ ɪˌvɛnt/",
    "position": 20,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "Coined by Daniel Boorstin in 1961 for an occurrence staged in order to be reported rather than in order to happen.",
    "identification": [
      {
        "key": "carriers",
        "label": "Carriers",
        "type": "text",
        "value": "A ribbon, a hard hat, a backdrop of people who work there, and a press release timestamped before the event."
      },
      {
        "key": "economics",
        "label": "Economics",
        "type": "text",
        "value": "Cheap to stage, free to air, and repeatable - the same ribbon can be cut in nine districts."
      },
      {
        "key": "signature",
        "label": "Signature",
        "type": "text",
        "value": "The announcement of the thing instead of the thing, timed for the evening bulletin."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what would have happened if nobody had been invited. A pseudo-event is scheduled in order to be reported, so the question is what remains when the coverage stops."
      }
    ],
    "voice": "The announcement of the thing instead of the thing, timed for the evening bulletin.",
    "senses": [
      "An occurrence that exists in order to be covered: the photo op, the signing ceremony, the major announcement that announces a future announcement.",
      "It works because coverage is the deliverable. A pseudo-event costs almost nothing to stage, produces a clip on schedule and can be repeated - which is why it crowds out the events that happen on their own timetable."
    ],
    "notes": [],
    "example": "\"The **pseudo-event** had a ribbon, a hard hat and a site that had not been funded, and it led the local news for two nights.\"",
    "cite": {
      "label": "Wikipedia · Pseudo-event",
      "url": "https://en.wikipedia.org/wiki/Pseudo-event"
    },
    "summary": "An occurrence that exists in order to be covered: the photo op, the signing ceremony, the major announcement that announces a future announcement.",
    "og": "/og/habitat/pseudo-event.png?v=ee4a365b",
    "definition": "An occurrence that exists in order to be covered: the photo op, the signing ceremony, the major announcement that announces a future announcement.",
    "confusedWith": [
      {
        "term": "Rally",
        "slug": "rally",
        "tell": "A rally is a crowd that came to see something; a pseudo-event is something that came to be seen.",
        "path": "/habitats/rally/",
        "kind": "habitat"
      }
    ],
    "related": [
      {
        "term": "Briefing room",
        "slug": "briefing-room",
        "path": "/habitats/briefing-room/",
        "kind": "habitat"
      },
      {
        "term": "Spin room",
        "slug": "spin-room",
        "path": "/habitats/spin-room/",
        "kind": "habitat"
      },
      {
        "term": "Patriotainment",
        "slug": "patriotainment",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Patriotainer",
        "slug": "patriotainer",
        "path": "/species/patriotainer/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Proof by assertion",
        "slug": "proof-by-assertion",
        "path": "/fallacies/proof-by-assertion/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The archivist",
        "slug": "the-archivist",
        "path": "/keystones/the-archivist/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Perp walk",
    "slug": "perp-walk",
    "kind": "habitat",
    "kindLabel": "Habitat",
    "source": "data/entries/habitats/perp-walk.json",
    "path": "/habitats/perp-walk/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˈpɜːp wɔːk/",
    "position": 21,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "American English: the walk from the precinct to the car, at the pace of the photographers.",
    "identification": [
      {
        "key": "carriers",
        "label": "Carriers",
        "type": "text",
        "value": "A courthouse sidewalk, a pair of handcuffs, a jacket over the cuffs, and a defendant who has not been convicted of anything."
      },
      {
        "key": "economics",
        "label": "Economics",
        "type": "text",
        "value": "Free footage for the broadcaster, a verdict for the audience, and no budget line at all."
      },
      {
        "key": "signature",
        "label": "Signature",
        "type": "text",
        "value": "A defendant escorted slowly past a camera that was told what time to be there."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "The presumption, printed at the same size as the photograph. The walk is a picture; the trial is a record."
      }
    ],
    "voice": "A defendant escorted slowly past a camera that was told what time to be there.",
    "senses": [
      "The staged walk: a suspect moved past cameras at the pace of the photographer, in restraints, before a jury has been chosen.",
      "It works because an image of custody is read as evidence of guilt. The walk costs the state nothing, requires no finding, and cannot be retracted by an acquittal - the picture outlives the verdict."
    ],
    "notes": [],
    "example": "\"The **perp walk** ran on three networks, the charges were dropped in March, and the photograph was still the thumbnail on the story in June.\"",
    "cite": {
      "label": "Wikipedia · Perp walk",
      "url": "https://en.wikipedia.org/wiki/Perp_walk"
    },
    "summary": "The staged walk: a suspect moved past cameras at the pace of the photographer, in restraints, before a jury has been chosen.",
    "og": "/og/habitat/perp-walk.png?v=d771c1c3",
    "definition": "The staged walk: a suspect moved past cameras at the pace of the photographer, in restraints, before a jury has been chosen.",
    "confusedWith": [
      {
        "term": "Spin room",
        "slug": "spin-room",
        "tell": "The spin room argues about a verdict; the perp walk delivers one before the trial.",
        "path": "/habitats/spin-room/",
        "kind": "habitat"
      }
    ],
    "related": [
      {
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      },
      {
        "term": "Group chat",
        "slug": "group-chat",
        "path": "/habitats/group-chat/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Slopagandist",
        "slug": "slopagandist",
        "path": "/species/slopagandist/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Poisoning the well",
        "slug": "poisoning-the-well",
        "path": "/fallacies/poisoning-the-well/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Martyrholic",
        "slug": "martyrholic",
        "path": "/species/martyrholic/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Just-world hypothesis",
        "slug": "just-world-hypothesis",
        "path": "/fallacies/just-world-hypothesis/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The juror",
        "slug": "the-juror",
        "path": "/keystones/the-juror/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Access",
    "slug": "access",
    "kind": "buff",
    "kindLabel": "Buff",
    "source": "data/entries/buffs/access.json",
    "path": "/buffs/access/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˈæk.sɛs/",
    "position": 22,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "English: access journalism, the arrangement in which the interview is the reward and the question is the price.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Makes the bearer's questions worth answering, and the answers worth not printing."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "A follow-up that never comes, a thank-you in the green room, and a scoop that arrives the day the book is published."
      },
      {
        "key": "expires",
        "label": "Expires",
        "type": "text",
        "value": "The first question that costs the source something - or the first scoop that goes to somebody who asked it."
      }
    ],
    "voice": "A follow-up that never comes, a thank-you in the green room, and a scoop that arrives the day the book is published.",
    "senses": [
      "The condition of being allowed in: the interview, the background call, the off-the-record dinner - a standing that makes the next story possible and the next hard question expensive.",
      "It works because information is a renewable resource that requires cooperation. A reporter who asks the question loses the call, and the call is where the next three stories come from - so the incentive is not to lie, it is to ask something else."
    ],
    "notes": [],
    "example": "\"The profile was warm, the follow-up never came, and the **access** lasted exactly as long as the book tour.\"",
    "cite": {
      "label": "Wikipedia · Access journalism",
      "url": "https://en.wikipedia.org/wiki/Access_journalism"
    },
    "summary": "The condition of being allowed in: the interview, the background call, the off-the-record dinner - a standing that makes the next story possible...",
    "og": "/og/buff/access.png?v=aa0e9bc4",
    "definition": "The condition of being allowed in: the interview, the background call, the off-the-record dinner - a standing that makes the next story possible and the next hard question expensive.",
    "confusedWith": [
      {
        "term": "Briefing room",
        "slug": "briefing-room",
        "tell": "The briefing room is where access is performed; access is what you still have when the room is empty.",
        "path": "/habitats/briefing-room/",
        "kind": "habitat"
      }
    ],
    "related": [
      {
        "term": "Recusal",
        "slug": "recusal",
        "path": "/remedies/recusal/",
        "kind": "remedy"
      },
      {
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "term": "Spin room",
        "slug": "spin-room",
        "path": "/habitats/spin-room/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to authority",
        "slug": "appeal-to-authority",
        "path": "/fallacies/appeal-to-authority/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Recusal",
        "slug": "recusal",
        "path": "/remedies/recusal/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Hot mic",
    "slug": "hot-mic",
    "kind": "buff",
    "kindLabel": "Buff",
    "source": "data/entries/buffs/hot-mic.json",
    "path": "/buffs/hot-mic/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/hɒt mɪk/",
    "position": 23,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 2
    },
    "etymology": "Broadcast English: a microphone that is still live after the performance has stopped.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Publishes what the bearer believed was private, at the exact moment they stopped performing."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "A candid remark in a hallway, a sigh after the interview, and a clip that begins two seconds before anybody knew it was on."
      },
      {
        "key": "expires",
        "label": "Expires",
        "type": "text",
        "value": "When the clip is called edited, or when the next hot mic arrives and becomes the story instead."
      }
    ],
    "voice": "A candid remark in a hallway, a sigh after the interview, and a clip that begins two seconds before anybody knew it was on.",
    "senses": [
      "The condition of being recorded while off: the green-room joke, the hallway aside, the thing said to the aide who is still holding the microphone.",
      "It works because the performance is the exception and the aside is the habit. An official who is careful for the cameras and careless in the corridor has told you which one is the act, and the microphone has told everybody else."
    ],
    "notes": [],
    "example": "\"The **hot mic** caught him calling the voters the base and the donor the customer, and the distinction explained the next three years of policy.\"",
    "cite": {
      "label": "Wikipedia · Hot mic",
      "url": "https://en.wikipedia.org/wiki/Hot_mic"
    },
    "summary": "The condition of being recorded while off: the green-room joke, the hallway aside, the thing said to the aide who is still holding the microphone.",
    "og": "/og/buff/hot-mic.png?v=78d43f45",
    "definition": "The condition of being recorded while off: the green-room joke, the hallway aside, the thing said to the aide who is still holding the microphone.",
    "confusedWith": [
      {
        "term": "Nonpology",
        "slug": "nonpology",
        "tell": "The nonpology is the apology for what the hot mic caught.",
        "path": "/moves/nonpology/",
        "kind": "move"
      }
    ],
    "related": [
      {
        "term": "Briefing room",
        "slug": "briefing-room",
        "path": "/habitats/briefing-room/",
        "kind": "habitat"
      },
      {
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      },
      {
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to emotion",
        "slug": "appeal-to-emotion",
        "path": "/fallacies/appeal-to-emotion/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The transcript",
        "slug": "the-transcript",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "WMD mongering",
    "slug": "wmd-mongering",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/wmd-mongering.json",
    "path": "/moves/wmd-mongering/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˌdʌb.əl.juː.iːˈdiː ˈmʌŋ.ɡər.ɪŋ/",
    "position": 24,
    "sort": {
      "impact": 5,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "English: the trade in weapons that may not exist, sold by the people who would know.",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "A war that needs a reason the public will accept before the evidence is in."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "The case is a dossier, the dossier is a summary, and the summary is a mood."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Demand the inspectors' report and the date, in public, before the vote. A threat that cannot survive inspection was a sales document."
      }
    ],
    "voice": "The case is a dossier, the dossier is a summary, and the summary is a mood.",
    "senses": [
      "The move of selling a war with a threat nobody can see: the tube trailer photographed from a low angle, the aluminium tubes, the mobile laboratory that is always forty-five minutes away.",
      "It works because the public cannot audit a capability and the claim is unfalsifiable in the time available. By the time the inspectors publish, the vote is taken, the war is running, and the correction is a footnote in somebody else's memoir."
    ],
    "notes": [],
    "example": "\"We cannot wait for the smoking gun to become a mushroom cloud\" - **WMD mongering**, in the sentence that made waiting sound like complicity.",
    "cite": {
      "label": "Wikipedia · Iraq and weapons of mass destruction",
      "url": "https://en.wikipedia.org/wiki/Iraq_and_weapons_of_mass_destruction"
    },
    "summary": "The move of selling a war with a threat nobody can see: the tube trailer photographed from a low angle, the aluminium tubes, the mobile laboratory...",
    "og": "/og/move/wmd-mongering.png?v=0c354a30",
    "definition": "The move of selling a war with a threat nobody can see: the tube trailer photographed from a low angle, the aluminium tubes, the mobile laboratory that is always forty-five minutes away.",
    "confusedWith": [
      {
        "term": "Proof by assertion",
        "slug": "proof-by-assertion",
        "tell": "Proof by assertion repeats the claim; WMD mongering manufactures the exhibit.",
        "path": "/fallacies/proof-by-assertion/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Forever war",
        "slug": "forever-war",
        "path": "/abilities/forever-war/",
        "kind": "ability"
      },
      {
        "term": "Dramagogue",
        "slug": "dramagogue",
        "path": "/species/dramagogue/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to fear",
        "slug": "appeal-to-fear",
        "path": "/fallacies/appeal-to-fear/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "performs",
        "label": "Performed by",
        "term": "Dramagogue",
        "slug": "dramagogue",
        "path": "/species/dramagogue/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Briefing room",
        "slug": "briefing-room",
        "path": "/habitats/briefing-room/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The second source",
        "slug": "the-second-source",
        "path": "/remedies/the-second-source/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Lobbyism",
    "slug": "lobbyism",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/lobbyism.json",
    "path": "/abilities/lobbyism/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˈlɒb.i.ɪ.zəm/",
    "position": 25,
    "sort": {
      "impact": 5,
      "abuse": 5,
      "blowback": 1
    },
    "etymology": "From the lobby outside the chamber floor, with the -ism that turns a place into a system.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "The capability of an industry to staff the committee that oversees it: the draft arrives with the regulated party's letterhead already on it."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "Any body with a trade association, a district to spend in, and a former staffer to hire."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Read the bill's authorship and the revolving door's dates: who wrote it, and where they worked the year before."
      }
    ],
    "voice": "The capability of an industry to staff the committee that oversees it: the draft arrives with the regulated party's letterhead already on it.",
    "senses": [
      "The system in which the regulated write the regulation: the model statute circulated to forty legislatures, the amendment drafted by the trade group, the hearing whose witnesses were chosen by the committee's friends.",
      "It works because the legislator needs the expertise and the industry is the only body that funds it at scale. The information is real, the interest is real, and the two arrive in the same envelope."
    ],
    "notes": [],
    "example": "\"The bill was drafted with input from stakeholders\" - **lobbyism** in one line: the stakeholders wrote it, and the input was the comma they removed.",
    "cite": {
      "label": "Wikipedia · Lobbying",
      "url": "https://en.wikipedia.org/wiki/Lobbying"
    },
    "summary": "The system in which the regulated write the regulation: the model statute circulated to forty legislatures, the amendment drafted by the trade...",
    "og": "/og/ability/lobbyism.png?v=4c249257",
    "definition": "The system in which the regulated write the regulation: the model statute circulated to forty legislatures, the amendment drafted by the trade group, the hearing whose witnesses were chosen by the committee's friends.",
    "confusedWith": [
      {
        "term": "Access",
        "slug": "access",
        "tell": "Access buys the meeting; lobbyism writes the text the meeting was about.",
        "path": "/buffs/access/",
        "kind": "buff"
      }
    ],
    "related": [
      {
        "term": "Citizens United",
        "slug": "citizens-united",
        "path": "/abilities/citizens-united/",
        "kind": "ability"
      },
      {
        "term": "Cronycle",
        "slug": "cronycle",
        "path": "/abilities/cronycle/",
        "kind": "ability"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "uses",
        "label": "Used by",
        "term": "Slopagandist",
        "slug": "slopagandist",
        "path": "/species/slopagandist/",
        "kind": "species"
      },
      {
        "rel": "uses",
        "label": "Used by",
        "term": "Industry conference",
        "slug": "industry-conference",
        "path": "/habitats/industry-conference/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Records request",
        "slug": "records-request",
        "path": "/remedies/records-request/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "PAC check",
    "slug": "pac-check",
    "kind": "buff",
    "kindLabel": "Buff",
    "source": "data/entries/buffs/pac-check.json",
    "path": "/buffs/pac-check/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/pæk tʃek/",
    "position": 26,
    "sort": {
      "impact": 4,
      "abuse": 5,
      "blowback": 2
    },
    "etymology": "American political finance: the committee's cheque, delivered before the vote and disclosed after it.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "A temporary condition in which a vote arrives already paid for: the maximum contribution, the bundled list, and a member who is grateful in a way that is entirely legal."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "The money is disclosed after the vote and remembered at the next one."
      },
      {
        "key": "expires",
        "label": "Expires",
        "type": "text",
        "value": "At the next filing deadline, or when the donor's interest moves to a different committee."
      }
    ],
    "voice": "The money is disclosed after the vote and remembered at the next one.",
    "senses": [
      "The condition of being funded: the contribution lands inside the limit, the bundler collects the rest, and the vote that follows is the receipt.",
      "It works because nothing about it is a secret. The amount is public, the timing is legal, and the favour is never written down - a transaction with a receipt and no contract."
    ],
    "notes": [],
    "example": "\"Our support reflects a shared commitment to the district\" - the **PAC check** was itemised in the filing, one month before the markup.",
    "cite": {
      "label": "Wikipedia · Political action committee",
      "url": "https://en.wikipedia.org/wiki/Political_action_committee"
    },
    "summary": "The condition of being funded: the contribution lands inside the limit, the bundler collects the rest, and the vote that follows is the receipt.",
    "og": "/og/buff/pac-check.png?v=b98ba1f7",
    "definition": "The condition of being funded: the contribution lands inside the limit, the bundler collects the rest, and the vote that follows is the receipt.",
    "confusedWith": [
      {
        "term": "Coattails",
        "slug": "coattails",
        "tell": "Coattails carry a candidate on somebody else's popularity; a PAC check carries a vote on somebody else's money.",
        "path": "/buffs/coattails/",
        "kind": "buff"
      }
    ],
    "related": [
      {
        "term": "Citizens United",
        "slug": "citizens-united",
        "path": "/abilities/citizens-united/",
        "kind": "ability"
      },
      {
        "term": "Lobbyism",
        "slug": "lobbyism",
        "path": "/abilities/lobbyism/",
        "kind": "ability"
      }
    ],
    "edges": [],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "Oil diplomacy",
    "slug": "oil-diplomacy",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/oil-diplomacy.json",
    "path": "/abilities/oil-diplomacy/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ɔɪl dɪˈpləʊ.mə.si/",
    "position": 27,
    "sort": {
      "impact": 5,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "English: foreign policy conducted through the price of a barrel, where the communiqué is written in the futures market.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "The capability of a state to convert a commodity into leverage: the pipeline is the argument, the price is the concession, and the alliance is renewed at the pump."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "Any government that sits on the thing everyone else has to burn."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Decouple the price from the policy: storage, substitutes, and a treaty that does not expire with the spot price."
      }
    ],
    "voice": "The capability of a state to convert a commodity into leverage: the pipeline is the argument, the price is the concession, and the alliance is renewed at the pump.",
    "senses": [
      "The conduct of foreign policy by supply: the visit timed to the production cut, the friendship priced per barrel, the sanction that is really a market position.",
      "It works because the commodity is real and the leverage is measurable. A state that can move the price can move the government that buys it, and no memorandum of understanding is as binding as a winter."
    ],
    "notes": [],
    "example": "\"We discussed energy security\" - **oil diplomacy**: the two governments discussed the price, and the price was the discussion.",
    "cite": {
      "label": "Wikipedia · Energy diplomacy",
      "url": "https://en.wikipedia.org/wiki/Energy_diplomacy"
    },
    "summary": "The conduct of foreign policy by supply: the visit timed to the production cut, the friendship priced per barrel, the sanction that is really...",
    "og": "/og/ability/oil-diplomacy.png?v=1ab92b38",
    "definition": "The conduct of foreign policy by supply: the visit timed to the production cut, the friendship priced per barrel, the sanction that is really a market position.",
    "confusedWith": [
      {
        "term": "Appeal to force",
        "slug": "appeal-to-force",
        "tell": "The appeal to force threatens the harm; oil diplomacy prices it, and a price is easier to agree with.",
        "path": "/fallacies/appeal-to-force/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Forever war",
        "slug": "forever-war",
        "path": "/abilities/forever-war/",
        "kind": "ability"
      },
      {
        "term": "Signaway",
        "slug": "signaway",
        "path": "/abilities/signaway/",
        "kind": "ability"
      },
      {
        "term": "The reserve",
        "slug": "the-reserve",
        "path": "/remedies/the-reserve/",
        "kind": "remedy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The reserve",
        "slug": "the-reserve",
        "path": "/remedies/the-reserve/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Climate hoax",
    "slug": "climate-hoax",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/climate-hoax.json",
    "path": "/abilities/climate-hoax/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/ˈklaɪ.mət həʊks/",
    "position": 28,
    "sort": {
      "impact": 5,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "English: the finding relabelled as a fraud, so that the measurement becomes a motive.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "The capability of a funded interest to convert a measurement into an opinion: the thermometer is real, the reading is a debate, and the debate is the product."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "Any interest that needs the finding to stay a controversy for one more budget cycle."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what would falsify it, then point at the number that has not moved. A hoax is a claim with no test; this one has forty years of them."
      }
    ],
    "voice": "The capability of a funded interest to convert a measurement into an opinion: the thermometer is real, the reading is a debate, and the debate is the product.",
    "senses": [
      "The manufacture of doubt about a measurement: the same three contrarian papers circulated for a decade, the expert with a degree in something else, the study that is always about to be published.",
      "It works because doubt is cheaper than denial. You do not have to win the argument, only keep it open - and an open argument is a reason to wait, which is the only policy the funder needed."
    ],
    "notes": [],
    "example": "\"The science isn't settled\" - the **climate hoax** in six words, forty years after the first consensus, by a body that had settled its own position in a memo.",
    "cite": {
      "label": "Wikipedia · Climate change denial",
      "url": "https://en.wikipedia.org/wiki/Climate_change_denial"
    },
    "summary": "The manufacture of doubt about a measurement: the same three contrarian papers circulated for a decade, the expert with a degree in something else...",
    "og": "/og/ability/climate-hoax.png?v=8d34506b",
    "definition": "The manufacture of doubt about a measurement: the same three contrarian papers circulated for a decade, the expert with a degree in something else, the study that is always about to be published.",
    "confusedWith": [
      {
        "term": "Bothsidesing",
        "slug": "bothsidesing",
        "tell": "Bothsidesing gives a finding equal time with its denial; the climate hoax is the campaign that made the denial worth airing.",
        "path": "/moves/bothsidesing/",
        "kind": "move"
      }
    ],
    "related": [
      {
        "term": "Dramagogue",
        "slug": "dramagogue",
        "path": "/species/dramagogue/",
        "kind": "species"
      },
      {
        "term": "Forever war",
        "slug": "forever-war",
        "path": "/abilities/forever-war/",
        "kind": "ability"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "uses",
        "label": "Used by",
        "term": "Slopagandist",
        "slug": "slopagandist",
        "path": "/species/slopagandist/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The statistician",
        "slug": "the-statistician",
        "path": "/keystones/the-statistician/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Forever war",
    "slug": "forever-war",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/forever-war.json",
    "path": "/abilities/forever-war/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": "/fəˈrev.ə wɔː/",
    "position": 29,
    "sort": {
      "impact": 5,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "English: the war that outlives the debate that authorised it, renewed by the authorisation rather than by a vote.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "The capability of a conflict to keep going without being decided: the authorisation renews itself, the enemy becomes a noun, and the budget becomes a baseline."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "Any legislature that would rather not vote on it again."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "A sunset clause with a date on it, and a renewal that has to be taken in daylight."
      }
    ],
    "voice": "The capability of a conflict to keep going without being decided: the authorisation renews itself, the enemy becomes a noun, and the budget becomes a baseline.",
    "senses": [
      "The war that continues because the alternative is a vote: the authorisation from one conflict stretched over four, the troop level that is a floor rather than a decision, the enemy renamed so the paperwork still applies.",
      "It works because ending a war requires a majority and continuing one requires only inertia. Each year's appropriation is last year's plus a little, and nobody has to defend the sum - only the increment."
    ],
    "notes": [],
    "example": "\"We remain engaged in the region\" - a **forever war**, authorised before most of the current Congress was elected and renewed by nobody in particular.",
    "cite": {
      "label": "Wikipedia · Perpetual war",
      "url": "https://en.wikipedia.org/wiki/Perpetual_war"
    },
    "summary": "The war that continues because the alternative is a vote: the authorisation from one conflict stretched over four, the troop level that is a floor...",
    "og": "/og/ability/forever-war.png?v=e2c0d770",
    "definition": "The war that continues because the alternative is a vote: the authorisation from one conflict stretched over four, the troop level that is a floor rather than a decision, the enemy renamed so the paperwork still applies.",
    "confusedWith": [
      {
        "term": "Omnibust",
        "slug": "omnibust",
        "tell": "Omnibust bundles what cannot pass alone; a forever war is bundled with the last authorisation and never unbundled.",
        "path": "/abilities/omnibust/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "WMD mongering",
        "slug": "wmd-mongering",
        "path": "/moves/wmd-mongering/",
        "kind": "move"
      },
      {
        "term": "Climate hoax",
        "slug": "climate-hoax",
        "path": "/abilities/climate-hoax/",
        "kind": "ability"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "uses",
        "label": "Used by",
        "term": "Dramagogue",
        "slug": "dramagogue",
        "path": "/species/dramagogue/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Sunset clause",
        "slug": "sunset-clause",
        "path": "/remedies/sunset-clause/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Appeal to emotion",
    "slug": "appeal-to-emotion",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/appeal-to-emotion.json",
    "path": "/fallacies/appeal-to-emotion/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 101,
    "sort": {
      "impact": 5,
      "abuse": 5,
      "blowback": 2
    },
    "etymology": "Latin: argumentum ad passiones, an argument addressed to feeling rather than to the claim.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "The stakes are high enough that feeling something is unavoidable."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The appeal is to what the audience will feel if the claim is false, not to why it is true."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Separate the feeling from the fact and ask what evidence would settle it. The feeling does not disappear; it just stops voting."
      }
    ],
    "voice": "The appeal is to what the audience will feel if the claim is false, not to why it is true.",
    "senses": [
      "Treating an emotional reaction as evidence for a factual claim - fear, anger, sympathy, or pride standing in for a reason.",
      "It works because a feeling is real. The hearer is not imagining the dread; they are imagining that the dread is proof. Emotion supplies the urgency a premises-and-conclusion argument cannot."
    ],
    "notes": [],
    "example": "*\"Think of the children\"* attached to a zoning variance about a parking lot. The children are real, the parking lot is real, and the sentence has not connected them.",
    "cite": {
      "label": "Wikipedia · Appeal to emotion",
      "url": "https://en.wikipedia.org/wiki/Appeal_to_emotion"
    },
    "summary": "Informal · Red herring fallacy: Treating an emotional reaction as evidence for a factual claim - fear, anger, sympathy, or pride standing in for a reason.",
    "og": "/og/fallacy/appeal-to-emotion.png?v=35a4afeb",
    "definition": "Treating an emotional reaction as evidence for a factual claim - fear, anger, sympathy, or pride standing in for a reason.",
    "confusedWith": [
      {
        "term": "Appeal to fear",
        "slug": "appeal-to-fear",
        "tell": "Emotion is the general case; fear is its most reliable channel, and its most common disguise.",
        "path": "/fallacies/appeal-to-fear/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Motte-and-bailey fallacy",
        "slug": "motte-and-bailey-fallacy",
        "path": "/fallacies/motte-and-bailey-fallacy/",
        "kind": "fallacy"
      },
      {
        "term": "Appeal to pity",
        "slug": "appeal-to-pity",
        "path": "/fallacies/appeal-to-pity/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Playtriot",
        "slug": "playtriot",
        "path": "/species/playtriot/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Patriotainer",
        "slug": "patriotainer",
        "path": "/species/patriotainer/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Dead cat",
        "slug": "dead-cat",
        "path": "/moves/dead-cat/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Angrineer",
        "slug": "angrineer",
        "path": "/species/angrineer/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Martyrholic",
        "slug": "martyrholic",
        "path": "/species/martyrholic/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Plutomartyr",
        "slug": "plutomartyr",
        "path": "/species/plutomartyr/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "The Feed",
        "slug": "the-feed",
        "path": "/habitats/the-feed/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Hot mic",
        "slug": "hot-mic",
        "path": "/buffs/hot-mic/",
        "kind": "buff"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Appeal to fear",
    "slug": "appeal-to-fear",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/appeal-to-fear.json",
    "path": "/fallacies/appeal-to-fear/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 102,
    "sort": {
      "impact": 5,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Latin: argumentum ad metum. The oldest political argument, and the one with the shortest feedback loop.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "Something frightening is adjacent to the decision, and the case for the proposal is weak."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The argument ends in a threat, and the threat is doing all the work."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the proposed mechanism, then for the probability. Fear is a reason to look; it is not a reason to conclude."
      }
    ],
    "voice": "The argument ends in a threat, and the threat is doing all the work.",
    "senses": [
      "Arguing for a course of action by amplifying what will happen if it is refused, rather than by showing that it will work.",
      "It works because fear narrows attention. A frightened audience stops asking whether the proposal is good and starts asking whether the alternative is survivable."
    ],
    "notes": [],
    "example": "*\"If we do nothing, they win.\"* Nothing is not on the ballot; the question was the budget line, which is a different sentence about a different thing.",
    "cite": {
      "label": "Wikipedia · Appeal to fear",
      "url": "https://en.wikipedia.org/wiki/Appeal_to_fear"
    },
    "summary": "Informal · Red herring fallacy: Arguing for a course of action by amplifying what will happen if it is refused, rather than by showing that it will work.",
    "og": "/og/fallacy/appeal-to-fear.png?v=a4887673",
    "definition": "Arguing for a course of action by amplifying what will happen if it is refused, rather than by showing that it will work.",
    "confusedWith": [
      {
        "term": "Appeal to emotion",
        "slug": "appeal-to-emotion",
        "tell": "Fear is a channel of the wider emotional appeal, and the one that most reliably skips the argument.",
        "path": "/fallacies/appeal-to-emotion/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Slippery slope",
        "slug": "slippery-slope",
        "path": "/fallacies/slippery-slope/",
        "kind": "fallacy"
      },
      {
        "term": "Appeal to force",
        "slug": "appeal-to-force",
        "path": "/fallacies/appeal-to-force/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Omnibust",
        "slug": "omnibust",
        "path": "/abilities/omnibust/",
        "kind": "ability"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Heckler's veto",
        "slug": "hecklers-veto",
        "path": "/moves/hecklers-veto/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "School board meeting",
        "slug": "school-board-meeting",
        "path": "/habitats/school-board-meeting/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "SLAPP",
        "slug": "slapp",
        "path": "/abilities/slapp/",
        "kind": "ability"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Dramagogue",
        "slug": "dramagogue",
        "path": "/species/dramagogue/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Angrineer",
        "slug": "angrineer",
        "path": "/species/angrineer/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Crisisglow",
        "slug": "crisisglow",
        "path": "/buffs/crisisglow/",
        "kind": "buff"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "WMD mongering",
        "slug": "wmd-mongering",
        "path": "/moves/wmd-mongering/",
        "kind": "move"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Moving the goalposts",
    "slug": "moving-the-goalposts",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/moving-the-goalposts.json",
    "path": "/fallacies/moving-the-goalposts/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 103,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 4
    },
    "etymology": "From the pitch: the shot went in, so the posts are moved back and the point does not count.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Presumption"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "The evidence asked for has just been supplied."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The standard changes at the moment it is satisfied, and only then."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Fix the standard in writing before the evidence is gathered. If the standard moves again, the argument is over, and say so."
      }
    ],
    "voice": "The standard changes at the moment it is satisfied, and only then.",
    "senses": [
      "Demanding new evidence after the original demand has been met.",
      "It works because each new request sounds reasonable on its own. Nobody agrees to an impossible standard all at once; they agree to a series of fair-sounding ones."
    ],
    "notes": [],
    "example": "*\"Show me the emails.\"* The emails are produced. \"Emails can be edited - show me the metadata.\" The metadata would not have been mentioned yesterday.",
    "cite": {
      "label": "Wikipedia · Moving the goalposts",
      "url": "https://en.wikipedia.org/wiki/Moving_the_goalposts"
    },
    "summary": "Informal · Presumption fallacy: Demanding new evidence after the original demand has been met.",
    "og": "/og/fallacy/moving-the-goalposts.png?v=81588fd4",
    "definition": "Demanding new evidence after the original demand has been met.",
    "confusedWith": [
      {
        "term": "No true Scotsman",
        "slug": "no-true-scotsman",
        "tell": "The Scotsman moves the group boundary; the goalposts move the evidentiary one.",
        "path": "/fallacies/no-true-scotsman/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Special pleading",
        "slug": "special-pleading",
        "path": "/fallacies/special-pleading/",
        "kind": "fallacy"
      },
      {
        "term": "Nirvana fallacy",
        "slug": "nirvana-fallacy",
        "path": "/fallacies/nirvana-fallacy/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Bleatkeeper",
        "slug": "bleatkeeper",
        "path": "/species/bleatkeeper/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "School board meeting",
        "slug": "school-board-meeting",
        "path": "/habitats/school-board-meeting/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Slopagandist",
        "slug": "slopagandist",
        "path": "/species/slopagandist/",
        "kind": "species"
      }
    ],
    "committedFrom": [
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Survivorship bias",
    "slug": "survivorship-bias",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/survivorship-bias.json",
    "path": "/fallacies/survivorship-bias/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 104,
    "sort": {
      "impact": 4,
      "abuse": 2,
      "blowback": 4
    },
    "etymology": "From the aircraft that returned: the armour study nearly went to the wings, until someone asked about the planes that did not come back.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Statistical"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A set of successes is being used to explain why a method works."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "Every case you can see succeeded, and nothing explains what happened to the others."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask where the failures went. If the answer is \"they are not in the dataset\", the dataset is the argument."
      }
    ],
    "voice": "Every case you can see succeeded, and nothing explains what happened to the others.",
    "senses": [
      "Drawing a conclusion from the cases that are visible while ignoring the cases that are missing because they failed.",
      "It works because the missing cases are missing. The sample looks complete precisely because the ones that would have completed it are not there to be counted."
    ],
    "notes": [],
    "example": "*\"Every founder I know says the degree was useless.\"* The founders who dropped out and failed are not at the conferences where this sentence gets said.",
    "cite": {
      "label": "Wikipedia · Survivorship bias",
      "url": "https://en.wikipedia.org/wiki/Survivorship_bias"
    },
    "summary": "Informal · Statistical fallacy: Drawing a conclusion from the cases that are visible while ignoring the cases that are missing because they failed.",
    "og": "/og/fallacy/survivorship-bias.png?v=e7d0cad7",
    "definition": "Drawing a conclusion from the cases that are visible while ignoring the cases that are missing because they failed.",
    "confusedWith": [
      {
        "term": "Cherry picking",
        "slug": "cherry-picking",
        "tell": "Cherry picking keeps the data and drops the rest; survivorship bias never had the rest - it was never recorded.",
        "path": "/fallacies/cherry-picking/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Anecdotal evidence",
        "slug": "anecdotal-evidence",
        "path": "/fallacies/anecdotal-evidence/",
        "kind": "fallacy"
      },
      {
        "term": "Base rate fallacy",
        "slug": "base-rate-fallacy",
        "path": "/fallacies/base-rate-fallacy/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "LARPtarian",
        "slug": "larptarian",
        "path": "/species/larptarian/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Patriotainment",
        "slug": "patriotainment",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Algodemic",
        "slug": "algodemic",
        "path": "/species/algodemic/",
        "kind": "species"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Association fallacy",
    "slug": "association-fallacy",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/association-fallacy.json",
    "path": "/fallacies/association-fallacy/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 105,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 4
    },
    "etymology": "Also guilt by association: the company a claim keeps is treated as the claim itself.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "An idea's supporters are easier to attack than the idea."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The response names the company and never the claim."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what the claim says and whether it is true. Who else believes it is a separate question with a separate answer."
      }
    ],
    "voice": "The response names the company and never the claim.",
    "senses": [
      "Rejecting or accepting an idea because of who else holds it, rather than because of what it says.",
      "It works because groups really do cluster. Sharing a conclusion with a bad actor is genuine information about the actor, and none at all about whether the conclusion is true."
    ],
    "notes": [],
    "example": "*\"That is the same thing the crank down the street says.\"* The crank is also right about the weather, and nobody checks the sky by checking him.",
    "cite": {
      "label": "Wikipedia · Association fallacy",
      "url": "https://en.wikipedia.org/wiki/Association_fallacy"
    },
    "summary": "Informal · Red herring fallacy: Rejecting or accepting an idea because of who else holds it, rather than because of what it says.",
    "og": "/og/fallacy/association-fallacy.png?v=7dea7f74",
    "definition": "Rejecting or accepting an idea because of who else holds it, rather than because of what it says.",
    "confusedWith": [
      {
        "term": "Ad hominem",
        "slug": "ad-hominem",
        "tell": "The association attacks the company the claim keeps; ad hominem attacks the person who made it.",
        "path": "/fallacies/ad-hominem/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Hasty generalization",
        "slug": "hasty-generalization",
        "path": "/fallacies/hasty-generalization/",
        "kind": "fallacy"
      },
      {
        "term": "Poisoning the well",
        "slug": "poisoning-the-well",
        "path": "/fallacies/poisoning-the-well/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Ismatic",
        "slug": "ismatic",
        "path": "/species/ismatic/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Shibbolether",
        "slug": "shibbolether",
        "path": "/species/shibbolether/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Biasographer",
        "slug": "biasographer",
        "path": "/species/biasographer/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Xenophobricator",
        "slug": "xenophobricator",
        "path": "/species/xenophobricator/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Group chat",
        "slug": "group-chat",
        "path": "/habitats/group-chat/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Appeal to motive",
    "slug": "appeal-to-motive",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/appeal-to-motive.json",
    "path": "/fallacies/appeal-to-motive/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 106,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "Also the circumstantial ad hominem: the argument is answered with an account of why the arguer wants it to be true.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A claim has been made by someone with an obvious interest in it."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The reply is entirely about who benefits, and the claim's evidence is not mentioned."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Separate interest from evidence: ask what the numbers say, then ask who profits. Both questions have answers and only one is about truth."
      }
    ],
    "voice": "The reply is entirely about who benefits, and the claim's evidence is not mentioned.",
    "senses": [
      "Dismissing a claim by attributing a motive to whoever made it, as though the motive settled the facts.",
      "It works because motives are real and often relevant. But a motive explains why someone is talking, not whether what they said is accurate - and the audience conflates the two."
    ],
    "notes": [],
    "example": "*\"Of course the landlord says rents are fine - he owns the building.\"* He does; the rent roll is still a document.",
    "cite": {
      "label": "Wikipedia · Appeal to motive",
      "url": "https://en.wikipedia.org/wiki/Appeal_to_motive"
    },
    "summary": "Informal · Red herring fallacy: Dismissing a claim by attributing a motive to whoever made it, as though the motive settled the facts.",
    "og": "/og/fallacy/appeal-to-motive.png?v=7b6ef2cd",
    "definition": "Dismissing a claim by attributing a motive to whoever made it, as though the motive settled the facts.",
    "confusedWith": [
      {
        "term": "Ad hominem",
        "slug": "ad-hominem",
        "tell": "Appeal to motive attacks the reason behind the claim; ad hominem attacks the person's character or record.",
        "path": "/fallacies/ad-hominem/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Poisoning the well",
        "slug": "poisoning-the-well",
        "path": "/fallacies/poisoning-the-well/",
        "kind": "fallacy"
      },
      {
        "term": "Bulverism",
        "slug": "bulverism",
        "path": "/fallacies/bulverism/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Xenophobricator",
        "slug": "xenophobricator",
        "path": "/species/xenophobricator/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Dramagogue",
        "slug": "dramagogue",
        "path": "/species/dramagogue/",
        "kind": "species"
      }
    ],
    "committedFrom": [
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Appeal to pity",
    "slug": "appeal-to-pity",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/appeal-to-pity.json",
    "path": "/fallacies/appeal-to-pity/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 107,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "Latin: argumentum ad misericordiam - the claim is supported by how much its speaker has suffered.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A claim or a failing needs support and the speaker has a sympathetic history."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The case rests on what it cost the speaker, not on what the evidence shows."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Separate the hardship from the question: acknowledge the cost, then ask what the claim actually says."
      }
    ],
    "voice": "The case rests on what it cost the speaker, not on what the evidence shows.",
    "senses": [
      "Arguing that a claim is true, or an act excusable, because of the hardship of the person making it.",
      "It works because sympathy is a real moral response and the hardship is often genuine. Neither fact tells you whether the claim is accurate."
    ],
    "notes": [],
    "example": "*\"I lost my job over this, so you know I am telling the truth.\"* Losing a job is terrible and says nothing about the facts.",
    "cite": {
      "label": "Wikipedia · Appeal to pity",
      "url": "https://en.wikipedia.org/wiki/Appeal_to_pity"
    },
    "summary": "Informal · Red herring fallacy: Arguing that a claim is true, or an act excusable, because of the hardship of the person making it.",
    "og": "/og/fallacy/appeal-to-pity.png?v=307ea9b4",
    "definition": "Arguing that a claim is true, or an act excusable, because of the hardship of the person making it.",
    "confusedWith": [
      {
        "term": "Appeal to emotion",
        "slug": "appeal-to-emotion",
        "tell": "Pity is the specific channel; the emotional appeal is the whole family.",
        "path": "/fallacies/appeal-to-emotion/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Tu quoque",
        "slug": "tu-quoque",
        "path": "/fallacies/tu-quoque/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Martyrholic",
        "slug": "martyrholic",
        "path": "/species/martyrholic/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Plutomartyr",
        "slug": "plutomartyr",
        "path": "/species/plutomartyr/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Group chat",
        "slug": "group-chat",
        "path": "/habitats/group-chat/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Ad nauseam",
    "slug": "ad-nauseam",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/ad-nauseam.json",
    "path": "/fallacies/ad-nauseam/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 108,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Latin: \"to the point of sickness\" - the argument that wins by making the audience tired.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Relevance"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A claim has been answered once and the answer was not accepted."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The same sentence returns unchanged, and the replies get shorter."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Answer once, note that the answer stands, and stop. Repetition is a contest of stamina, and it can be declined."
      }
    ],
    "voice": "The same sentence returns unchanged, and the replies get shorter.",
    "senses": [
      "Repeating a claim until objection feels pointless, and treating the exhaustion as agreement.",
      "It works on volume rather than content. Nobody can answer the same sentence forty times, so the fortieth repetition lands unanswered and looks unanswerable."
    ],
    "notes": [],
    "example": "*\"It was the biggest crowd ever. Biggest crowd. Everyone agrees it was the biggest crowd.\"* Three sentences, one claim, no count.",
    "cite": {
      "label": "Wikipedia · Ad nauseam",
      "url": "https://en.wikipedia.org/wiki/Ad_nauseam"
    },
    "summary": "Informal · Relevance fallacy: Repeating a claim until objection feels pointless, and treating the exhaustion as agreement.",
    "og": "/og/fallacy/ad-nauseam.png?v=b20e0b0c",
    "definition": "Repeating a claim until objection feels pointless, and treating the exhaustion as agreement.",
    "confusedWith": [
      {
        "term": "Proof by assertion",
        "slug": "proof-by-assertion",
        "tell": "Proof by assertion repeats to sound certain; ad nauseam repeats to make the audience stop asking.",
        "path": "/fallacies/proof-by-assertion/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Gish gallop",
        "slug": "gish-gallop",
        "path": "/fallacies/gish-gallop/",
        "kind": "fallacy"
      },
      {
        "term": "Thought-terminating cliché",
        "slug": "thought-terminating-cliche",
        "path": "/fallacies/thought-terminating-cliche/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Filibluster",
        "slug": "filibluster",
        "path": "/abilities/filibluster/",
        "kind": "ability"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Ricochetoric",
        "slug": "ricochetoric",
        "path": "/species/ricochetoric/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Algodemic",
        "slug": "algodemic",
        "path": "/species/algodemic/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Slopagandist",
        "slug": "slopagandist",
        "path": "/species/slopagandist/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Appeal to novelty",
    "slug": "appeal-to-novelty",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/appeal-to-novelty.json",
    "path": "/fallacies/appeal-to-novelty/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 109,
    "sort": {
      "impact": 2,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "Latin: argumentum ad novitatem - the newest thing is treated as the best thing, and the year as an argument.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A practice or claim is being defended and its only advantage is being recent."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The support is a date: it is 2026, nobody does that anymore."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what changed. If nothing changed in the evidence, the calendar is not an argument."
      }
    ],
    "voice": "The support is a date: it is 2026, nobody does that anymore.",
    "senses": [
      "Treating a claim or a practice as correct because it is new, or an older one as wrong because it is old.",
      "It works because progress is real and the future usually arrives. Recency is genuine evidence of relevance; it is not evidence of correctness, and the two are easy to confuse in a feed."
    ],
    "notes": [],
    "example": "*\"Nobody uses cash anymore.\"* Most people still do; the sentence is about the future the speaker would like.",
    "cite": {
      "label": "Wikipedia · Appeal to novelty",
      "url": "https://en.wikipedia.org/wiki/Appeal_to_novelty"
    },
    "summary": "Informal · Red herring fallacy: Treating a claim or a practice as correct because it is new, or an older one as wrong because it is old.",
    "og": "/og/fallacy/appeal-to-novelty.png?v=e690c68e",
    "definition": "Treating a claim or a practice as correct because it is new, or an older one as wrong because it is old.",
    "confusedWith": [
      {
        "term": "Appeal to tradition",
        "slug": "appeal-to-tradition",
        "tell": "Tradition cites age as proof; novelty cites youth as proof. Both substitute a timestamp for a reason.",
        "path": "/fallacies/appeal-to-tradition/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Appeal to nature",
        "slug": "appeal-to-nature",
        "path": "/fallacies/appeal-to-nature/",
        "kind": "fallacy"
      },
      {
        "term": "Argumentum ad populum",
        "slug": "argumentum-ad-populum",
        "path": "/fallacies/argumentum-ad-populum/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Honeymoan",
        "slug": "honeymoan",
        "path": "/buffs/honeymoan/",
        "kind": "buff"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Algodemic",
        "slug": "algodemic",
        "path": "/species/algodemic/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "The Feed",
        "slug": "the-feed",
        "path": "/habitats/the-feed/",
        "kind": "habitat"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Industry conference",
        "slug": "industry-conference",
        "path": "/habitats/industry-conference/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Appeal to consequences",
    "slug": "appeal-to-consequences",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/appeal-to-consequences.json",
    "path": "/fallacies/appeal-to-consequences/",
    "chapter": "fearmongering-grift",
    "chapterRoman": "IV",
    "chapterTitle": "Fearmongering, Grift & Algorithmic Radicalization",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 110,
    "sort": {
      "impact": 3,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "Latin: argumentum ad consequentiam - the belief is judged by how it would feel for it to be true.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A claim has implications the speaker cannot accept."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The reply describes what would happen if the claim were true, and stops there."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Separate the two questions: what is true, and what to do about it. Disliking the second answer does not change the first."
      }
    ],
    "voice": "The reply describes what would happen if the claim were true, and stops there.",
    "senses": [
      "Arguing that a claim is false because its consequences would be unpleasant, or true because they would be convenient.",
      "It works because consequences are legitimately part of policy - just not of truth. The sentence moves from what follows to what is, and the move is one word wide."
    ],
    "notes": [],
    "example": "*\"If that were true, the whole policy would be indefensible.\"* It may well be indefensible; the audit found what it found.",
    "cite": {
      "label": "Wikipedia · Appeal to consequences",
      "url": "https://en.wikipedia.org/wiki/Appeal_to_consequences"
    },
    "summary": "Informal · Red herring fallacy: Arguing that a claim is false because its consequences would be unpleasant, or true because they would be convenient.",
    "og": "/og/fallacy/appeal-to-consequences.png?v=eb0672a5",
    "definition": "Arguing that a claim is false because its consequences would be unpleasant, or true because they would be convenient.",
    "confusedWith": [
      {
        "term": "Appeal to fear",
        "slug": "appeal-to-fear",
        "tell": "Fear forecasts the bad outcome to end the argument; consequences use the bad outcome as a disproof.",
        "path": "/fallacies/appeal-to-fear/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Slippery slope",
        "slug": "slippery-slope",
        "path": "/fallacies/slippery-slope/",
        "kind": "fallacy"
      },
      {
        "term": "Just-world hypothesis",
        "slug": "just-world-hypothesis",
        "path": "/fallacies/just-world-hypothesis/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Dramagogue",
        "slug": "dramagogue",
        "path": "/species/dramagogue/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Plutomartyr",
        "slug": "plutomartyr",
        "path": "/species/plutomartyr/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Rally",
        "slug": "rally",
        "path": "/habitats/rally/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Passoffist",
    "slug": "passoffist",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/passoffist.json",
    "path": "/species/passoffist/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": "/ˈpæs.ɒf.ɪst/",
    "position": 1,
    "sort": {
      "impact": 4,
      "abuse": 5,
      "blowback": 2
    },
    "etymology": "Blend of \"pass off\" + \"pacifist\" - the peacemaker whose peace is the subject never coming up",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A table where the subject has just arrived, and one person has decided the evening will not be about it."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Let's not make this political.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Has a view on everything except the thing just said",
          "Asks both sides to calm down, and means one",
          "Calls the argument the problem, never the claim"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what they think, not what should be done. Neutrality is a position on someone else's fight, and it survives only while the question stays about them: put it in the first person and the passoffist has to pick a side, which is the thing the mediating was for."
      }
    ],
    "voice": "\"Let's not make this political.\"",
    "senses": [
      "The pattern of keeping a subject off the table while looking fair about it: the topic changed, the link not opened, the dinner kept pleasant, the view never tested because it was never said.",
      "It works because a mediator is handed authority over a dispute without having to enter it, so the passoffist gets the standing of a neutral and the safety of a partisan - a seat at the table that never requires a vote."
    ],
    "notes": [],
    "example": "\"Asked what she thought of the removals, the **passoffist** observed that everyone was getting very heated, and suggested they talk about something else.\"",
    "cite": null,
    "summary": "The pattern of keeping a subject off the table while looking fair about it: the topic changed, the link not opened, the dinner kept pleasant...",
    "og": "/og/species/passoffist.png?v=5a160c45",
    "definition": "The pattern of keeping a subject off the table while looking fair about it: the topic changed, the link not opened, the dinner kept pleasant, the view never tested because it was never said.",
    "confusedWith": [
      {
        "term": "Decorumancer",
        "slug": "decorumancer",
        "tell": "Both end the argument without answering it: the decorumancer objects to the volume, the passoffist to the subject.",
        "path": "/species/decorumancer/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Provocrop",
        "slug": "provocrop",
        "path": "/species/provocrop/",
        "kind": "species"
      },
      {
        "term": "Capitulectual",
        "slug": "capitulectual",
        "path": "/species/capitulectual/",
        "kind": "species"
      },
      {
        "term": "Precedentarian",
        "slug": "precedentarian",
        "path": "/species/precedentarian/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Thought-terminating cliché",
        "slug": "thought-terminating-cliche",
        "path": "/fallacies/thought-terminating-cliche/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "False equivalence",
        "slug": "false-equivalence",
        "path": "/fallacies/false-equivalence/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argumentum ad populum",
        "slug": "argumentum-ad-populum",
        "path": "/fallacies/argumentum-ad-populum/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Shifting baseline",
        "slug": "shifting-baseline",
        "path": "/fallacies/shifting-baseline/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Normalcy bias",
        "slug": "normalcy-bias",
        "path": "/fallacies/normalcy-bias/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Group chat",
        "slug": "group-chat",
        "path": "/habitats/group-chat/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Notice and comment",
        "slug": "notice-and-comment",
        "path": "/remedies/notice-and-comment/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Provocrop",
    "slug": "provocrop",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/provocrop.json",
    "path": "/species/provocrop/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": "/ˈprɒv.ə.krɒp/",
    "position": 2,
    "sort": {
      "impact": 3,
      "abuse": 5,
      "blowback": 3
    },
    "etymology": "Blend of \"provocation\" + \"sharecropper\" - works a field of someone else's outrage and keeps a share of the crop",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A merchandise table at the back of a rally, and a slogan that was a headline this morning."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"It's just a shirt.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Wears the argument instead of making it",
          "Knows the slogan, not the policy behind it",
          "Buys the take from the people who sell it"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what they would vote for, not what they would wear. The provocrop holds the position on loan - the crop is someone else's, worn for the charge it carries - and a question about the policy calls in the rent."
      }
    ],
    "voice": "\"It's just a shirt.\"",
    "senses": [
      "The pattern of carrying a provocation as merchandise: the slogan on the chest, the flag on the truck, the insult on the bumper - worn for the charge it carries rather than for anything it commits the wearer to.",
      "It works because a shirt is a claim with no obligation attached. The take arrives ready-made, the reaction is immediate, nothing is asked of the wearer, and the rent for all of it is paid in what the room now finds normal."
    ],
    "notes": [],
    "example": "\"The slogan is on the shirt before the story is on the page: the **provocrop** carries this morning's headline as merchandise and lets the shirt make the argument.\"",
    "cite": null,
    "summary": "The pattern of carrying a provocation as merchandise: the slogan on the chest, the flag on the truck, the insult on the bumper - worn...",
    "og": "/og/species/provocrop.png?v=de1e0c73",
    "definition": "The pattern of carrying a provocation as merchandise: the slogan on the chest, the flag on the truck, the insult on the bumper - worn for the charge it carries rather than for anything it commits the wearer to.",
    "confusedWith": [
      {
        "term": "Slopagandist",
        "slug": "slopagandist",
        "tell": "The slopagandist makes the take; the provocrop buys it by the shirt.",
        "path": "/species/slopagandist/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Passoffist",
        "slug": "passoffist",
        "path": "/species/passoffist/",
        "kind": "species"
      },
      {
        "term": "Playtriot",
        "slug": "playtriot",
        "path": "/species/playtriot/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to ridicule",
        "slug": "appeal-to-ridicule",
        "path": "/fallacies/appeal-to-ridicule/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Thought-terminating cliché",
        "slug": "thought-terminating-cliche",
        "path": "/fallacies/thought-terminating-cliche/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Argumentum ad populum",
        "slug": "argumentum-ad-populum",
        "path": "/fallacies/argumentum-ad-populum/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Creeping normality",
        "slug": "creeping-normality",
        "path": "/fallacies/creeping-normality/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Rally",
        "slug": "rally",
        "path": "/habitats/rally/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Notice and comment",
        "slug": "notice-and-comment",
        "path": "/remedies/notice-and-comment/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Precedentarian",
    "slug": "precedentarian",
    "kind": "species",
    "kindLabel": "Species",
    "source": "data/entries/species/precedentarian.json",
    "path": "/species/precedentarian/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": "/ˌpres.ɪˈden.tɛə.ri.ən/",
    "position": 3,
    "sort": {
      "impact": 4,
      "abuse": 5,
      "blowback": 2
    },
    "etymology": "Blend of \"precedent\" + \"authoritarian\" - the one authority that never has to run for anything",
    "identification": [
      {
        "key": "occasion",
        "label": "Occasion",
        "type": "text",
        "value": "A budget line, a bylaw, or a rota that nobody in the room can remember choosing."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"This is how we have always done it.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Can name the year, never the reason",
          "Answers what was decided when the question is what it was for",
          "Treats a precedent as proof the question is closed"
        ]
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the decision, not the tradition: who signed it, what it replaced, and what it cost. A precedent that survives the minutes is a rule; one that does not was a habit, and habits are not authority."
      }
    ],
    "voice": "\"This is how we have always done it.\"",
    "senses": [
      "The pattern of treating the last decision as the decision: the practice nobody chose, defended because it exists, with the question closed by the fact that somebody answered it once.",
      "It works because continuity is worth something and memory is short. Most rules do carry a reason, so the precedentarian is right often enough never to have to say which ones - the burden lands on you to prove this is the exception, and the minutes are in a basement."
    ],
    "notes": [],
    "example": "\"Asked why the roster worked that way, the **precedentarian** said it had been like that since 1994, which was true, and which nobody had checked.\"",
    "cite": {
      "label": "Wikipedia · Status quo bias",
      "url": "https://en.wikipedia.org/wiki/Status_quo_bias"
    },
    "summary": "The pattern of treating the last decision as the decision: the practice nobody chose, defended because it exists, with the question closed...",
    "og": "/og/species/precedentarian.png?v=7862965e",
    "definition": "The pattern of treating the last decision as the decision: the practice nobody chose, defended because it exists, with the question closed by the fact that somebody answered it once.",
    "confusedWith": [
      {
        "term": "Biasographer",
        "slug": "biasographer",
        "tell": "The biasographer writes the flattering account; the precedentarian cites it as a constraint.",
        "path": "/species/biasographer/",
        "kind": "species"
      }
    ],
    "related": [
      {
        "term": "Passoffist",
        "slug": "passoffist",
        "path": "/species/passoffist/",
        "kind": "species"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to tradition",
        "slug": "appeal-to-tradition",
        "path": "/fallacies/appeal-to-tradition/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Thought-terminating cliché",
        "slug": "thought-terminating-cliche",
        "path": "/fallacies/thought-terminating-cliche/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Normalcy bias",
        "slug": "normalcy-bias",
        "path": "/fallacies/normalcy-bias/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Industry conference",
        "slug": "industry-conference",
        "path": "/habitats/industry-conference/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The transcript",
        "slug": "the-transcript",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Soft launch",
    "slug": "soft-launch",
    "kind": "move",
    "kindLabel": "Move",
    "source": "data/entries/moves/soft-launch.json",
    "path": "/moves/soft-launch/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun / verb",
    "ipa": "/sɒft lɔːntʃ/",
    "position": 4,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "English: from software, where a product ships quietly to see whether it breaks before anyone is told it exists.",
    "identification": [
      {
        "key": "trigger",
        "label": "Trigger",
        "type": "text",
        "value": "A change that would be contested if it were announced and unremarkable if it were not."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "A form that quietly gains a field, a fee that appears on the next statement, a policy page edited on a Friday with no changelog."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the changelog. Every quiet change has an author, a date and a diff; publish the diff on a schedule and the soft launch becomes an announcement with worse timing."
      }
    ],
    "voice": "A form that quietly gains a field, a fee that appears on the next statement, a policy page edited on a Friday with no changelog.",
    "senses": [
      "The move of shipping a contested change without announcing it: no speech, no press release, a line on a form and a date already in the past, and by the time anyone notices they are living under the arrangement.",
      "It works because implementation beats argument. An announcement invites a hearing, a comment period and a vote; a deployment invites a complaint from whoever happens to meet it, and the people who would have organised against it find out one at a time."
    ],
    "notes": [],
    "example": "\"The **soft launch** was a checkbox on page four of a renewal form; by the time the council asked who approved it, four thousand people had already agreed.\"",
    "cite": {
      "label": "Wikipedia · Soft launch",
      "url": "https://en.wikipedia.org/wiki/Soft_launch"
    },
    "summary": "The move of shipping a contested change without announcing it: no speech, no press release, a line on a form and a date already in the past...",
    "og": "/og/move/soft-launch.png?v=27649eaf",
    "definition": "The move of shipping a contested change without announcing it: no speech, no press release, a line on a form and a date already in the past, and by the time anyone notices they are living under the arrangement.",
    "confusedWith": [
      {
        "term": "Trial balloon",
        "slug": "trial-balloon",
        "tell": "The trial balloon asks the room; the soft launch asks the silence.",
        "path": "/moves/trial-balloon/",
        "kind": "move"
      }
    ],
    "related": [
      {
        "term": "Friday news dump",
        "slug": "friday-news-dump",
        "path": "/moves/friday-news-dump/",
        "kind": "move"
      },
      {
        "term": "Creeping normality",
        "slug": "creeping-normality",
        "path": "/fallacies/creeping-normality/",
        "kind": "fallacy"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Shifting baseline",
        "slug": "shifting-baseline",
        "path": "/fallacies/shifting-baseline/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Industry conference",
        "slug": "industry-conference",
        "path": "/habitats/industry-conference/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Notice and comment",
        "slug": "notice-and-comment",
        "path": "/remedies/notice-and-comment/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Grandfather clause",
    "slug": "grandfather-clause",
    "kind": "ability",
    "kindLabel": "Ability",
    "source": "data/entries/abilities/grandfather-clause.json",
    "path": "/abilities/grandfather-clause/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": "/ˈɡræn.fɑː.ðə klɔːz/",
    "position": 5,
    "sort": {
      "impact": 5,
      "abuse": 3,
      "blowback": 2
    },
    "etymology": "American: from the literacy tests that exempted any man whose grandfather had voted - the exemption was the point and the test was the alibi.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Keeps the existing practice legal while the new rule binds everyone who arrives after it, so the baseline never actually moves."
      },
      {
        "key": "available_to",
        "label": "Available to",
        "type": "text",
        "value": "Any legislature that wants a reform to look larger than the number of people it covers."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Date the exemption. A grandfather clause with an end date is a transition; one without is a permanent carve-out in a reform's clothes, and the difference is a line nobody reads."
      }
    ],
    "voice": "Keeps the existing practice legal while the new rule binds everyone who arrives after it, so the baseline never actually moves.",
    "senses": [
      "The legislative move that exempts what is already there: the rule applies to the future, the present keeps its permission, and the practice the rule was written about survives because it arrived first.",
      "It works because transition relief is reasonable. Every real reform lets people finish what they started, and the grandfather clause arrives wearing that reason - when the transition ends is the only thing that separates the two, and that date is never in the text."
    ],
    "notes": [],
    "example": "\"The **grandfather clause** exempted every plant already built, which was every plant, so the rule applied to a future that had not been scheduled.\"",
    "cite": {
      "label": "Wikipedia · Grandfather clause",
      "url": "https://en.wikipedia.org/wiki/Grandfather_clause"
    },
    "summary": "The legislative move that exempts what is already there: the rule applies to the future, the present keeps its permission, and the practice...",
    "og": "/og/ability/grandfather-clause.png?v=fb821042",
    "definition": "The legislative move that exempts what is already there: the rule applies to the future, the present keeps its permission, and the practice the rule was written about survives because it arrived first.",
    "confusedWith": [
      {
        "term": "The carve-out",
        "slug": "the-carve-out",
        "tell": "The carve-out writes the exception into the rule; the grandfather clause writes the rule around what already exists.",
        "path": "/remedies/the-carve-out/",
        "kind": "remedy"
      }
    ],
    "related": [
      {
        "term": "Signaway",
        "slug": "signaway",
        "path": "/abilities/signaway/",
        "kind": "ability"
      },
      {
        "term": "Pocketveto",
        "slug": "pocketveto",
        "path": "/abilities/pocketveto/",
        "kind": "ability"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Shifting baseline",
        "slug": "shifting-baseline",
        "path": "/fallacies/shifting-baseline/",
        "kind": "fallacy"
      },
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Appeal to tradition",
        "slug": "appeal-to-tradition",
        "path": "/fallacies/appeal-to-tradition/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "Sunset clause",
        "slug": "sunset-clause",
        "path": "/remedies/sunset-clause/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Industry conference",
    "slug": "industry-conference",
    "kind": "habitat",
    "kindLabel": "Habitat",
    "source": "data/entries/habitats/industry-conference.json",
    "path": "/habitats/industry-conference/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": "/ˈɪn.də.stri ˈkɒn.fər.əns/",
    "position": 6,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 2
    },
    "etymology": "English: a conference is where an industry agrees with itself in public, and the programme is the agreement.",
    "identification": [
      {
        "key": "carriers",
        "label": "Carriers",
        "type": "text",
        "value": "The breakout session, the sponsored coffee break, the panel titled \"Navigating the New Normal\", the lanyard that says who paid for lunch."
      },
      {
        "key": "economics",
        "label": "Economics",
        "type": "text",
        "value": "Exhibit fees, sponsored sessions, and a regulator on the panel who also sits on the advisory board."
      },
      {
        "key": "signature",
        "label": "Signature",
        "type": "text",
        "value": "A practice that was a scandal in last year's programme is a best practice in this one, and two of the three speakers are the same."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Read the programme from three years ago. The room does not change its mind; it changes its slide deck, and the archive is the only record of what it used to say."
      }
    ],
    "voice": "A practice that was a scandal in last year's programme is a best practice in this one, and two of the three speakers are the same.",
    "senses": [
      "The room where a practice becomes respectable: a programme, a sponsor, a panel, and the phrase \"industry standard\" doing the work an argument would have had to do.",
      "It works because the room is full of people whose jobs depend on the practice being normal, and the one who objects is on a panel with three who do not. Nobody votes - the programme is the vote, and it was printed a year in advance."
    ],
    "notes": [],
    "example": "\"Last year the **industry conference** ran a session on avoiding the practice; this year it ran a keynote on scaling it, with two of the same three speakers.\"",
    "cite": {
      "label": "Wikipedia · Regulatory capture",
      "url": "https://en.wikipedia.org/wiki/Regulatory_capture"
    },
    "summary": "The room where a practice becomes respectable: a programme, a sponsor, a panel, and the phrase \"industry standard\" doing the work...",
    "og": "/og/habitat/industry-conference.png?v=451d551b",
    "definition": "The room where a practice becomes respectable: a programme, a sponsor, a panel, and the phrase \"industry standard\" doing the work an argument would have had to do.",
    "confusedWith": [
      {
        "term": "Rubber chicken circuit",
        "slug": "rubber-chicken-circuit",
        "tell": "The circuit is the same speech in a different hall; the conference is a different speech about the same practice.",
        "path": "/habitats/rubber-chicken-circuit/",
        "kind": "habitat"
      }
    ],
    "related": [
      {
        "term": "Spin room",
        "slug": "spin-room",
        "path": "/habitats/spin-room/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Precedentarian",
        "slug": "precedentarian",
        "path": "/species/precedentarian/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Soft launch",
        "slug": "soft-launch",
        "path": "/moves/soft-launch/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Argumentum ad populum",
        "slug": "argumentum-ad-populum",
        "path": "/fallacies/argumentum-ad-populum/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Appeal to novelty",
        "slug": "appeal-to-novelty",
        "path": "/fallacies/appeal-to-novelty/",
        "kind": "fallacy"
      },
      {
        "rel": "houses",
        "label": "Houses",
        "term": "Shifting baseline",
        "slug": "shifting-baseline",
        "path": "/fallacies/shifting-baseline/",
        "kind": "fallacy"
      },
      {
        "rel": "uses",
        "label": "Uses",
        "term": "Lobbyism",
        "slug": "lobbyism",
        "path": "/abilities/lobbyism/",
        "kind": "ability"
      }
    ],
    "backlinks": [
      {
        "rel": "counters",
        "label": "Countered by",
        "term": "The sponsor line",
        "slug": "the-sponsor-line",
        "path": "/remedies/the-sponsor-line/",
        "kind": "remedy"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Outrage fatigue",
    "slug": "outrage-fatigue",
    "kind": "buff",
    "kindLabel": "Buff",
    "source": "data/entries/buffs/outrage-fatigue.json",
    "path": "/buffs/outrage-fatigue/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": "/ˈaʊt.reɪdʒ fəˈtiːɡ/",
    "position": 7,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 1
    },
    "etymology": "English: from alarm fatigue, the ward's habit of turning down a monitor that cries wolf - the fourth alarm gets a slower answer than the first.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Makes each fresh revelation land softer than the last, so the same conduct can be disclosed three times and count once."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "text",
        "value": "The second story about the same thing gets a shorter article, and the third gets a line in the round-up."
      },
      {
        "key": "expires",
        "label": "Expires",
        "type": "text",
        "value": "Never on its own: it ends when something new arrives to be outraged about, which is the day the old conduct becomes the background."
      }
    ],
    "voice": "The second story about the same thing gets a shorter article, and the third gets a line in the round-up.",
    "senses": [
      "A condition in which the audience has spent its capacity to be shocked: the disclosure that would have ended a career in March is a paragraph in September, and the conduct has not changed.",
      "It works because attention is finite and disclosures are not. Nobody decides to stop caring; the caring is allocated to the newest thing, and the pattern that produced the story keeps producing it until the stories stop being news."
    ],
    "notes": [],
    "example": "\"By the third disclosure the **outrage fatigue** showed in the coverage: a front page, then a column, then a line in the round-up.\"",
    "cite": {
      "label": "Wikipedia · Alarm fatigue",
      "url": "https://en.wikipedia.org/wiki/Alarm_fatigue"
    },
    "summary": "A condition in which the audience has spent its capacity to be shocked: the disclosure that would have ended a career in March is a paragraph...",
    "og": "/og/buff/outrage-fatigue.png?v=37b616e6",
    "definition": "A condition in which the audience has spent its capacity to be shocked: the disclosure that would have ended a career in March is a paragraph in September, and the conduct has not changed.",
    "confusedWith": [
      {
        "term": "Crisisglow",
        "slug": "crisisglow",
        "tell": "The crisisglow is authority for as long as the emergency lasts; the outrage fatigue is the audience's attention running out. One is a uniform, the other a battery.",
        "path": "/buffs/crisisglow/",
        "kind": "buff"
      }
    ],
    "related": [
      {
        "term": "Honeymoan",
        "slug": "honeymoan",
        "path": "/buffs/honeymoan/",
        "kind": "buff"
      }
    ],
    "edges": [
      {
        "rel": "commits",
        "label": "Commits",
        "term": "Normalcy bias",
        "slug": "normalcy-bias",
        "path": "/fallacies/normalcy-bias/",
        "kind": "fallacy"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "Hasty generalization",
    "slug": "hasty-generalization",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/hasty-generalization.json",
    "path": "/fallacies/hasty-generalization/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 101,
    "sort": {
      "impact": 5,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Latin: secundum quid, \"according to a particular\" - a rule drawn from too narrow a sample.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Faulty generalization"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A striking case is available and a general claim is wanted."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The conclusion is far wider than the number of examples behind it."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask how many cases, chosen how, over what period. The answer is usually one, chosen by being memorable."
      }
    ],
    "voice": "The conclusion is far wider than the number of examples behind it.",
    "senses": [
      "Drawing a broad conclusion from a sample too small, or too selected, to support it.",
      "It works because a single vivid case feels like a pattern. The mind generalises from what it can picture, and one picture is enough to feel like evidence."
    ],
    "notes": [],
    "example": "*\"I met two rude tourists from there, so that is what they are like.\"* Two people, one airport, an entire country.",
    "cite": {
      "label": "Wikipedia · Hasty generalization",
      "url": "https://en.wikipedia.org/wiki/Hasty_generalization"
    },
    "summary": "Informal · Faulty generalization fallacy: Drawing a broad conclusion from a sample too small, or too selected, to support it.",
    "og": "/og/fallacy/hasty-generalization.png?v=fea3dfb7",
    "definition": "Drawing a broad conclusion from a sample too small, or too selected, to support it.",
    "confusedWith": [
      {
        "term": "Anecdotal evidence",
        "slug": "anecdotal-evidence",
        "tell": "The generalization is the conclusion; the anecdote is the single story it was built on.",
        "path": "/fallacies/anecdotal-evidence/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Cherry picking",
        "slug": "cherry-picking",
        "path": "/fallacies/cherry-picking/",
        "kind": "fallacy"
      },
      {
        "term": "Nut-picking",
        "slug": "nut-picking",
        "path": "/fallacies/nut-picking/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Convention bounce",
        "slug": "convention-bounce",
        "path": "/buffs/convention-bounce/",
        "kind": "buff"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Gallopologist",
        "slug": "gallopologist",
        "path": "/species/gallopologist/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Vaguebooking",
        "slug": "vaguebooking",
        "path": "/moves/vaguebooking/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Xenophobricator",
        "slug": "xenophobricator",
        "path": "/species/xenophobricator/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Group chat",
        "slug": "group-chat",
        "path": "/habitats/group-chat/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Cherry picking",
    "slug": "cherry-picking",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/cherry-picking.json",
    "path": "/fallacies/cherry-picking/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 102,
    "sort": {
      "impact": 5,
      "abuse": 4,
      "blowback": 4
    },
    "etymology": "From the orchard: you pick the fruit that looks best and leave the rest on the tree for someone else to find.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Faulty generalization"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "There is a large body of evidence and a conclusion to support."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "Each cited fact checks out; the pattern only holds because of what is missing."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the denominator: the same measure over the same period, including the years that argue the other way."
      }
    ],
    "voice": "Each cited fact checks out; the pattern only holds because of what is missing.",
    "senses": [
      "Selecting the evidence that supports a conclusion while ignoring the evidence that does not.",
      "It works because every selection is individually true. Nothing in the sentence is a lie, so the audit has to ask what was left out - and the audience rarely sees the tree."
    ],
    "notes": [],
    "example": "*\"Crime fell in the years we cut the programme.\"* It also fell in the four years before, in the neighbouring county, and by more.",
    "cite": {
      "label": "Wikipedia · Cherry picking",
      "url": "https://en.wikipedia.org/wiki/Cherry_picking"
    },
    "summary": "Informal · Faulty generalization fallacy: Selecting the evidence that supports a conclusion while ignoring the evidence that does not.",
    "og": "/og/fallacy/cherry-picking.png?v=018b7a6b",
    "definition": "Selecting the evidence that supports a conclusion while ignoring the evidence that does not.",
    "confusedWith": [
      {
        "term": "Texas sharpshooter fallacy",
        "slug": "texas-sharpshooter-fallacy",
        "tell": "Cherry picking removes the inconvenient data; the sharpshooter keeps all of it and moves the target instead.",
        "path": "/fallacies/texas-sharpshooter-fallacy/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Survivorship bias",
        "slug": "survivorship-bias",
        "path": "/fallacies/survivorship-bias/",
        "kind": "fallacy"
      },
      {
        "term": "Nut-picking",
        "slug": "nut-picking",
        "path": "/fallacies/nut-picking/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Gerrythm",
        "slug": "gerrythm",
        "path": "/abilities/gerrythm/",
        "kind": "ability"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Biasographer",
        "slug": "biasographer",
        "path": "/species/biasographer/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Mythstorian",
        "slug": "mythstorian",
        "path": "/species/mythstorian/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Judge shopping",
        "slug": "judge-shopping",
        "path": "/abilities/judge-shopping/",
        "kind": "ability"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Algodemic",
        "slug": "algodemic",
        "path": "/species/algodemic/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Briefing room",
        "slug": "briefing-room",
        "path": "/habitats/briefing-room/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "False equivalence",
    "slug": "false-equivalence",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/false-equivalence.json",
    "path": "/fallacies/false-equivalence/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 103,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Latin: false equivalence, or the apples-and-oranges move. The failure is in the comparison, not in either thing compared.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Presumption"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "Two acts are being compared and the comparison flatters the speaker's side."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The two things share a category and nothing else: scale, intent, effect, and remedy are all different."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Compare like quantities: how many, how bad, how permanent, who can fix it. Equivalence collapses under one honest axis."
      }
    ],
    "voice": "The two things share a category and nothing else: scale, intent, effect, and remedy are all different.",
    "senses": [
      "Treating two things as equally bad, or equally serious, because they share a name or a shape.",
      "It works because a shared label feels like a shared scale. Once both acts are called \"unfair\", the sentence can weigh them evenly without ever measuring them."
    ],
    "notes": [],
    "example": "*\"Both sides traffic in misinformation.\"* One retracted a chart; the other broadcast a fabricated one to nine million people for a week.",
    "cite": {
      "label": "Wikipedia · False equivalence",
      "url": "https://en.wikipedia.org/wiki/False_equivalence"
    },
    "summary": "Informal · Presumption fallacy: Treating two things as equally bad, or equally serious, because they share a name or a shape.",
    "og": "/og/fallacy/false-equivalence.png?v=ab2675fa",
    "definition": "Treating two things as equally bad, or equally serious, because they share a name or a shape.",
    "confusedWith": [
      {
        "term": "False dilemma",
        "slug": "false-dilemma",
        "tell": "The dilemma collapses the field to two options; equivalence collapses the distance between them.",
        "path": "/fallacies/false-dilemma/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Argument to moderation",
        "slug": "argument-to-moderation",
        "path": "/fallacies/argument-to-moderation/",
        "kind": "fallacy"
      },
      {
        "term": "False balance",
        "slug": "false-balance",
        "path": "/fallacies/false-balance/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Capitulectual",
        "slug": "capitulectual",
        "path": "/species/capitulectual/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Plutomartyr",
        "slug": "plutomartyr",
        "path": "/species/plutomartyr/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Passoffist",
        "slug": "passoffist",
        "path": "/species/passoffist/",
        "kind": "species"
      }
    ],
    "committedFrom": [
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      },
      {
        "id": "normalization",
        "roman": "V",
        "title": "Normalization, Numbness & the Noise Floor"
      }
    ]
  },
  {
    "term": "Anecdotal evidence",
    "slug": "anecdotal-evidence",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/anecdotal-evidence.json",
    "path": "/fallacies/anecdotal-evidence/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 104,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "From the Greek anekdota, \"unpublished things\" - the story that never made it into the record.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Faulty generalization"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A statistic has just been presented that the speaker dislikes."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The reply begins \"well, in my experience\" and ends the discussion."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask whether the story is typical. One case is a reason to check the data, not a substitute for it."
      }
    ],
    "voice": "The reply begins \"well, in my experience\" and ends the discussion.",
    "senses": [
      "Using a single personal story as though it outweighed systematic evidence about the same question.",
      "It works because stories are persuasive and statistics are not. One concrete case is easier to hold in mind than a distribution, so it feels heavier even when it is one data point."
    ],
    "notes": [],
    "example": "*\"My uncle smoked for sixty years.\"* The actuarial table is not about his uncle; it is about the twenty thousand uncles behind it.",
    "cite": {
      "label": "Wikipedia · Anecdotal evidence",
      "url": "https://en.wikipedia.org/wiki/Anecdotal_evidence"
    },
    "summary": "Informal · Faulty generalization fallacy: Using a single personal story as though it outweighed systematic evidence about the same question.",
    "og": "/og/fallacy/anecdotal-evidence.png?v=7463ccb1",
    "definition": "Using a single personal story as though it outweighed systematic evidence about the same question.",
    "confusedWith": [
      {
        "term": "Hasty generalization",
        "slug": "hasty-generalization",
        "tell": "The anecdote is the evidence; the generalization is the rule drawn from it.",
        "path": "/fallacies/hasty-generalization/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Survivorship bias",
        "slug": "survivorship-bias",
        "path": "/fallacies/survivorship-bias/",
        "kind": "fallacy"
      },
      {
        "term": "Base rate fallacy",
        "slug": "base-rate-fallacy",
        "path": "/fallacies/base-rate-fallacy/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Gallopologist",
        "slug": "gallopologist",
        "path": "/species/gallopologist/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Martyrholic",
        "slug": "martyrholic",
        "path": "/species/martyrholic/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Group chat",
        "slug": "group-chat",
        "path": "/habitats/group-chat/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Equivocation",
    "slug": "equivocation",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/equivocation.json",
    "path": "/fallacies/equivocation/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 105,
    "sort": {
      "impact": 3,
      "abuse": 3,
      "blowback": 4
    },
    "etymology": "Latin: aequus vox, \"equal voice\" - one word doing two jobs in the same argument.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Ambiguity"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A word with more than one sense is load-bearing in the argument."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The term means one thing in the premise and another in the conclusion."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Define the term at first use and substitute the definition everywhere. If the argument breaks, the word was doing the work."
      }
    ],
    "voice": "The term means one thing in the premise and another in the conclusion.",
    "senses": [
      "Using one word in two different senses inside a single argument, so the conclusion appears to follow.",
      "It works because the word really is the same word. The shift happens in the meaning, which is invisible on the page and audible only if you ask what the word meant each time."
    ],
    "notes": [],
    "example": "*\"Speech is free, so my platform must host it.\"* Free as in protected from the state, free as in provided by a company - one word, two sentences, no bridge.",
    "cite": {
      "label": "Wikipedia · Equivocation",
      "url": "https://en.wikipedia.org/wiki/Equivocation"
    },
    "summary": "Informal · Ambiguity fallacy: Using one word in two different senses inside a single argument, so the conclusion appears to follow.",
    "og": "/og/fallacy/equivocation.png?v=d985d74b",
    "definition": "Using one word in two different senses inside a single argument, so the conclusion appears to follow.",
    "confusedWith": [
      {
        "term": "Motte-and-bailey fallacy",
        "slug": "motte-and-bailey-fallacy",
        "tell": "The motte switches between two claims; equivocation switches between two senses of a word inside one claim.",
        "path": "/fallacies/motte-and-bailey-fallacy/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Loaded question",
        "slug": "loaded-question",
        "path": "/fallacies/loaded-question/",
        "kind": "fallacy"
      },
      {
        "term": "Special pleading",
        "slug": "special-pleading",
        "path": "/fallacies/special-pleading/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Critizen",
        "slug": "critizen",
        "path": "/species/critizen/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Equivangelist",
        "slug": "equivangelist",
        "path": "/species/equivangelist/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Trial balloon",
        "slug": "trial-balloon",
        "path": "/moves/trial-balloon/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Motte hop",
        "slug": "motte-hop",
        "path": "/moves/motte-hop/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Signaway",
        "slug": "signaway",
        "path": "/abilities/signaway/",
        "kind": "ability"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Spin room",
        "slug": "spin-room",
        "path": "/habitats/spin-room/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      }
    ]
  },
  {
    "term": "Tu quoque",
    "slug": "tu-quoque",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/tu-quoque.json",
    "path": "/fallacies/tu-quoque/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 106,
    "sort": {
      "impact": 3,
      "abuse": 5,
      "blowback": 2
    },
    "etymology": "Latin: \"you too\" - the second-person form of the two-wrongs move, and the most common sentence on the internet.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A criticism has been made that one cannot answer on the merits."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The reply is a counter-accusation, and the original charge is never mentioned again."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Concede the point about consistency and keep the charge on the table - both can be true, and only one was asked about."
      }
    ],
    "voice": "The reply is a counter-accusation, and the original charge is never mentioned again.",
    "senses": [
      "Answering a charge by charging the accuser with the same thing, as though a second offence cancelled the first.",
      "It works because hypocrisy is genuinely relevant to credibility, so the deflection has a real foothold. The foothold is about the speaker; the question was about the act."
    ],
    "notes": [],
    "example": "*\"You are funded by a billionaire.\"* \"So are you.\" Both disclosures are true; only one of them was on the table.",
    "cite": {
      "label": "Wikipedia · Tu quoque",
      "url": "https://en.wikipedia.org/wiki/Tu_quoque"
    },
    "summary": "Informal · Red herring fallacy: Answering a charge by charging the accuser with the same thing, as though a second offence cancelled the first.",
    "og": "/og/fallacy/tu-quoque.png?v=3ff41ec7",
    "definition": "Answering a charge by charging the accuser with the same thing, as though a second offence cancelled the first.",
    "confusedWith": [
      {
        "term": "Two wrongs make a right",
        "slug": "two-wrongs-make-a-right",
        "tell": "Tu quoque attacks the accuser's consistency; two wrongs uses the comparison as a defence of the act itself.",
        "path": "/fallacies/two-wrongs-make-a-right/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Whataboutism",
        "slug": "whataboutism",
        "path": "/fallacies/whataboutism/",
        "kind": "fallacy"
      },
      {
        "term": "Poisoning the well",
        "slug": "poisoning-the-well",
        "path": "/fallacies/poisoning-the-well/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Sophistroll",
        "slug": "sophistroll",
        "path": "/species/sophistroll/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Hypocontortionist",
        "slug": "hypocontortionist",
        "path": "/species/hypocontortionist/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Nonpology",
        "slug": "nonpology",
        "path": "/moves/nonpology/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Indictbump",
        "slug": "indictbump",
        "path": "/buffs/indictbump/",
        "kind": "buff"
      }
    ],
    "committedFrom": [
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Whataboutism",
    "slug": "whataboutism",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/whataboutism.json",
    "path": "/fallacies/whataboutism/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 107,
    "sort": {
      "impact": 4,
      "abuse": 5,
      "blowback": 2
    },
    "etymology": "Named for the Soviet reply to every complaint: \"and what about…?\"",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A specific question has been asked that the speaker would rather not answer."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The reply begins with \"what about\" and never returns to the question."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Say that the other case can be discussed after this one, and repeat the question. The order of questions is a fair thing to insist on."
      }
    ],
    "voice": "The reply begins with \"what about\" and never returns to the question.",
    "senses": [
      "Deflecting a question by raising a different grievance, so the original subject never gets answered.",
      "It works because there is always another grievance. The move does not have to be false - it only has to be more interesting than the question being asked."
    ],
    "notes": [],
    "example": "*\"What about the crime in your city?\"* The question was about a contract. Both can be answered; only one was asked.",
    "cite": {
      "label": "Wikipedia · Whataboutism",
      "url": "https://en.wikipedia.org/wiki/Whataboutism"
    },
    "summary": "Informal · Red herring fallacy: Deflecting a question by raising a different grievance, so the original subject never gets answered.",
    "og": "/og/fallacy/whataboutism.png?v=7fd0f456",
    "definition": "Deflecting a question by raising a different grievance, so the original subject never gets answered.",
    "confusedWith": [
      {
        "term": "Tu quoque",
        "slug": "tu-quoque",
        "tell": "Tu quoque answers a charge with a charge against the accuser; whataboutism raises any third subject at all.",
        "path": "/fallacies/tu-quoque/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Ad hominem",
        "slug": "ad-hominem",
        "path": "/fallacies/ad-hominem/",
        "kind": "fallacy"
      },
      {
        "term": "Two wrongs make a right",
        "slug": "two-wrongs-make-a-right",
        "path": "/fallacies/two-wrongs-make-a-right/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Sophistroll",
        "slug": "sophistroll",
        "path": "/species/sophistroll/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Crookmaxxing",
        "slug": "crookmaxxing",
        "path": "/moves/crookmaxxing/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Group chat",
        "slug": "group-chat",
        "path": "/habitats/group-chat/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      }
    ]
  },
  {
    "term": "Appeal to ridicule",
    "slug": "appeal-to-ridicule",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/appeal-to-ridicule.json",
    "path": "/fallacies/appeal-to-ridicule/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 108,
    "sort": {
      "impact": 3,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Also argumentum ad ridiculum: the claim is answered with a joke about it, and the joke counts as the answer.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A claim is awkward to answer and easy to caricature."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The reply gets a laugh, and the claim is not restated anywhere in it."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Restate the claim in its strongest form and ask what is wrong with it. If it really is absurd, the absurdity will survive being stated fairly."
      }
    ],
    "voice": "The reply gets a laugh, and the claim is not restated anywhere in it.",
    "senses": [
      "Dismissing a position by making it sound absurd rather than by showing that it is wrong.",
      "It works because ridicule is cheap and memorable. A laugh is a conclusion the audience reaches themselves, which makes it feel like their own judgement rather than the speaker's."
    ],
    "notes": [],
    "example": "*\"So we should just let everyone do whatever they want, then?\"* Nobody proposed that; the sentence made the proposal funny and then defeated the joke.",
    "cite": {
      "label": "Wikipedia · Appeal to ridicule",
      "url": "https://en.wikipedia.org/wiki/Appeal_to_ridicule"
    },
    "summary": "Informal · Red herring fallacy: Dismissing a position by making it sound absurd rather than by showing that it is wrong.",
    "og": "/og/fallacy/appeal-to-ridicule.png?v=361adcae",
    "definition": "Dismissing a position by making it sound absurd rather than by showing that it is wrong.",
    "confusedWith": [
      {
        "term": "Appeal to the stone",
        "slug": "appeal-to-the-stone",
        "tell": "Ridicule gets a laugh; the stone gets a shrug. Both substitute a reaction for a reason.",
        "path": "/fallacies/appeal-to-the-stone/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Straw man",
        "slug": "straw-man",
        "path": "/fallacies/straw-man/",
        "kind": "fallacy"
      },
      {
        "term": "Tone policing",
        "slug": "tone-policing",
        "path": "/fallacies/tone-policing/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Patriotainer",
        "slug": "patriotainer",
        "path": "/species/patriotainer/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Illogician",
        "slug": "illogician",
        "path": "/species/illogician/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Provocrop",
        "slug": "provocrop",
        "path": "/species/provocrop/",
        "kind": "species"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "normalization",
        "roman": "V",
        "title": "Normalization, Numbness & the Noise Floor"
      }
    ]
  },
  {
    "term": "Argumentum ad populum",
    "slug": "argumentum-ad-populum",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/argumentum-ad-populum.json",
    "path": "/fallacies/argumentum-ad-populum/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 109,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "Latin: \"to the people\" - the crowd is treated as the evidence, and the bandwagon as the proof.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A claim is popular or unpopular and that is the strongest thing that can be said for it."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The support is a headcount: everyone knows, everybody is saying, no one believes that anymore."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what the crowd is responding to. Majorities have been wrong about medicine, geography, and who should vote."
      }
    ],
    "voice": "The support is a headcount: everyone knows, everybody is saying, no one believes that anymore.",
    "senses": [
      "Treating a belief as true because many people hold it, or as false because few do.",
      "It works because consensus is usually a decent heuristic and occasionally the only evidence available. The fallacy is treating a majority as a measurement."
    ],
    "notes": [],
    "example": "*\"Everyone knows the water is fine.\"* Everyone knew a lot of things that turned out to be false; the water has a test result.",
    "cite": {
      "label": "Wikipedia · Argumentum ad populum",
      "url": "https://en.wikipedia.org/wiki/Argumentum_ad_populum"
    },
    "summary": "Informal · Red herring fallacy: Treating a belief as true because many people hold it, or as false because few do.",
    "og": "/og/fallacy/argumentum-ad-populum.png?v=9bcc0aec",
    "definition": "Treating a belief as true because many people hold it, or as false because few do.",
    "confusedWith": [
      {
        "term": "Appeal to authority",
        "slug": "appeal-to-authority",
        "tell": "Authority borrows one credential; ad populum borrows a crowd, which is cheaper and worse.",
        "path": "/fallacies/appeal-to-authority/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Appeal to tradition",
        "slug": "appeal-to-tradition",
        "path": "/fallacies/appeal-to-tradition/",
        "kind": "fallacy"
      },
      {
        "term": "Appeal to nature",
        "slug": "appeal-to-nature",
        "path": "/fallacies/appeal-to-nature/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Playtriot",
        "slug": "playtriot",
        "path": "/species/playtriot/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Coattails",
        "slug": "coattails",
        "path": "/buffs/coattails/",
        "kind": "buff"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Bleatkeeper",
        "slug": "bleatkeeper",
        "path": "/species/bleatkeeper/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Astroturfing",
        "slug": "astroturfing",
        "path": "/moves/astroturfing/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "School board meeting",
        "slug": "school-board-meeting",
        "path": "/habitats/school-board-meeting/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Spin room",
        "slug": "spin-room",
        "path": "/habitats/spin-room/",
        "kind": "habitat"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Rally",
        "slug": "rally",
        "path": "/habitats/rally/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Passoffist",
        "slug": "passoffist",
        "path": "/species/passoffist/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Provocrop",
        "slug": "provocrop",
        "path": "/species/provocrop/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Industry conference",
        "slug": "industry-conference",
        "path": "/habitats/industry-conference/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      },
      {
        "id": "normalization",
        "roman": "V",
        "title": "Normalization, Numbness & the Noise Floor"
      }
    ]
  },
  {
    "term": "Thought-terminating cliché",
    "slug": "thought-terminating-cliche",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/thought-terminating-cliche.json",
    "path": "/fallacies/thought-terminating-cliche/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 110,
    "sort": {
      "impact": 4,
      "abuse": 5,
      "blowback": 2
    },
    "etymology": "Named by Robert Jay Lifton in his study of thought reform: a phrase that ends the thinking rather than the question.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Faulty generalization"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A question has been raised that would take real work to answer."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The reply is a proverb: everything happens for a reason, it is what it is, both sides have a point."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what the phrase actually asserts. Most of these sentences, unpacked, turn out to be either obvious or false."
      }
    ],
    "voice": "The reply is a proverb: everything happens for a reason, it is what it is, both sides have a point.",
    "senses": [
      "Closing a line of thought with a stock phrase that sounds like a conclusion and forecloses the next question.",
      "It works because the phrase is familiar and warm. Familiarity reads as wisdom, and the sentence arrives pre-approved, so using it feels like agreeing with everyone rather than ending an argument."
    ],
    "notes": [],
    "example": "*\"It is what it is.\"* Said about a policy that could be changed, by the people who could change it.",
    "cite": {
      "label": "Wikipedia · Thought-terminating cliché",
      "url": "https://en.wikipedia.org/wiki/Thought-terminating_clich%C3%A9"
    },
    "summary": "Informal · Faulty generalization fallacy: Closing a line of thought with a stock phrase that sounds like a conclusion and forecloses the next question.",
    "og": "/og/fallacy/thought-terminating-cliche.png?v=16eca72f",
    "definition": "Closing a line of thought with a stock phrase that sounds like a conclusion and forecloses the next question.",
    "confusedWith": [
      {
        "term": "Proof by assertion",
        "slug": "proof-by-assertion",
        "tell": "The cliché stops the conversation with familiarity; the assertion stops it with confidence.",
        "path": "/fallacies/proof-by-assertion/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Appeal to tradition",
        "slug": "appeal-to-tradition",
        "path": "/fallacies/appeal-to-tradition/",
        "kind": "fallacy"
      },
      {
        "term": "Gish gallop",
        "slug": "gish-gallop",
        "path": "/fallacies/gish-gallop/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Ismatic",
        "slug": "ismatic",
        "path": "/species/ismatic/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Patriotainment",
        "slug": "patriotainment",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Plead the Fifth",
        "slug": "plead-the-fifth",
        "path": "/moves/plead-the-fifth/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Slopagandist",
        "slug": "slopagandist",
        "path": "/species/slopagandist/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Group chat",
        "slug": "group-chat",
        "path": "/habitats/group-chat/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Passoffist",
        "slug": "passoffist",
        "path": "/species/passoffist/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Provocrop",
        "slug": "provocrop",
        "path": "/species/provocrop/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Precedentarian",
        "slug": "precedentarian",
        "path": "/species/precedentarian/",
        "kind": "species"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      },
      {
        "id": "normalization",
        "roman": "V",
        "title": "Normalization, Numbness & the Noise Floor"
      }
    ]
  },
  {
    "term": "False attribution",
    "slug": "false-attribution",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/false-attribution.json",
    "path": "/fallacies/false-attribution/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 111,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 5
    },
    "etymology": "Also quoting out of context: the words are real, the sentence they were in is gone.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Red herring"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A quote would settle the argument and the full text would not."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The quotation marks are doing the work, and the surrounding sentence has been removed."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Open the source and read the paragraph. Attribution is checkable, which makes this the most falsifiable fallacy in the guide."
      }
    ],
    "voice": "The quotation marks are doing the work, and the surrounding sentence has been removed.",
    "senses": [
      "Ascribing to someone a claim they did not make - by misquoting, by quoting a fragment, or by naming a source that never said it.",
      "It works because the citation is true as far as it goes. Verifying a quote means opening the transcript, and most readers will only verify the part that already agrees with them."
    ],
    "notes": [],
    "example": "*\"They said the plan was dead on arrival.\"* The transcript says it was dead on arrival in the Senate, which then passed it.",
    "cite": {
      "label": "Wikipedia · False attribution",
      "url": "https://en.wikipedia.org/wiki/False_attribution"
    },
    "summary": "Informal · Red herring fallacy: Ascribing to someone a claim they did not make - by misquoting, by quoting a fragment, or by naming a source that never...",
    "og": "/og/fallacy/false-attribution.png?v=3924dc63",
    "definition": "Ascribing to someone a claim they did not make - by misquoting, by quoting a fragment, or by naming a source that never said it.",
    "confusedWith": [
      {
        "term": "Straw man",
        "slug": "straw-man",
        "tell": "False attribution puts new words in someone's mouth; the straw man puts a weaker argument there.",
        "path": "/fallacies/straw-man/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Cherry picking",
        "slug": "cherry-picking",
        "path": "/fallacies/cherry-picking/",
        "kind": "fallacy"
      },
      {
        "term": "Association fallacy",
        "slug": "association-fallacy",
        "path": "/fallacies/association-fallacy/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Biasographer",
        "slug": "biasographer",
        "path": "/species/biasographer/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Mythstorian",
        "slug": "mythstorian",
        "path": "/species/mythstorian/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Group chat",
        "slug": "group-chat",
        "path": "/habitats/group-chat/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      }
    ]
  },
  {
    "term": "Shifting the burden of proof",
    "slug": "shifting-the-burden-of-proof",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/shifting-the-burden-of-proof.json",
    "path": "/fallacies/shifting-the-burden-of-proof/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 112,
    "sort": {
      "impact": 4,
      "abuse": 4,
      "blowback": 3
    },
    "etymology": "Latin: onus probandi. The burden sits with whoever makes the claim - and the shift is the act of handing it over.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Presumption"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A claim has been made with no evidence offered."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The reply is \"prove me wrong\" or \"do your own research\", and the original claim is never defended."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "State who holds the burden and what would count as evidence. A claim does not become true by surviving an audit it never had to pass."
      }
    ],
    "voice": "The reply is \"prove me wrong\" or \"do your own research\", and the original claim is never defended.",
    "senses": [
      "Demanding that others disprove a claim instead of supporting it, so that the absence of disproof is treated as support.",
      "It works because a demand sounds like an invitation to debate. The audience rarely notices that the person making the claim has not made a case for it."
    ],
    "notes": [],
    "example": "*\"Show me the study that says it is harmful.\"* The claim was that it is safe; the absent study is not a finding.",
    "cite": {
      "label": "Wikipedia · Burden of proof (philosophy)",
      "url": "https://en.wikipedia.org/wiki/Burden_of_proof_(philosophy)"
    },
    "summary": "Informal · Presumption fallacy: Demanding that others disprove a claim instead of supporting it, so that the absence of disproof is treated as support.",
    "og": "/og/fallacy/shifting-the-burden-of-proof.png?v=8b941659",
    "definition": "Demanding that others disprove a claim instead of supporting it, so that the absence of disproof is treated as support.",
    "confusedWith": [
      {
        "term": "Argument from ignorance",
        "slug": "argument-from-ignorance",
        "tell": "Ignorance treats a gap as proof; the shift assigns the work of closing the gap to the sceptic.",
        "path": "/fallacies/argument-from-ignorance/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Sealioning",
        "slug": "sealioning",
        "path": "/fallacies/sealioning/",
        "kind": "fallacy"
      },
      {
        "term": "Kafka trap",
        "slug": "kafka-trap",
        "path": "/fallacies/kafka-trap/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Trust-Me-Brofessor",
        "slug": "trust-me-brofessor",
        "path": "/species/trust-me-brofessor/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Ricochetoric",
        "slug": "ricochetoric",
        "path": "/species/ricochetoric/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Receiptbomb",
        "slug": "receiptbomb",
        "path": "/moves/receiptbomb/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Flood the zone",
        "slug": "flood-the-zone",
        "path": "/moves/flood-the-zone/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Bootcurious",
        "slug": "bootcurious",
        "path": "/buffs/bootcurious/",
        "kind": "buff"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Subpoenado",
        "slug": "subpoenado",
        "path": "/abilities/subpoenado/",
        "kind": "ability"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Unawares",
        "slug": "unawares",
        "path": "/moves/unawares/",
        "kind": "move"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Briefing room",
        "slug": "briefing-room",
        "path": "/habitats/briefing-room/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      }
    ]
  },
  {
    "term": "Gish gallop",
    "slug": "gish-gallop",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/gish-gallop.json",
    "path": "/fallacies/gish-gallop/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 113,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 3
    },
    "etymology": "Named after Duane Gish, who debated by assertion density: more claims per minute than anyone could answer.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Relevance"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A format with fixed time and a live audience."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The reply is dozens of claims and no thread; the answer addresses four and looks evasive about the rest."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Answer one claim at length and say the rest are unanswered rather than answered. Quantity was the tactic; refusing it is the counter."
      }
    ],
    "voice": "The reply is dozens of claims and no thread; the answer addresses four and looks evasive about the rest.",
    "senses": [
      "Overwhelming an opponent with a flood of dubious claims so that answering all of them is impossible in the time available.",
      "It works on arithmetic, not argument. Each claim takes ten seconds to make and ten minutes to check, and the format does not care that they are not equally cheap."
    ],
    "notes": [],
    "example": "*\"Fourteen points: the vote, the machines, the ballots, the envelopes, the couriers…\"* Fourteen claims, ninety seconds, one of them true.",
    "cite": {
      "label": "Wikipedia · Gish gallop",
      "url": "https://en.wikipedia.org/wiki/Gish_gallop"
    },
    "summary": "Informal · Relevance fallacy: Overwhelming an opponent with a flood of dubious claims so that answering all of them is impossible in the time available.",
    "og": "/og/fallacy/gish-gallop.png?v=97254d65",
    "definition": "Overwhelming an opponent with a flood of dubious claims so that answering all of them is impossible in the time available.",
    "confusedWith": [
      {
        "term": "Ad nauseam",
        "slug": "ad-nauseam",
        "tell": "Ad nauseam repeats one claim; the gallop produces a new one every sentence.",
        "path": "/fallacies/ad-nauseam/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Proof by assertion",
        "slug": "proof-by-assertion",
        "path": "/fallacies/proof-by-assertion/",
        "kind": "fallacy"
      },
      {
        "term": "Shifting the burden of proof",
        "slug": "shifting-the-burden-of-proof",
        "path": "/fallacies/shifting-the-burden-of-proof/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Patriotainment",
        "slug": "patriotainment",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Filibluster",
        "slug": "filibluster",
        "path": "/abilities/filibluster/",
        "kind": "ability"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Ricochetoric",
        "slug": "ricochetoric",
        "path": "/species/ricochetoric/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Receiptbomb",
        "slug": "receiptbomb",
        "path": "/moves/receiptbomb/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Flood the zone",
        "slug": "flood-the-zone",
        "path": "/moves/flood-the-zone/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Slopagandist",
        "slug": "slopagandist",
        "path": "/species/slopagandist/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "Appeal to the stone",
    "slug": "appeal-to-the-stone",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/appeal-to-the-stone.json",
    "path": "/fallacies/appeal-to-the-stone/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 114,
    "sort": {
      "impact": 2,
      "abuse": 4,
      "blowback": 2
    },
    "etymology": "Latin: argumentum ad lapidem - Dr Johnson refuted Berkeley by kicking a stone and saying \"I refute it thus\".",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Relevance"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A claim sounds wrong on its face and the speaker cannot say why."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The reply is a verdict - ridiculous, obviously false, come on - with no reason attached to it."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask for the reason. If the claim really is absurd, the reason is easy to give, and giving it is the whole difference."
      }
    ],
    "voice": "The reply is a verdict - ridiculous, obviously false, come on - with no reason attached to it.",
    "senses": [
      "Dismissing a claim as absurd without saying what is wrong with it, treating obviousness as an argument.",
      "It works because most absurd-sounding claims are absurd, so the reflex is usually right. The problem is that it cannot tell the two cases apart, and it never has to show its work."
    ],
    "notes": [],
    "example": "*\"That is the dumbest thing I have heard all week.\"* Possible. The sentence has not said which part is wrong.",
    "cite": {
      "label": "Wikipedia · Appeal to the stone",
      "url": "https://en.wikipedia.org/wiki/Appeal_to_the_stone"
    },
    "summary": "Informal · Relevance fallacy: Dismissing a claim as absurd without saying what is wrong with it, treating obviousness as an argument.",
    "og": "/og/fallacy/appeal-to-the-stone.png?v=213b6975",
    "definition": "Dismissing a claim as absurd without saying what is wrong with it, treating obviousness as an argument.",
    "confusedWith": [
      {
        "term": "Appeal to ridicule",
        "slug": "appeal-to-ridicule",
        "tell": "Ridicule makes the claim funny; the stone simply declares it absurd. The stone is lazier and more common.",
        "path": "/fallacies/appeal-to-ridicule/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Proof by assertion",
        "slug": "proof-by-assertion",
        "path": "/fallacies/proof-by-assertion/",
        "kind": "fallacy"
      },
      {
        "term": "Thought-terminating cliché",
        "slug": "thought-terminating-cliche",
        "path": "/fallacies/thought-terminating-cliche/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "LARPtarian",
        "slug": "larptarian",
        "path": "/species/larptarian/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Illogician",
        "slug": "illogician",
        "path": "/species/illogician/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      }
    ]
  },
  {
    "term": "Shifting baseline",
    "slug": "shifting-baseline",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/shifting-baseline.json",
    "path": "/fallacies/shifting-baseline/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 115,
    "sort": {
      "impact": 5,
      "abuse": 5,
      "blowback": 1
    },
    "etymology": "Named in fisheries science: each generation measures the catch against what it remembers, not against what the water held before anyone was counting.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Statistical"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A comparison is being made, and the reference point has quietly moved to whatever the speaker grew up with."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The standard of normal is the speaker's own first memory, offered as though it were the original condition."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what the number was before anyone now living was measuring it. A baseline is a record, not a memory."
      }
    ],
    "voice": "The standard of normal is the speaker's own first memory, offered as though it were the original condition.",
    "senses": [
      "Judging the present against the last generation's memory instead of the record: the lake still has fish, the river still runs clear enough, the airport still works, so nothing has changed.",
      "It works because every generation is honest and every generation starts late. Nobody alive has seen the earlier state, so the degraded one is the only one anyone can compare against - and the comparison comes out clean every time."
    ],
    "notes": [],
    "example": "*\"The lake still has fish in it\"* - it has a third of the fish it had when the speaker's father fished it, and the father's father said the same thing about the same lake.",
    "cite": {
      "label": "Wikipedia · Shifting baseline",
      "url": "https://en.wikipedia.org/wiki/Shifting_baseline"
    },
    "summary": "Informal · Statistical fallacy: Judging the present against the last generation's memory instead of the record: the lake still has fish, the river...",
    "og": "/og/fallacy/shifting-baseline.png?v=a50d9497",
    "definition": "Judging the present against the last generation's memory instead of the record: the lake still has fish, the river still runs clear enough, the airport still works, so nothing has changed.",
    "confusedWith": [
      {
        "term": "Creeping normality",
        "slug": "creeping-normality",
        "tell": "Creeping normality is the drift itself, one increment at a time; shifting baseline is why the drift goes unmeasured - each generation resets the ruler.",
        "path": "/fallacies/creeping-normality/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Normalcy bias",
        "slug": "normalcy-bias",
        "path": "/fallacies/normalcy-bias/",
        "kind": "fallacy"
      },
      {
        "term": "Sunk cost fallacy",
        "slug": "sunk-cost-fallacy",
        "path": "/fallacies/sunk-cost-fallacy/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Capitulectual",
        "slug": "capitulectual",
        "path": "/species/capitulectual/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "School board meeting",
        "slug": "school-board-meeting",
        "path": "/habitats/school-board-meeting/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Slopagandist",
        "slug": "slopagandist",
        "path": "/species/slopagandist/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Passoffist",
        "slug": "passoffist",
        "path": "/species/passoffist/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Soft launch",
        "slug": "soft-launch",
        "path": "/moves/soft-launch/",
        "kind": "move"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Grandfather clause",
        "slug": "grandfather-clause",
        "path": "/abilities/grandfather-clause/",
        "kind": "ability"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Industry conference",
        "slug": "industry-conference",
        "path": "/habitats/industry-conference/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      },
      {
        "id": "normalization",
        "roman": "V",
        "title": "Normalization, Numbness & the Noise Floor"
      }
    ]
  },
  {
    "term": "Creeping normality",
    "slug": "creeping-normality",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/creeping-normality.json",
    "path": "/fallacies/creeping-normality/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 116,
    "sort": {
      "impact": 5,
      "abuse": 4,
      "blowback": 1
    },
    "etymology": "Jared Diamond's term for change that arrives in increments too small to object to, each one accepted because the last one was.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Presumption"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "The next step is being justified by the size of the step rather than the direction of the walk."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "Every individual change is small, defensible and already done; only the sequence is indefensible."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what the total is, not what the increment is. A series can be refused where a step cannot."
      }
    ],
    "voice": "Every individual change is small, defensible and already done; only the sequence is indefensible.",
    "senses": [
      "Accepting each small change because it is small, so that a large one gets assembled out of pieces nobody had to defend: the fee, then the surcharge, then the surcharge with the waiting period.",
      "It works because objection has a fixed cost and every increment is smaller than that cost. The room is never wrong about any single step; it is only never asked about the direction."
    ],
    "notes": [],
    "example": "*\"Nobody voted to end public comment.\"* The period went from thirty days to ten, then to \"as practicable\", then to a form that closed on Fridays.",
    "cite": {
      "label": "Wikipedia · Creeping normality",
      "url": "https://en.wikipedia.org/wiki/Creeping_normality"
    },
    "summary": "Informal · Presumption fallacy: Accepting each small change because it is small, so that a large one gets assembled out of pieces nobody had to defend...",
    "og": "/og/fallacy/creeping-normality.png?v=2863f8d1",
    "definition": "Accepting each small change because it is small, so that a large one gets assembled out of pieces nobody had to defend: the fee, then the surcharge, then the surcharge with the waiting period.",
    "confusedWith": [
      {
        "term": "Slippery slope",
        "slug": "slippery-slope",
        "tell": "The slippery slope is a prediction made by someone arguing against the first step; creeping normality is the same walk recorded afterwards by someone who did not notice it.",
        "path": "/fallacies/slippery-slope/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Shifting baseline",
        "slug": "shifting-baseline",
        "path": "/fallacies/shifting-baseline/",
        "kind": "fallacy"
      },
      {
        "term": "Normalcy bias",
        "slug": "normalcy-bias",
        "path": "/fallacies/normalcy-bias/",
        "kind": "fallacy"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Sophistroll",
        "slug": "sophistroll",
        "path": "/species/sophistroll/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Hypocontortionist",
        "slug": "hypocontortionist",
        "path": "/species/hypocontortionist/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "The Feed",
        "slug": "the-feed",
        "path": "/habitats/the-feed/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Provocrop",
        "slug": "provocrop",
        "path": "/species/provocrop/",
        "kind": "species"
      }
    ],
    "committedFrom": [
      {
        "id": "bad-faith-debate",
        "roman": "II",
        "title": "Bad-Faith Debate & Epistemic Breakdown"
      },
      {
        "id": "hypocrisy-revisionism",
        "roman": "III",
        "title": "Hypocrisy, Revisionism & Authoritarian Submission"
      },
      {
        "id": "normalization",
        "roman": "V",
        "title": "Normalization, Numbness & the Noise Floor"
      }
    ]
  },
  {
    "term": "Normalcy bias",
    "slug": "normalcy-bias",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/normalcy-bias.json",
    "path": "/fallacies/normalcy-bias/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 117,
    "sort": {
      "impact": 5,
      "abuse": 5,
      "blowback": 2
    },
    "etymology": "Named for the normality it assumes: the disaster has not arrived, so the room reads the quiet as a guarantee.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Presumption"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "A warning arrives, and the first thing measured is whether anything like it has happened here before."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The plan is built for the emergency that already happened, and the new one is treated as a rumour."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what the warning would have to look like to be believed. If no evidence could move it, the calm is the belief and not the evidence."
      }
    ],
    "voice": "The plan is built for the emergency that already happened, and the new one is treated as a rumour.",
    "senses": [
      "Reading an absence of disaster as evidence against the disaster: the levee has held, the audit passed, the fever broke, so the thing being described cannot be coming.",
      "It works because the quiet is real and the record is short. A hazard that has not arrived looks exactly like a hazard that is not there, and the difference only shows up once - which is the once the belief was protecting against."
    ],
    "notes": [],
    "example": "*\"We have never had a fire in this building\"* - said on the fourth floor of a building with one stairwell, above the floor where the alarm panel had been disabled to stop the nuisance trips.",
    "cite": {
      "label": "Wikipedia · Normalcy bias",
      "url": "https://en.wikipedia.org/wiki/Normalcy_bias"
    },
    "summary": "Informal · Presumption fallacy: Reading an absence of disaster as evidence against the disaster: the levee has held, the audit passed, the fever broke...",
    "og": "/og/fallacy/normalcy-bias.png?v=1800ddfb",
    "definition": "Reading an absence of disaster as evidence against the disaster: the levee has held, the audit passed, the fever broke, so the thing being described cannot be coming.",
    "confusedWith": [
      {
        "term": "Argument from silence",
        "slug": "argument-from-silence",
        "tell": "The argument from silence reads a missing record as a settled question; normalcy bias reads a quiet record as a safe one.",
        "path": "/fallacies/argument-from-silence/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Shifting baseline",
        "slug": "shifting-baseline",
        "path": "/fallacies/shifting-baseline/",
        "kind": "fallacy"
      },
      {
        "term": "Dramagogue",
        "slug": "dramagogue",
        "path": "/species/dramagogue/",
        "kind": "species"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Algodemic",
        "slug": "algodemic",
        "path": "/species/algodemic/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "The Feed",
        "slug": "the-feed",
        "path": "/habitats/the-feed/",
        "kind": "habitat"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Passoffist",
        "slug": "passoffist",
        "path": "/species/passoffist/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Precedentarian",
        "slug": "precedentarian",
        "path": "/species/precedentarian/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Outrage fatigue",
        "slug": "outrage-fatigue",
        "path": "/buffs/outrage-fatigue/",
        "kind": "buff"
      }
    ],
    "committedFrom": [
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      },
      {
        "id": "normalization",
        "roman": "V",
        "title": "Normalization, Numbness & the Noise Floor"
      }
    ]
  },
  {
    "term": "Just-world hypothesis",
    "slug": "just-world-hypothesis",
    "kind": "fallacy",
    "kindLabel": "Fallacy",
    "source": "data/entries/fallacies/just-world-hypothesis.json",
    "path": "/fallacies/just-world-hypothesis/",
    "chapter": "normalization",
    "chapterRoman": "V",
    "chapterTitle": "Normalization, Numbness & the Noise Floor",
    "partOfSpeech": "noun",
    "ipa": null,
    "position": 118,
    "sort": {
      "impact": 4,
      "abuse": 5,
      "blowback": 2
    },
    "etymology": "Melvin Lerner's term for the belief that people get what they deserve, which turns an unexplained suffering into an accusation.",
    "identification": [
      {
        "key": "family",
        "label": "Family",
        "type": "text",
        "value": "Informal · Improper premise"
      },
      {
        "key": "committed_when",
        "label": "Committed when",
        "type": "text",
        "value": "Something terrible has happened to someone, and the first question asked is what they did."
      },
      {
        "key": "tell",
        "label": "The tell",
        "type": "text",
        "value": "The victim's conduct is examined for a cause, and the cause is found before the facts are in."
      },
      {
        "key": "counter",
        "label": "Counter",
        "type": "text",
        "value": "Ask what this person did that the survivors did not. The question is not whether suffering is deserved but whether the explanation arrived before the evidence."
      }
    ],
    "voice": "The victim's conduct is examined for a cause, and the cause is found before the facts are in.",
    "senses": [
      "Explaining suffering by the character of the sufferer: the flood victim who should not have lived there, the patient who should have gone sooner, the country that should have governed itself better.",
      "It works because a deserved outcome is a bearable one. If the world pays out what people earn, then the room is safe and the sufferer is owed nothing - which is why the explanation is produced before the facts arrive, and defended after they do."
    ],
    "notes": [],
    "example": "*\"She should have left.\"* The sentence turns a crime into a decision, and the room into a place where it could not have happened to them.",
    "cite": {
      "label": "Wikipedia · Just-world hypothesis",
      "url": "https://en.wikipedia.org/wiki/Just-world_hypothesis"
    },
    "summary": "Informal · Improper premise fallacy: Explaining suffering by the character of the sufferer: the flood victim who should not have lived there, the patient...",
    "og": "/og/fallacy/just-world-hypothesis.png?v=8c74de65",
    "definition": "Explaining suffering by the character of the sufferer: the flood victim who should not have lived there, the patient who should have gone sooner, the country that should have governed itself better.",
    "confusedWith": [
      {
        "term": "Appeal to consequences",
        "slug": "appeal-to-consequences",
        "tell": "The appeal to consequences rejects a claim because believing it would be bad; the just-world hypothesis accepts an outcome because an undeserved one would be unbearable.",
        "path": "/fallacies/appeal-to-consequences/",
        "kind": "fallacy"
      }
    ],
    "related": [
      {
        "term": "Normalcy bias",
        "slug": "normalcy-bias",
        "path": "/fallacies/normalcy-bias/",
        "kind": "fallacy"
      },
      {
        "term": "Plutomartyr",
        "slug": "plutomartyr",
        "path": "/species/plutomartyr/",
        "kind": "species"
      }
    ],
    "edges": [],
    "backlinks": [
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Critizen",
        "slug": "critizen",
        "path": "/species/critizen/",
        "kind": "species"
      },
      {
        "rel": "commits",
        "label": "Committed by",
        "term": "Plutomartyr",
        "slug": "plutomartyr",
        "path": "/species/plutomartyr/",
        "kind": "species"
      },
      {
        "rel": "houses",
        "label": "Found in",
        "term": "Perp walk",
        "slug": "perp-walk",
        "path": "/habitats/perp-walk/",
        "kind": "habitat"
      }
    ],
    "committedFrom": [
      {
        "id": "performative-identity",
        "roman": "I",
        "title": "Performative Identity & Weaponized Liberty"
      },
      {
        "id": "fearmongering-grift",
        "roman": "IV",
        "title": "Fearmongering, Grift & Algorithmic Radicalization"
      }
    ]
  },
  {
    "term": "The clerk",
    "slug": "the-clerk",
    "kind": "keystone",
    "kindLabel": "Keystone",
    "source": "data/entries/keystones/the-clerk.json",
    "path": "/keystones/the-clerk/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/klɑːk/",
    "position": 1,
    "sort": {
      "impact": 5,
      "abuse": 1,
      "blowback": 2
    },
    "etymology": "Old English clerc, a cleric - the literate man who kept the book because he was the one who could read.",
    "identification": [
      {
        "key": "office",
        "label": "Office",
        "type": "text",
        "value": "The minutes, the roll, and the file that proves both."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"That's not in the record.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Reads the motion aloud, slowly",
          "Knows the quorum rule without looking it up",
          "Keeps the version that was actually adopted"
        ]
      },
      {
        "key": "keystone",
        "label": "Keystone",
        "type": "text",
        "value": "Without the clerk there is no record, and without a record there is no way to prove what the body did - which is the first thing a Sabotriot needs and the last thing they check."
      }
    ],
    "voice": "\"That's not in the record.\"",
    "senses": [
      "The officer who keeps the body's memory: the agenda, the roll call, the minutes, the motions as adopted rather than as proposed. In most places this is an elected or appointed post with a statutory duty to the record.",
      "It works because procedure is evidence. A vote nobody recorded is a vote somebody can deny, so the clerk's real power is not the gavel but the file - and the job stays invisible precisely until it is done badly."
    ],
    "notes": [],
    "example": "\"Two years later the only proof of what the council had voted for was the **clerk**'s minutes, and the member who had denied it was reading them aloud.\"",
    "cite": {
      "label": "Wikipedia · City clerk",
      "url": "https://en.wikipedia.org/wiki/City_clerk"
    },
    "summary": "The officer who keeps the body's memory: the agenda, the roll call, the minutes, the motions as adopted rather than as proposed. In most...",
    "og": "/og/keystone/the-clerk.png?v=835103ae",
    "definition": "The officer who keeps the body's memory: the agenda, the roll call, the minutes, the motions as adopted rather than as proposed. In most places this is an elected or appointed post with a statutory duty to the record.",
    "confusedWith": [
      {
        "term": "The archivist",
        "slug": "the-archivist",
        "tell": "The clerk keeps what the body did this year; the archivist keeps what it did in 1974.",
        "path": "/keystones/the-archivist/",
        "kind": "keystone"
      }
    ],
    "related": [
      {
        "term": "The poll worker",
        "slug": "the-poll-worker",
        "path": "/keystones/the-poll-worker/",
        "kind": "keystone"
      },
      {
        "term": "Records request",
        "slug": "records-request",
        "path": "/remedies/records-request/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "practises",
        "label": "Practises",
        "term": "Records request",
        "slug": "records-request",
        "path": "/remedies/records-request/",
        "kind": "remedy"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Sabotriot",
        "slug": "sabotriot",
        "path": "/species/sabotriot/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Omnibust",
        "slug": "omnibust",
        "path": "/abilities/omnibust/",
        "kind": "ability"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Pocketveto",
        "slug": "pocketveto",
        "path": "/abilities/pocketveto/",
        "kind": "ability"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Recessure",
        "slug": "recessure",
        "path": "/abilities/recessure/",
        "kind": "ability"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Discharge petition",
        "slug": "discharge-petition",
        "path": "/abilities/discharge-petition/",
        "kind": "ability"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "The poll worker",
    "slug": "the-poll-worker",
    "kind": "keystone",
    "kindLabel": "Keystone",
    "source": "data/entries/keystones/the-poll-worker.json",
    "path": "/keystones/the-poll-worker/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/pəʊl ˈwɜː.kə/",
    "position": 2,
    "sort": {
      "impact": 5,
      "abuse": 1,
      "blowback": 2
    },
    "etymology": "English: the precinct official who works the poll - a temporary, trained, paid job anyone can take.",
    "identification": [
      {
        "key": "office",
        "label": "Office",
        "type": "text",
        "value": "The roll, the provisional ballot, and the chain of custody that starts when the box is sealed."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Name and address, please.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Reads the instruction card out loud",
          "Offers the provisional ballot before the argument starts",
          "Knows the closing time and the recount rule"
        ]
      },
      {
        "key": "keystone",
        "label": "Keystone",
        "type": "text",
        "value": "Without them the ballot is a rumour and the count is an assertion. The Critizen needs an empty table to make 'That doesn't apply to me' sound like law; the poll worker is the person who fills it."
      }
    ],
    "voice": "\"Name and address, please.\"",
    "senses": [
      "The precinct official who checks the roll, issues the ballot, and signs the paperwork that lets the count be reconstructed afterwards. The job is temporary and public, which is the point: the count is run by neighbours who can be watched.",
      "It works because every ballot that crosses the table is accounted for by two people who are allowed to disagree. The whole apparatus exists so that a stranger with a clipboard can prove the number is right, months later, without trusting anybody."
    ],
    "notes": [],
    "example": "\"The scanner jammed at nine, and the **poll worker** did what the training had covered: sealed the bin, called the county, and read the numbers into the log with an observer watching.\"",
    "cite": {
      "label": "Wikipedia · Election official",
      "url": "https://en.wikipedia.org/wiki/Election_official"
    },
    "summary": "The precinct official who checks the roll, issues the ballot, and signs the paperwork that lets the count be reconstructed afterwards. The job...",
    "og": "/og/keystone/the-poll-worker.png?v=8bb78e81",
    "definition": "The precinct official who checks the roll, issues the ballot, and signs the paperwork that lets the count be reconstructed afterwards. The job is temporary and public, which is the point: the count is run by neighbours who can be watched.",
    "confusedWith": [
      {
        "term": "The clerk",
        "slug": "the-clerk",
        "tell": "The clerk records what the body did; the poll worker records what the voter did, one name at a time.",
        "path": "/keystones/the-clerk/",
        "kind": "keystone"
      }
    ],
    "related": [
      {
        "term": "The public count",
        "slug": "the-public-count",
        "path": "/remedies/the-public-count/",
        "kind": "remedy"
      },
      {
        "term": "The auditor",
        "slug": "the-auditor",
        "path": "/keystones/the-auditor/",
        "kind": "keystone"
      }
    ],
    "edges": [
      {
        "rel": "practises",
        "label": "Practises",
        "term": "The public count",
        "slug": "the-public-count",
        "path": "/remedies/the-public-count/",
        "kind": "remedy"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Critizen",
        "slug": "critizen",
        "path": "/species/critizen/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Playtriot",
        "slug": "playtriot",
        "path": "/species/playtriot/",
        "kind": "species"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "The archivist",
    "slug": "the-archivist",
    "kind": "keystone",
    "kindLabel": "Keystone",
    "source": "data/entries/keystones/the-archivist.json",
    "path": "/keystones/the-archivist/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˈɑː.kɪ.vɪst/",
    "position": 3,
    "sort": {
      "impact": 5,
      "abuse": 2,
      "blowback": 2
    },
    "etymology": "From the Greek arkheion, the house of the magistrate - the building where the record was kept because it was the record.",
    "identification": [
      {
        "key": "office",
        "label": "Office",
        "type": "text",
        "value": "The retention schedule, the box number, and the thing everybody assumed was saved."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"We have that. It's in the 1974 series.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Asks what you intend to do with it",
          "Refuses to let a file leave the building",
          "Can date a photograph by the paper"
        ]
      },
      {
        "key": "keystone",
        "label": "Keystone",
        "type": "text",
        "value": "Without the archive the past is a rumour with a monument, and every Mythstorian gets to write the decade. Retention schedules are boring until the only copy of the decision is in a shredder."
      }
    ],
    "voice": "\"We have that. It's in the 1974 series.\"",
    "senses": [
      "The keeper of the record after the news cycle: the box, the series, and the schedule that says what may be destroyed and what may not. Archivists are usually the only people in an institution with a professional duty to keep things nobody is asking for.",
      "It works because provenance is checkable. A document with a series, a date and a custodian can be authenticated by a stranger; a document in somebody's drawer cannot - and that difference decides whether a claim about the past can be settled at all."
    ],
    "notes": [],
    "example": "\"The department said the policy had never existed, and the **archivist** produced the 1998 memo, the routing slip, and the name of the official who had signed it.\"",
    "cite": {
      "label": "Wikipedia · Archivist of the United States",
      "url": "https://en.wikipedia.org/wiki/Archivist_of_the_United_States"
    },
    "summary": "The keeper of the record after the news cycle: the box, the series, and the schedule that says what may be destroyed and what may not. Archivists...",
    "og": "/og/keystone/the-archivist.png?v=8e96d3db",
    "definition": "The keeper of the record after the news cycle: the box, the series, and the schedule that says what may be destroyed and what may not. Archivists are usually the only people in an institution with a professional duty to keep things nobody is asking for.",
    "confusedWith": [
      {
        "term": "The librarian",
        "slug": "the-librarian",
        "tell": "The archivist keeps the thing; the librarian finds it.",
        "path": "/keystones/the-librarian/",
        "kind": "keystone"
      }
    ],
    "related": [
      {
        "term": "The clerk",
        "slug": "the-clerk",
        "path": "/keystones/the-clerk/",
        "kind": "keystone"
      },
      {
        "term": "The transcript",
        "slug": "the-transcript",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "practises",
        "label": "Practises",
        "term": "The transcript",
        "slug": "the-transcript",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Mythstorian",
        "slug": "mythstorian",
        "path": "/species/mythstorian/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Friday news dump",
        "slug": "friday-news-dump",
        "path": "/moves/friday-news-dump/",
        "kind": "move"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Pseudo-event",
        "slug": "pseudo-event",
        "path": "/habitats/pseudo-event/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Hypocontortionist",
        "slug": "hypocontortionist",
        "path": "/species/hypocontortionist/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Secret meeting",
        "slug": "secret-meeting",
        "path": "/habitats/secret-meeting/",
        "kind": "habitat"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "The librarian",
    "slug": "the-librarian",
    "kind": "keystone",
    "kindLabel": "Keystone",
    "source": "data/entries/keystones/the-librarian.json",
    "path": "/keystones/the-librarian/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/laɪˈbreə.ri.ən/",
    "position": 4,
    "sort": {
      "impact": 5,
      "abuse": 2,
      "blowback": 2
    },
    "etymology": "From the Latin librarius, a copyist - the trade that became a profession the day the public was allowed in.",
    "identification": [
      {
        "key": "office",
        "label": "Office",
        "type": "text",
        "value": "The reference desk, the database licence, and the right to ask a question that sounds stupid."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Let's find out together.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Answers with a source and a call number",
          "Says 'I don't know' without flinching",
          "Teaches the search instead of the answer"
        ]
      },
      {
        "key": "keystone",
        "label": "Keystone",
        "type": "text",
        "value": "Without the desk, 'do your own research' means 'go alone into the feed', which is the Illogician's entire business model. The library is the one place in town where being wrong is free."
      }
    ],
    "voice": "\"Let's find out together.\"",
    "senses": [
      "The professional who finds things: the reference interview, the interlibrary loan, the database the public paid for and cannot afford alone. The job is not to know the answer; it is to know how the answer is checked.",
      "It works because the desk is neutral by design. A librarian has no stake in which source wins, which is why the same question can be asked there without a cost - and why the institution gets defunded by people who would rather the question cost something."
    ],
    "notes": [],
    "example": "\"He had done his own research for a year, and the **librarian** found the study he had been citing, the correction to it, and the retraction, in about eleven minutes.\"",
    "cite": {
      "label": "Wikipedia · Librarian",
      "url": "https://en.wikipedia.org/wiki/Librarian"
    },
    "summary": "The professional who finds things: the reference interview, the interlibrary loan, the database the public paid for and cannot afford alone....",
    "og": "/og/keystone/the-librarian.png?v=529673f7",
    "definition": "The professional who finds things: the reference interview, the interlibrary loan, the database the public paid for and cannot afford alone. The job is not to know the answer; it is to know how the answer is checked.",
    "confusedWith": [
      {
        "term": "The editor",
        "slug": "the-editor",
        "tell": "The librarian finds the source; the editor refuses to publish without it.",
        "path": "/keystones/the-editor/",
        "kind": "keystone"
      }
    ],
    "related": [
      {
        "term": "The archivist",
        "slug": "the-archivist",
        "path": "/keystones/the-archivist/",
        "kind": "keystone"
      },
      {
        "term": "Lateral reading",
        "slug": "lateral-reading",
        "path": "/remedies/lateral-reading/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "practises",
        "label": "Practises",
        "term": "Lateral reading",
        "slug": "lateral-reading",
        "path": "/remedies/lateral-reading/",
        "kind": "remedy"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Illogician",
        "slug": "illogician",
        "path": "/species/illogician/",
        "kind": "species"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "The caseworker",
    "slug": "the-caseworker",
    "kind": "keystone",
    "kindLabel": "Keystone",
    "source": "data/entries/keystones/the-caseworker.json",
    "path": "/keystones/the-caseworker/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˈkeɪsˌwɜː.kə/",
    "position": 5,
    "sort": {
      "impact": 5,
      "abuse": 2,
      "blowback": 3
    },
    "etymology": "English: the official who carries a caseload - the point where a statute becomes a decision about one household.",
    "identification": [
      {
        "key": "office",
        "label": "Office",
        "type": "text",
        "value": "The form, the deadline, and the discretion to read a rule the way it was written."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"You qualify. Here's the page that says so.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Knows the appeal deadline better than the appellant",
          "Writes the reason into the letter",
          "Answers the phone on the second ring"
        ]
      },
      {
        "key": "keystone",
        "label": "Keystone",
        "type": "text",
        "value": "Without the caseworker, policy is a press release. The Plutomartyr needs a benefit that arrives as a favour rather than as an entitlement; the caseworker is the person who hands it over as a right."
      }
    ],
    "voice": "\"You qualify. Here's the page that says so.\"",
    "senses": [
      "The front-line official who turns a statute into a decision about one person: the form, the means test, the letter that says yes or no. Political scientists call this street-level bureaucracy, and it is where most of the state is actually experienced.",
      "It works because discretion is unavoidable and therefore visible. No rule covers every case, so the caseworker decides, and the decision is only legitimate if it comes with reasons - which makes the job both the most humane part of the state and the easiest part to cut."
    ],
    "notes": [],
    "example": "\"The letter said no, the **caseworker** read the appeal, found the clause the automated screen had missed, and the cheque arrived nine days later.\"",
    "cite": {
      "label": "Wikipedia · Caseworker",
      "url": "https://en.wikipedia.org/wiki/Social_work"
    },
    "summary": "The front-line official who turns a statute into a decision about one person: the form, the means test, the letter that says yes or no. Political...",
    "og": "/og/keystone/the-caseworker.png?v=6b17e539",
    "definition": "The front-line official who turns a statute into a decision about one person: the form, the means test, the letter that says yes or no. Political scientists call this street-level bureaucracy, and it is where most of the state is actually experienced.",
    "confusedWith": [
      {
        "term": "The clerk",
        "slug": "the-clerk",
        "tell": "The clerk records the decision; the caseworker delivers it to somebody who needs it by Friday.",
        "path": "/keystones/the-clerk/",
        "kind": "keystone"
      }
    ],
    "related": [
      {
        "term": "The written reason",
        "slug": "the-written-reason",
        "path": "/remedies/the-written-reason/",
        "kind": "remedy"
      },
      {
        "term": "The auditor",
        "slug": "the-auditor",
        "path": "/keystones/the-auditor/",
        "kind": "keystone"
      }
    ],
    "edges": [
      {
        "rel": "practises",
        "label": "Practises",
        "term": "The written reason",
        "slug": "the-written-reason",
        "path": "/remedies/the-written-reason/",
        "kind": "remedy"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Plutomartyr",
        "slug": "plutomartyr",
        "path": "/species/plutomartyr/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "LARPtarian",
        "slug": "larptarian",
        "path": "/species/larptarian/",
        "kind": "species"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "The editor",
    "slug": "the-editor",
    "kind": "keystone",
    "kindLabel": "Keystone",
    "source": "data/entries/keystones/the-editor.json",
    "path": "/keystones/the-editor/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˈed.ɪ.tə/",
    "position": 6,
    "sort": {
      "impact": 5,
      "abuse": 2,
      "blowback": 3
    },
    "etymology": "From the Latin edere, to give out - the one who decides what leaves the building.",
    "identification": [
      {
        "key": "office",
        "label": "Office",
        "type": "text",
        "value": "The second source, the corrections policy, and the authority to hold a story for a day."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Who else has this?\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Kills a story that would have worked",
          "Puts the correction at the top, not the bottom",
          "Answers the phone when the subject calls"
        ]
      },
      {
        "key": "keystone",
        "label": "Keystone",
        "type": "text",
        "value": "Without the desk, volume is the only quality signal left and the Slopagandist wins by publishing first. Editing is the cost that makes publishing expensive enough to mean something."
      }
    ],
    "voice": "\"Who else has this?\"",
    "senses": [
      "The person between the reporter and the press: the one who asks for the second source, reads the letter from the subject's lawyer, and decides what the story is actually claiming. The job is institutional rather than personal - it exists so the decision is not made by the person who wrote the sentence.",
      "It works because a published correction is expensive. An editor who has had to print one remembers it, and that memory is the only thing standing between a newsroom and a feed - which is why the desk is the first thing cut when the business model moves to volume."
    ],
    "notes": [],
    "example": "\"The **editor** held the story a day, the second call changed the second paragraph, and the version that ran was the one that survived being read to the person it was about.\"",
    "cite": {
      "label": "Wikipedia · Editing",
      "url": "https://en.wikipedia.org/wiki/Copy_editing"
    },
    "summary": "The person between the reporter and the press: the one who asks for the second source, reads the letter from the subject's lawyer, and decides...",
    "og": "/og/keystone/the-editor.png?v=f42293ab",
    "definition": "The person between the reporter and the press: the one who asks for the second source, reads the letter from the subject's lawyer, and decides what the story is actually claiming. The job is institutional rather than personal - it exists so the decision is not made by the person who wrote the sentence.",
    "confusedWith": [
      {
        "term": "The moderator",
        "slug": "the-moderator",
        "tell": "The editor decides what is published; the moderator decides what gets answered.",
        "path": "/keystones/the-moderator/",
        "kind": "keystone"
      }
    ],
    "related": [
      {
        "term": "The librarian",
        "slug": "the-librarian",
        "path": "/keystones/the-librarian/",
        "kind": "keystone"
      },
      {
        "term": "The second source",
        "slug": "the-second-source",
        "path": "/remedies/the-second-source/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "practises",
        "label": "Practises",
        "term": "The second source",
        "slug": "the-second-source",
        "path": "/remedies/the-second-source/",
        "kind": "remedy"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Slopagandist",
        "slug": "slopagandist",
        "path": "/species/slopagandist/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Bluecheck",
        "slug": "bluecheck",
        "path": "/buffs/bluecheck/",
        "kind": "buff"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "The moderator",
    "slug": "the-moderator",
    "kind": "keystone",
    "kindLabel": "Keystone",
    "source": "data/entries/keystones/the-moderator.json",
    "path": "/keystones/the-moderator/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˈmɒd.ə.reɪ.tə/",
    "position": 7,
    "sort": {
      "impact": 4,
      "abuse": 2,
      "blowback": 3
    },
    "etymology": "From the Latin moderari, to keep within bounds - the same root as moderate, and the same job.",
    "identification": [
      {
        "key": "office",
        "label": "Office",
        "type": "text",
        "value": "The question, the clock, and the rule that an answer has to be an answer."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"That's not what I asked.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Repeats the question, word for word",
          "Gives the same time to the side that is losing",
          "Checks the claim while it is still in the room"
        ]
      },
      {
        "key": "keystone",
        "label": "Keystone",
        "type": "text",
        "value": "Without the moderator, a debate is two broadcasts sharing a room and the Sophistroll wins by making the format the argument. A question that has to be answered is a question that can be marked unanswered."
      }
    ],
    "voice": "\"That's not what I asked.\"",
    "senses": [
      "The person who runs the format: the question, the time, the follow-up, and the willingness to say on air that the answer did not address what was asked. Moderation is a procedural job that everybody mistakes for a personality.",
      "It works because a live check is cheap. A moderator can ask for the source while the claim is still in the room, which is the one moment when verification costs the speaker something - and the reason formats without moderators are so popular with people who need a claim to travel."
    ],
    "notes": [],
    "example": "\"The **moderator** asked the same question three times, got three answers about something else, and said so on air - which was the whole of the remedy.\"",
    "cite": {
      "label": "Wikipedia · Moderator (debate)",
      "url": "https://en.wikipedia.org/wiki/Debate_moderator"
    },
    "summary": "The person who runs the format: the question, the time, the follow-up, and the willingness to say on air that the answer did not address what was...",
    "og": "/og/keystone/the-moderator.png?v=0079ac64",
    "definition": "The person who runs the format: the question, the time, the follow-up, and the willingness to say on air that the answer did not address what was asked. Moderation is a procedural job that everybody mistakes for a personality.",
    "confusedWith": [
      {
        "term": "The steelman",
        "slug": "the-steelman",
        "tell": "The moderator runs the format; the steelman is what the format is for.",
        "path": "/remedies/the-steelman/",
        "kind": "remedy"
      }
    ],
    "related": [
      {
        "term": "The editor",
        "slug": "the-editor",
        "path": "/keystones/the-editor/",
        "kind": "keystone"
      },
      {
        "term": "The caseworker",
        "slug": "the-caseworker",
        "path": "/keystones/the-caseworker/",
        "kind": "keystone"
      }
    ],
    "edges": [
      {
        "rel": "practises",
        "label": "Practises",
        "term": "The steelman",
        "slug": "the-steelman",
        "path": "/remedies/the-steelman/",
        "kind": "remedy"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Sophistroll",
        "slug": "sophistroll",
        "path": "/species/sophistroll/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Bothsidesing",
        "slug": "bothsidesing",
        "path": "/moves/bothsidesing/",
        "kind": "move"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Heckler's veto",
        "slug": "hecklers-veto",
        "path": "/moves/hecklers-veto/",
        "kind": "move"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Rubber chicken circuit",
        "slug": "rubber-chicken-circuit",
        "path": "/habitats/rubber-chicken-circuit/",
        "kind": "habitat"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "The auditor",
    "slug": "the-auditor",
    "kind": "keystone",
    "kindLabel": "Keystone",
    "source": "data/entries/keystones/the-auditor.json",
    "path": "/keystones/the-auditor/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˈɔː.dɪ.tə/",
    "position": 8,
    "sort": {
      "impact": 5,
      "abuse": 2,
      "blowback": 3
    },
    "etymology": "From the Latin audire, to hear - the officer who heard the accounts read aloud, because the books were once spoken.",
    "identification": [
      {
        "key": "office",
        "label": "Office",
        "type": "text",
        "value": "The sample, the standard, and the report nobody commissioned."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Show me the transaction.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Publishes the methodology before the finding",
          "Names the office, not the mood",
          "Comes back the following year"
        ]
      },
      {
        "key": "keystone",
        "label": "Keystone",
        "type": "text",
        "value": "Without the auditor the books are a story an office tells about itself, and the Cronycle is just a friend with a contract. Audit is the difference between a claim and a record."
      }
    ],
    "voice": "\"Show me the transaction.\"",
    "senses": [
      "The examiner with a statutory right to the books: the inspector general, the state auditor, the outside firm working to a scope it did not negotiate with the audited. The output is not an opinion; it is a finding with a name and a date attached.",
      "It works because the sample is public and repeatable. An audit that says how it chose what to look at can be checked by anyone, which is what separates it from a review - and why the first move against an auditor is always to shrink the scope."
    ],
    "notes": [],
    "example": "\"The **auditor** pulled forty contracts, found the same vendor in eleven of them, and published the sampling method so that the finding could be argued with.\"",
    "cite": {
      "label": "Wikipedia · Government Accountability Office",
      "url": "https://en.wikipedia.org/wiki/Government_Accountability_Office"
    },
    "summary": "The examiner with a statutory right to the books: the inspector general, the state auditor, the outside firm working to a scope it did not...",
    "og": "/og/keystone/the-auditor.png?v=cd587367",
    "definition": "The examiner with a statutory right to the books: the inspector general, the state auditor, the outside firm working to a scope it did not negotiate with the audited. The output is not an opinion; it is a finding with a name and a date attached.",
    "confusedWith": [
      {
        "term": "The archivist",
        "slug": "the-archivist",
        "tell": "The archivist keeps the record; the auditor reads it and says what it shows.",
        "path": "/keystones/the-archivist/",
        "kind": "keystone"
      }
    ],
    "related": [
      {
        "term": "The clerk",
        "slug": "the-clerk",
        "path": "/keystones/the-clerk/",
        "kind": "keystone"
      },
      {
        "term": "The audit",
        "slug": "the-audit",
        "path": "/remedies/the-audit/",
        "kind": "remedy"
      },
      {
        "term": "The caseworker",
        "slug": "the-caseworker",
        "path": "/keystones/the-caseworker/",
        "kind": "keystone"
      }
    ],
    "edges": [
      {
        "rel": "practises",
        "label": "Practises",
        "term": "The audit",
        "slug": "the-audit",
        "path": "/remedies/the-audit/",
        "kind": "remedy"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Cronycle",
        "slug": "cronycle",
        "path": "/abilities/cronycle/",
        "kind": "ability"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Consent decree",
        "slug": "consent-decree",
        "path": "/abilities/consent-decree/",
        "kind": "ability"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "Records request",
    "slug": "records-request",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/records-request.json",
    "path": "/remedies/records-request/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˈrek.ɔːdz rɪˌkwest/",
    "position": 9,
    "sort": {
      "impact": 4,
      "abuse": 2,
      "blowback": 3
    },
    "etymology": "English: the statutory demand for a document, known in the United States as FOIA and elsewhere as freedom of information or right to know.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Turns a question into a deadline: the agency has to answer in writing, or say in writing why it will not."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "Fees, weeks, and the patience to appeal a redaction."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The fee estimate that costs more than the record, and the exemption that arrives after the news cycle."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "An answer with a reference number",
          "A redaction log with reasons",
          "A date you can hold them to"
        ]
      }
    ],
    "voice": "Turns a question into a deadline: the agency has to answer in writing, or say in writing why it will not.",
    "senses": [
      "The open-records request: a statute that makes the document the default and the refusal the exception, with a clock attached. You do not need a lawyer or a reason - you need the right office and the right words.",
      "It works because writing is expensive. A request forces the agency to produce the record or name the exemption, and either answer is itself a document - so the remedy's real product is often not the file but the refusal, which can be appealed, published, and read aloud."
    ],
    "notes": [],
    "example": "\"The **records request** came back in eleven weeks with forty pages, nine redactions, and an exemption cited for a document the agency had already put on its own website.\"",
    "cite": {
      "label": "Wikipedia · Freedom of Information Act (United States)",
      "url": "https://en.wikipedia.org/wiki/Freedom_of_Information_Act_(United_States)"
    },
    "summary": "The open-records request: a statute that makes the document the default and the refusal the exception, with a clock attached. You do not need...",
    "og": "/og/remedy/records-request.png?v=6b84bb46",
    "definition": "The open-records request: a statute that makes the document the default and the refusal the exception, with a clock attached. You do not need a lawyer or a reason - you need the right office and the right words.",
    "confusedWith": [
      {
        "term": "The transcript",
        "slug": "the-transcript",
        "tell": "The request gets the document the body already wrote; the transcript makes a document out of what it said.",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      }
    ],
    "related": [
      {
        "term": "The clerk",
        "slug": "the-clerk",
        "path": "/keystones/the-clerk/",
        "kind": "keystone"
      },
      {
        "term": "The audit",
        "slug": "the-audit",
        "path": "/remedies/the-audit/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Bleatkeeper",
        "slug": "bleatkeeper",
        "path": "/species/bleatkeeper/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Briefing room",
        "slug": "briefing-room",
        "path": "/habitats/briefing-room/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Crookmaxxing",
        "slug": "crookmaxxing",
        "path": "/moves/crookmaxxing/",
        "kind": "move"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Trial balloon",
        "slug": "trial-balloon",
        "path": "/moves/trial-balloon/",
        "kind": "move"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Blueslip",
        "slug": "blueslip",
        "path": "/abilities/blueslip/",
        "kind": "ability"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Lobbyism",
        "slug": "lobbyism",
        "path": "/abilities/lobbyism/",
        "kind": "ability"
      }
    ],
    "backlinks": [
      {
        "rel": "practises",
        "label": "Practised by",
        "term": "The clerk",
        "slug": "the-clerk",
        "path": "/keystones/the-clerk/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "The transcript",
    "slug": "the-transcript",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/the-transcript.json",
    "path": "/remedies/the-transcript/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˈtræn.skrɪpt/",
    "position": 10,
    "sort": {
      "impact": 4,
      "abuse": 2,
      "blowback": 3
    },
    "etymology": "From the Latin transcribere, to copy across - the written version of a thing that was said out loud.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Converts a performance into a text, and a text into something you can quote back."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "Time, and the risk that your quote is worse out of context than it was in it."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The transcript that is still being finalised, and the correction that quietly changes a word."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Timestamps",
          "A speaker label on every line",
          "A version number"
        ]
      }
    ],
    "voice": "Converts a performance into a text, and a text into something you can quote back.",
    "senses": [
      "The verbatim record: what was said, in order, with who said it. Cheap to produce now and still the only artefact that settles an argument about what somebody said on Tuesday.",
      "It works because a text can be searched and a performance cannot. The clip is chosen by whoever edits it; the transcript is chosen by whoever reads it - and that difference is the whole of the remedy."
    ],
    "notes": [],
    "example": "\"The clip was everywhere by noon, and the **transcript** showed that the sentence had begun eleven seconds earlier, in a conditional.\"",
    "cite": {
      "label": "Wikipedia · Court reporter",
      "url": "https://en.wikipedia.org/wiki/Court_reporter"
    },
    "summary": "The verbatim record: what was said, in order, with who said it. Cheap to produce now and still the only artefact that settles an argument about...",
    "og": "/og/remedy/the-transcript.png?v=3a4a4e79",
    "definition": "The verbatim record: what was said, in order, with who said it. Cheap to produce now and still the only artefact that settles an argument about what somebody said on Tuesday.",
    "confusedWith": [
      {
        "term": "Records request",
        "slug": "records-request",
        "tell": "The request gets what the body wrote down; the transcript is what it said before anybody wrote it down.",
        "path": "/remedies/records-request/",
        "kind": "remedy"
      }
    ],
    "related": [
      {
        "term": "The archivist",
        "slug": "the-archivist",
        "path": "/keystones/the-archivist/",
        "kind": "keystone"
      },
      {
        "term": "The second source",
        "slug": "the-second-source",
        "path": "/remedies/the-second-source/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Vaguebooking",
        "slug": "vaguebooking",
        "path": "/moves/vaguebooking/",
        "kind": "move"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Cable panel",
        "slug": "cable-panel",
        "path": "/habitats/cable-panel/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Motte hop",
        "slug": "motte-hop",
        "path": "/moves/motte-hop/",
        "kind": "move"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Subpoenado",
        "slug": "subpoenado",
        "path": "/abilities/subpoenado/",
        "kind": "ability"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Group chat",
        "slug": "group-chat",
        "path": "/habitats/group-chat/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Bootcurious",
        "slug": "bootcurious",
        "path": "/buffs/bootcurious/",
        "kind": "buff"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Dead cat",
        "slug": "dead-cat",
        "path": "/moves/dead-cat/",
        "kind": "move"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Hot mic",
        "slug": "hot-mic",
        "path": "/buffs/hot-mic/",
        "kind": "buff"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Precedentarian",
        "slug": "precedentarian",
        "path": "/species/precedentarian/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Heckler's veto",
        "slug": "hecklers-veto",
        "path": "/moves/hecklers-veto/",
        "kind": "move"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Rally",
        "slug": "rally",
        "path": "/habitats/rally/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Plead the Fifth",
        "slug": "plead-the-fifth",
        "path": "/moves/plead-the-fifth/",
        "kind": "move"
      }
    ],
    "backlinks": [
      {
        "rel": "practises",
        "label": "Practised by",
        "term": "The archivist",
        "slug": "the-archivist",
        "path": "/keystones/the-archivist/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Lateral reading",
    "slug": "lateral-reading",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/lateral-reading.json",
    "path": "/remedies/lateral-reading/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "verb phrase / gerund",
    "ipa": "/ˈlæt.ər.əl ˈriː.dɪŋ/",
    "position": 11,
    "sort": {
      "impact": 5,
      "abuse": 2,
      "blowback": 2
    },
    "etymology": "English: reading sideways - leaving the page to find out who is behind it, rather than reading down it for clues.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Checks a claim by leaving the page: who else is saying this, and what do they say about the source saying it."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "Ninety seconds, and the discipline to leave a page you already believe."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The search that returns the claim's own ecosystem, and the fact-check that cites the thing it is checking."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Two sources that do not cite each other",
          "A name, a date, a document",
          "A correction you can find"
        ]
      }
    ],
    "voice": "Checks a claim by leaving the page: who else is saying this, and what do they say about the source saying it.",
    "senses": [
      "The reading strategy taught in media literacy: do not evaluate a claim from inside the page that makes it. Open another tab and find out who the publisher is, what they have got wrong before, and who else is reporting the same thing.",
      "It works because the web is cheap to search and expensive to fake at scale. A claim can be dressed up on one page; it is much harder to be independently confirmed by people with nothing to gain - so the check is not the page, it is the company the page keeps."
    ],
    "notes": [],
    "example": "\"The site looked like a newspaper, so she did the **lateral reading**: nine seconds to the about page, nine more to the domain registration, and the story was a press release with a masthead.\"",
    "cite": {
      "label": "Wikipedia · Media literacy",
      "url": "https://en.wikipedia.org/wiki/Media_literacy"
    },
    "summary": "The reading strategy taught in media literacy: do not evaluate a claim from inside the page that makes it. Open another tab and find out who...",
    "og": "/og/remedy/lateral-reading.png?v=8001c8fe",
    "definition": "The reading strategy taught in media literacy: do not evaluate a claim from inside the page that makes it. Open another tab and find out who the publisher is, what they have got wrong before, and who else is reporting the same thing.",
    "confusedWith": [
      {
        "term": "The second source",
        "slug": "the-second-source",
        "tell": "Lateral reading checks a claim against the world; the second source is the world agreeing to go on the record.",
        "path": "/remedies/the-second-source/",
        "kind": "remedy"
      }
    ],
    "related": [
      {
        "term": "The librarian",
        "slug": "the-librarian",
        "path": "/keystones/the-librarian/",
        "kind": "keystone"
      },
      {
        "term": "The steelman",
        "slug": "the-steelman",
        "path": "/remedies/the-steelman/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Algodemic",
        "slug": "algodemic",
        "path": "/species/algodemic/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "The Feed",
        "slug": "the-feed",
        "path": "/habitats/the-feed/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Astroturfing",
        "slug": "astroturfing",
        "path": "/moves/astroturfing/",
        "kind": "move"
      }
    ],
    "backlinks": [
      {
        "rel": "practises",
        "label": "Practised by",
        "term": "The librarian",
        "slug": "the-librarian",
        "path": "/keystones/the-librarian/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "The second source",
    "slug": "the-second-source",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/the-second-source.json",
    "path": "/remedies/the-second-source/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ðə ˈsek.ənd sɔːs/",
    "position": 12,
    "sort": {
      "impact": 5,
      "abuse": 2,
      "blowback": 2
    },
    "etymology": "Newsroom English: the confirmation that does not depend on the first one.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Requires a claim to exist somewhere else before it is published, and pays for the call that finds out."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "A day of the story's life, and the possibility that the second call kills it."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The second source that is the first source's spokesperson, and the wire copy everyone treats as confirmation."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Two people who could not have talked to each other",
          "A document that predates the claim",
          "A story that survives being read to its subject"
        ]
      }
    ],
    "voice": "Requires a claim to exist somewhere else before it is published, and pays for the call that finds out.",
    "senses": [
      "The rule that a claim needs independent confirmation before it runs: a second person, a document, or a record that does not depend on the first. It is a cost, deliberately, and the cost is the quality control.",
      "It works because independence is checkable. Two sources who share a motive are one source with two mouths, so the discipline is not counting - it is asking how each of them knows, and whether their knowing depends on the same thing."
    ],
    "notes": [],
    "example": "\"The **second source** was the clerk's copy of the filing, which did not depend on the first source at all, and the story ran with the page number in the second paragraph.\"",
    "cite": {
      "label": "Wikipedia · Source criticism",
      "url": "https://en.wikipedia.org/wiki/Source_criticism"
    },
    "summary": "The rule that a claim needs independent confirmation before it runs: a second person, a document, or a record that does not depend on the first. It...",
    "og": "/og/remedy/the-second-source.png?v=0a09eb9e",
    "definition": "The rule that a claim needs independent confirmation before it runs: a second person, a document, or a record that does not depend on the first. It is a cost, deliberately, and the cost is the quality control.",
    "confusedWith": [
      {
        "term": "Lateral reading",
        "slug": "lateral-reading",
        "tell": "Lateral reading is what a reader does in ninety seconds; the second source is what a newsroom does in ninety minutes.",
        "path": "/remedies/lateral-reading/",
        "kind": "remedy"
      }
    ],
    "related": [
      {
        "term": "The editor",
        "slug": "the-editor",
        "path": "/keystones/the-editor/",
        "kind": "keystone"
      },
      {
        "term": "The transcript",
        "slug": "the-transcript",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      },
      {
        "term": "The sponsor line",
        "slug": "the-sponsor-line",
        "path": "/remedies/the-sponsor-line/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Slopagandist",
        "slug": "slopagandist",
        "path": "/species/slopagandist/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Receiptbomb",
        "slug": "receiptbomb",
        "path": "/moves/receiptbomb/",
        "kind": "move"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Patriotainer",
        "slug": "patriotainer",
        "path": "/species/patriotainer/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "WMD mongering",
        "slug": "wmd-mongering",
        "path": "/moves/wmd-mongering/",
        "kind": "move"
      }
    ],
    "backlinks": [
      {
        "rel": "practises",
        "label": "Practised by",
        "term": "The editor",
        "slug": "the-editor",
        "path": "/keystones/the-editor/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "The steelman",
    "slug": "the-steelman",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/the-steelman.json",
    "path": "/remedies/the-steelman/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˈstiːl.mæn/",
    "position": 13,
    "sort": {
      "impact": 4,
      "abuse": 2,
      "blowback": 3
    },
    "etymology": "English: the deliberate opposite of the straw man - the argument rebuilt in steel so that refuting it means something.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "States the other side's argument in its strongest form, then answers that version instead of the worst one."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "The risk of being persuaded, and the work of finding the best version rather than the loudest."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The steelman built by the wrong side, and the version so strong that it stops being the argument anybody actually made."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "The other side says 'yes, that's it'",
          "The strongest source, not the loudest",
          "A reply that addresses the claim"
        ]
      }
    ],
    "voice": "States the other side's argument in its strongest form, then answers that version instead of the worst one.",
    "senses": [
      "The discipline of reconstructing an opponent's position at its best before answering it: the principle of charity, run as a procedure rather than a mood.",
      "It works because a weak target is a way of not answering. If you can only refute the worst version of an argument you have not refuted the argument - and saying the strong version out loud is what makes the difference visible to everyone in the room."
    ],
    "notes": [],
    "example": "\"She wrote the **steelman** first, sent it to the person she disagreed with, got a 'yes, that's it', and only then wrote the reply.\"",
    "cite": {
      "label": "Wikipedia · Steelmanning",
      "url": "https://en.wikipedia.org/wiki/Steelmanning"
    },
    "summary": "The discipline of reconstructing an opponent's position at its best before answering it: the principle of charity, run as a procedure rather...",
    "og": "/og/remedy/the-steelman.png?v=72da15e5",
    "definition": "The discipline of reconstructing an opponent's position at its best before answering it: the principle of charity, run as a procedure rather than a mood.",
    "confusedWith": [
      {
        "term": "Bothsidesing",
        "slug": "bothsidesing",
        "tell": "Bothsidesing splits the difference; the steelman takes one side at its strongest and then argues with it.",
        "path": "/moves/bothsidesing/",
        "kind": "move"
      }
    ],
    "related": [
      {
        "term": "The moderator",
        "slug": "the-moderator",
        "path": "/keystones/the-moderator/",
        "kind": "keystone"
      },
      {
        "term": "Lateral reading",
        "slug": "lateral-reading",
        "path": "/remedies/lateral-reading/",
        "kind": "remedy"
      },
      {
        "term": "The written reason",
        "slug": "the-written-reason",
        "path": "/remedies/the-written-reason/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Equivangelist",
        "slug": "equivangelist",
        "path": "/species/equivangelist/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Biasographer",
        "slug": "biasographer",
        "path": "/species/biasographer/",
        "kind": "species"
      }
    ],
    "backlinks": [
      {
        "rel": "practises",
        "label": "Practised by",
        "term": "The moderator",
        "slug": "the-moderator",
        "path": "/keystones/the-moderator/",
        "kind": "keystone"
      },
      {
        "rel": "practises",
        "label": "Practised by",
        "term": "The juror",
        "slug": "the-juror",
        "path": "/keystones/the-juror/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "The public count",
    "slug": "the-public-count",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/the-public-count.json",
    "path": "/remedies/the-public-count/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ðə ˈpʌb.lɪk kaʊnt/",
    "position": 14,
    "sort": {
      "impact": 5,
      "abuse": 1,
      "blowback": 2
    },
    "etymology": "English: the count of ballots in a room with watchers - the oldest audit there is.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Counts in a room anyone can watch, and publishes the number the room saw."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "Time, observers, and a process slow enough to be watched."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The observers who are told where to stand, and the tally reconciled in a room with no windows."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Observers with a legal right to be there",
          "A reconciliation you can follow",
          "Numbers published before the result is known"
        ]
      }
    ],
    "voice": "Counts in a room anyone can watch, and publishes the number the room saw.",
    "senses": [
      "The count as a public act: ballots counted in a room with watchers from both sides, every ballot issued reconciled against every ballot counted, and a number published that matches the room.",
      "It works because the alternative is a claim. A count nobody watched is an assertion about arithmetic, and an assertion can be doubted forever; a count that was watched can only be doubted by producing a different number from a different room."
    ],
    "notes": [],
    "example": "\"The **public count** ran until two in the morning with both parties at the table, and the number that came out was the number both parties had watched being counted.\"",
    "cite": {
      "label": "Wikipedia · Risk-limiting audit",
      "url": "https://en.wikipedia.org/wiki/Risk-limiting_audit"
    },
    "summary": "The count as a public act: ballots counted in a room with watchers from both sides, every ballot issued reconciled against every ballot counted...",
    "og": "/og/remedy/the-public-count.png?v=5a40d624",
    "definition": "The count as a public act: ballots counted in a room with watchers from both sides, every ballot issued reconciled against every ballot counted, and a number published that matches the room.",
    "confusedWith": [
      {
        "term": "The audit",
        "slug": "the-audit",
        "tell": "The count is watched while it happens; the audit checks it afterwards, on a sample.",
        "path": "/remedies/the-audit/",
        "kind": "remedy"
      }
    ],
    "related": [
      {
        "term": "The poll worker",
        "slug": "the-poll-worker",
        "path": "/keystones/the-poll-worker/",
        "kind": "keystone"
      },
      {
        "term": "Notice and comment",
        "slug": "notice-and-comment",
        "path": "/remedies/notice-and-comment/",
        "kind": "remedy"
      },
      {
        "term": "The reserve",
        "slug": "the-reserve",
        "path": "/remedies/the-reserve/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Critizen",
        "slug": "critizen",
        "path": "/species/critizen/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Rally",
        "slug": "rally",
        "path": "/habitats/rally/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Cloture",
        "slug": "cloture",
        "path": "/abilities/cloture/",
        "kind": "ability"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Good ol' boys club",
        "slug": "good-ol-boys-club",
        "path": "/habitats/good-ol-boys-club/",
        "kind": "habitat"
      }
    ],
    "backlinks": [
      {
        "rel": "practises",
        "label": "Practised by",
        "term": "The poll worker",
        "slug": "the-poll-worker",
        "path": "/keystones/the-poll-worker/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "The written reason",
    "slug": "the-written-reason",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/the-written-reason.json",
    "path": "/remedies/the-written-reason/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ðə ˈrɪt.ən ˈriː.zən/",
    "position": 15,
    "sort": {
      "impact": 4,
      "abuse": 2,
      "blowback": 2
    },
    "etymology": "English: the duty to give reasons - the administrative-law rule that a decision must say why it was made.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Requires a decision to say why, in writing, and how to appeal it."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "A sentence the decider would rather not write, and a deadline they would rather not have."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The boilerplate reason, copied from the last refusal, that satisfies the form and answers nothing."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "A reason that names the rule",
          "An appeal address that works",
          "A decision you can quote back"
        ]
      }
    ],
    "voice": "Requires a decision to say why, in writing, and how to appeal it.",
    "senses": [
      "The duty to give reasons: an administrative decision must state the rule it applied, the facts it found, and the route to challenge it. It is the cheapest accountability mechanism ever invented, and the one most often reduced to a template.",
      "It works because a reason can be tested. A decision without reasons can only be disliked; a decision with reasons can be checked against the rule it claims to apply - which is why the template exists, and why reading the reasons is the first move of any appeal."
    ],
    "notes": [],
    "example": "\"The refusal cited policy, the **written reason** was one sentence long, and the appeal quoted it back with the statute printed beside it.\"",
    "cite": {
      "label": "Wikipedia · Ratio decidendi",
      "url": "https://en.wikipedia.org/wiki/Ratio_decidendi"
    },
    "summary": "The duty to give reasons: an administrative decision must state the rule it applied, the facts it found, and the route to challenge it. It...",
    "og": "/og/remedy/the-written-reason.png?v=951afe85",
    "definition": "The duty to give reasons: an administrative decision must state the rule it applied, the facts it found, and the route to challenge it. It is the cheapest accountability mechanism ever invented, and the one most often reduced to a template.",
    "confusedWith": [
      {
        "term": "The transcript",
        "slug": "the-transcript",
        "tell": "The transcript records what was said; the written reason records why it was decided.",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      }
    ],
    "related": [
      {
        "term": "The caseworker",
        "slug": "the-caseworker",
        "path": "/keystones/the-caseworker/",
        "kind": "keystone"
      },
      {
        "term": "The audit",
        "slug": "the-audit",
        "path": "/remedies/the-audit/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Nonpology",
        "slug": "nonpology",
        "path": "/moves/nonpology/",
        "kind": "move"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Spin room",
        "slug": "spin-room",
        "path": "/habitats/spin-room/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Capitulectual",
        "slug": "capitulectual",
        "path": "/species/capitulectual/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Vague promises",
        "slug": "vague-promises",
        "path": "/moves/vague-promises/",
        "kind": "move"
      }
    ],
    "backlinks": [
      {
        "rel": "practises",
        "label": "Practised by",
        "term": "The caseworker",
        "slug": "the-caseworker",
        "path": "/keystones/the-caseworker/",
        "kind": "keystone"
      },
      {
        "rel": "practises",
        "label": "Practised by",
        "term": "The ombudsman",
        "slug": "the-ombudsman",
        "path": "/keystones/the-ombudsman/",
        "kind": "keystone"
      },
      {
        "rel": "practises",
        "label": "Practised by",
        "term": "The translator",
        "slug": "the-translator",
        "path": "/keystones/the-translator/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "The audit",
    "slug": "the-audit",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/the-audit.json",
    "path": "/remedies/the-audit/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˈɔː.dɪt/",
    "position": 16,
    "sort": {
      "impact": 5,
      "abuse": 2,
      "blowback": 3
    },
    "etymology": "From the Latin auditus, a hearing - the books were once read aloud to an officer whose job was to listen.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Reads the books somebody else wrote, and publishes what it finds whether or not anyone asked."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "Staff, access, and the political cost of being the office that finds things."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The audit scoped to what the audited office will agree to, and the finding that stays under review until the next election."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "A published methodology",
          "Findings with names attached",
          "A follow-up audit"
        ]
      }
    ],
    "voice": "Reads the books somebody else wrote, and publishes what it finds whether or not anyone asked.",
    "senses": [
      "The independent examination: an office with a statutory right to the records, a sampling method it publishes, and a report that goes to the body it examined and to the public at the same time.",
      "It works because the method is the argument. An audit that says how it chose what to look at can be replicated or attacked on its merits; a review that says we found no wrongdoing cannot be checked at all - and the difference is the sampling."
    ],
    "notes": [],
    "example": "\"The **audit** sampled forty contracts, published the sampling method, and the finding survived three attempts to discredit it because the method was in the appendix.\"",
    "cite": {
      "label": "Wikipedia · Audit",
      "url": "https://en.wikipedia.org/wiki/Audit"
    },
    "summary": "The independent examination: an office with a statutory right to the records, a sampling method it publishes, and a report that goes to the body it...",
    "og": "/og/remedy/the-audit.png?v=a00fd674",
    "definition": "The independent examination: an office with a statutory right to the records, a sampling method it publishes, and a report that goes to the body it examined and to the public at the same time.",
    "confusedWith": [
      {
        "term": "The public count",
        "slug": "the-public-count",
        "tell": "The count is watched while it happens; the audit checks it afterwards, on a sample.",
        "path": "/remedies/the-public-count/",
        "kind": "remedy"
      }
    ],
    "related": [
      {
        "term": "The auditor",
        "slug": "the-auditor",
        "path": "/keystones/the-auditor/",
        "kind": "keystone"
      },
      {
        "term": "Records request",
        "slug": "records-request",
        "path": "/remedies/records-request/",
        "kind": "remedy"
      },
      {
        "term": "The written reason",
        "slug": "the-written-reason",
        "path": "/remedies/the-written-reason/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Frankincense",
        "slug": "frankincense",
        "path": "/buffs/frankincense/",
        "kind": "buff"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Patriotainment",
        "slug": "patriotainment",
        "path": "/habitats/patriotainment/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Flood the zone",
        "slug": "flood-the-zone",
        "path": "/moves/flood-the-zone/",
        "kind": "move"
      }
    ],
    "backlinks": [
      {
        "rel": "practises",
        "label": "Practised by",
        "term": "The auditor",
        "slug": "the-auditor",
        "path": "/keystones/the-auditor/",
        "kind": "keystone"
      },
      {
        "rel": "practises",
        "label": "Practised by",
        "term": "The statistician",
        "slug": "the-statistician",
        "path": "/keystones/the-statistician/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "Random draw",
    "slug": "random-draw",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/random-draw.json",
    "path": "/remedies/random-draw/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˈræn.dəm drɔː/",
    "position": 17,
    "sort": {
      "impact": 3,
      "abuse": 1,
      "blowback": 2
    },
    "etymology": "English: assignment by lot - the oldest anti-corruption technology in the book, older than the book.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Takes the choice of judge, panel, or jury out of the hands of the party who benefits from it."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "A docket that is less convenient, and a schedule nobody can optimise."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The carve-out for complex cases, which is where the shopping goes to live."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "A published assignment rule",
          "No exceptions in the filing",
          "A docket you cannot predict from outside"
        ]
      }
    ],
    "voice": "Takes the choice of judge, panel, or jury out of the hands of the party who benefits from it.",
    "senses": [
      "Assignment by lot: cases, judges, panels, and sometimes citizens are drawn rather than chosen. It is the same principle as the jury, and it works by making the choice uninteresting.",
      "It works because randomness removes the negotiation. Any assignment system that can be gamed will be gamed, so the fix is not a better rule about who chooses - it is the removal of the choice, which is also why the carve-outs matter more than the rule."
    ],
    "notes": [],
    "example": "\"The division was redrawn to assign cases by **random draw**, and the filing that had gone to one courthouse for six years started going to nine.\"",
    "cite": {
      "label": "Wikipedia · Sortition",
      "url": "https://en.wikipedia.org/wiki/Sortition"
    },
    "summary": "Assignment by lot: cases, judges, panels, and sometimes citizens are drawn rather than chosen. It is the same principle as the jury, and it works...",
    "og": "/og/remedy/random-draw.png?v=b79b3236",
    "definition": "Assignment by lot: cases, judges, panels, and sometimes citizens are drawn rather than chosen. It is the same principle as the jury, and it works by making the choice uninteresting.",
    "confusedWith": [
      {
        "term": "Judge shopping",
        "slug": "judge-shopping",
        "tell": "Judge shopping chooses the courtroom; the random draw removes the choice that made the courtroom worth choosing.",
        "path": "/abilities/judge-shopping/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "The clerk",
        "slug": "the-clerk",
        "path": "/keystones/the-clerk/",
        "kind": "keystone"
      },
      {
        "term": "Fee shift",
        "slug": "fee-shift",
        "path": "/remedies/fee-shift/",
        "kind": "remedy"
      },
      {
        "term": "The audit",
        "slug": "the-audit",
        "path": "/remedies/the-audit/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Judge shopping",
        "slug": "judge-shopping",
        "path": "/abilities/judge-shopping/",
        "kind": "ability"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "Fee shift",
    "slug": "fee-shift",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/fee-shift.json",
    "path": "/remedies/fee-shift/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/fiː ʃɪft/",
    "position": 18,
    "sort": {
      "impact": 4,
      "abuse": 1,
      "blowback": 2
    },
    "etymology": "English: cost-shifting - moving the bill for a lawsuit onto the party who brought it.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Moves the bill for a bad suit onto the party who filed it."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "A statute, a motion, and a judge willing to find that the suit was brought to chill."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The fee award that arrives two years late, by which time the article was never written."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "A stay that stops discovery while the motion is heard",
          "A fee award that is actually collected",
          "A plaintiff who stops filing"
        ]
      }
    ],
    "voice": "Moves the bill for a bad suit onto the party who filed it.",
    "senses": [
      "The anti-SLAPP mechanism: a special motion to dismiss early, a stay on discovery while it is decided, and costs awarded to the defendant if the suit was brought to silence them.",
      "It works because it changes the arithmetic before the harm is done. The SLAPP's business model is that defending is expensive, so the remedy is not a bigger verdict at the end - it is a smaller bill at the start."
    ],
    "notes": [],
    "example": "\"The **fee shift** turned a two-year defence into a nine-week motion, and the second letter from the same lawyer never arrived.\"",
    "cite": {
      "label": "Wikipedia · Fee shifting",
      "url": "https://en.wikipedia.org/wiki/Fee_shifting"
    },
    "summary": "The anti-SLAPP mechanism: a special motion to dismiss early, a stay on discovery while it is decided, and costs awarded to the defendant if...",
    "og": "/og/remedy/fee-shift.png?v=a5778e9e",
    "definition": "The anti-SLAPP mechanism: a special motion to dismiss early, a stay on discovery while it is decided, and costs awarded to the defendant if the suit was brought to silence them.",
    "confusedWith": [
      {
        "term": "SLAPP",
        "slug": "slapp",
        "tell": "The SLAPP prices speech in billable hours; the fee shift sends the invoice back to the sender.",
        "path": "/abilities/slapp/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "The audit",
        "slug": "the-audit",
        "path": "/remedies/the-audit/",
        "kind": "remedy"
      },
      {
        "term": "Random draw",
        "slug": "random-draw",
        "path": "/remedies/random-draw/",
        "kind": "remedy"
      },
      {
        "term": "The public count",
        "slug": "the-public-count",
        "path": "/remedies/the-public-count/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "SLAPP",
        "slug": "slapp",
        "path": "/abilities/slapp/",
        "kind": "ability"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "Sunset clause",
    "slug": "sunset-clause",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/sunset-clause.json",
    "path": "/remedies/sunset-clause/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˈsʌn.set klɔːz/",
    "position": 19,
    "sort": {
      "impact": 4,
      "abuse": 1,
      "blowback": 3
    },
    "etymology": "English: the provision that lets a power expire unless somebody votes to keep it, named for the hour it ends.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Gives a power a date, so that keeping it becomes a decision somebody has to make in public."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "The reauthorisation fight, every time, including the ones you lose."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The routine extension, and the emergency that is renewed so often it becomes furniture."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "A date in the statute",
          "A report due before the date",
          "A vote that could actually fail"
        ]
      }
    ],
    "voice": "Gives a power a date, so that keeping it becomes a decision somebody has to make in public.",
    "senses": [
      "The provision that ends a power unless a body votes to renew it: a statutory expiry with a review attached, so that permanence has to be asked for out loud.",
      "It works because a deadline creates a moment. A standing power is invisible; a power that expires generates a hearing, a report, and a vote - and even a routine renewal leaves a record of who voted for it, which is the thing a standing power never has to produce."
    ],
    "notes": [],
    "example": "\"The authority had been renewed eleven times, but the **sunset clause** meant every renewal had a hearing, and the eleventh was the one where somebody read the reports aloud.\"",
    "cite": {
      "label": "Wikipedia · Sunset provision",
      "url": "https://en.wikipedia.org/wiki/Sunset_provision"
    },
    "summary": "The provision that ends a power unless a body votes to renew it: a statutory expiry with a review attached, so that permanence has to be asked...",
    "og": "/og/remedy/sunset-clause.png?v=082b4015",
    "definition": "The provision that ends a power unless a body votes to renew it: a statutory expiry with a review attached, so that permanence has to be asked for out loud.",
    "confusedWith": [
      {
        "term": "Crisisglow",
        "slug": "crisisglow",
        "tell": "The crisisglow makes the emergency look permanent; the sunset clause makes permanence look like a decision.",
        "path": "/buffs/crisisglow/",
        "kind": "buff"
      }
    ],
    "related": [
      {
        "term": "The audit",
        "slug": "the-audit",
        "path": "/remedies/the-audit/",
        "kind": "remedy"
      },
      {
        "term": "The written reason",
        "slug": "the-written-reason",
        "path": "/remedies/the-written-reason/",
        "kind": "remedy"
      },
      {
        "term": "The public count",
        "slug": "the-public-count",
        "path": "/remedies/the-public-count/",
        "kind": "remedy"
      },
      {
        "term": "The withdrawal clause",
        "slug": "the-withdrawal-clause",
        "path": "/remedies/the-withdrawal-clause/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Crisisglow",
        "slug": "crisisglow",
        "path": "/buffs/crisisglow/",
        "kind": "buff"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Forever war",
        "slug": "forever-war",
        "path": "/abilities/forever-war/",
        "kind": "ability"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Grandfather clause",
        "slug": "grandfather-clause",
        "path": "/abilities/grandfather-clause/",
        "kind": "ability"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "The ombudsman",
    "slug": "the-ombudsman",
    "kind": "keystone",
    "kindLabel": "Keystone",
    "source": "data/entries/keystones/the-ombudsman.json",
    "path": "/keystones/the-ombudsman/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˈɒm.bʊdz.mən/",
    "position": 20,
    "sort": {
      "impact": 4,
      "abuse": 2,
      "blowback": 3
    },
    "etymology": "Swedish, 1809: the office the Riksdag invented so a citizen could complain about the state to somebody with the power to read the file.",
    "identification": [
      {
        "key": "office",
        "label": "Office",
        "type": "text",
        "value": "The complaint, the file, and the duty to answer in writing."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Tell me what happened, in order.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Reads the file the department hoped nobody would read",
          "Answers the complainant, not just the department",
          "Publishes the case with the name removed"
        ]
      },
      {
        "key": "keystone",
        "label": "Keystone",
        "type": "text",
        "value": "Without the office, a complaint has nowhere to go but the feed, where it becomes a story instead of a case. The comment section is what an institution gets when it refuses to build one of these."
      }
    ],
    "voice": "\"Tell me what happened, in order.\"",
    "senses": [
      "The independent official who takes complaints about an institution and has standing to demand its records, interview its staff, and say publicly what went wrong. The office is old, cheap and structurally boring, which is most of why it works.",
      "It works because it gives a grievance a destination short of a lawsuit. Most people who have been treated badly do not want damages; they want somebody with authority to read the file and admit what it says - and an institution that offers nothing else will be discussed in public instead."
    ],
    "notes": [],
    "example": "\"The **ombudsman** read the refusal letter, found the assessment it had relied on, and published the four sentences the department had left out of its own summary.\"",
    "cite": {
      "label": "Wikipedia · Ombudsman",
      "url": "https://en.wikipedia.org/wiki/Ombudsman"
    },
    "summary": "The independent official who takes complaints about an institution and has standing to demand its records, interview its staff, and say publicly...",
    "og": "/og/keystone/the-ombudsman.png?v=0d08bc29",
    "definition": "The independent official who takes complaints about an institution and has standing to demand its records, interview its staff, and say publicly what went wrong. The office is old, cheap and structurally boring, which is most of why it works.",
    "confusedWith": [
      {
        "term": "The caseworker",
        "slug": "the-caseworker",
        "tell": "The caseworker decides the case; the ombudsman investigates the decision.",
        "path": "/keystones/the-caseworker/",
        "kind": "keystone"
      }
    ],
    "related": [
      {
        "term": "The written reason",
        "slug": "the-written-reason",
        "path": "/remedies/the-written-reason/",
        "kind": "remedy"
      },
      {
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Comment section",
        "slug": "comment-section",
        "path": "/habitats/comment-section/",
        "kind": "habitat"
      },
      {
        "rel": "practises",
        "label": "Practises",
        "term": "The written reason",
        "slug": "the-written-reason",
        "path": "/remedies/the-written-reason/",
        "kind": "remedy"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "The public defender",
    "slug": "the-public-defender",
    "kind": "keystone",
    "kindLabel": "Keystone",
    "source": "data/entries/keystones/the-public-defender.json",
    "path": "/keystones/the-public-defender/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˌpʌb.lɪk dɪˈfen.də/",
    "position": 21,
    "sort": {
      "impact": 5,
      "abuse": 1,
      "blowback": 3
    },
    "etymology": "English: counsel paid by the state to defend people who cannot pay for counsel - a right that exists because a trial without a defence is a formality.",
    "identification": [
      {
        "key": "office",
        "label": "Office",
        "type": "text",
        "value": "The case file, the bail hearing, and the hour before the arraignment."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Don't talk to anyone until I get there.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Knows the docket better than the prosecutor does",
          "Asks for the bail hearing nobody scheduled",
          "Says 'we will take it to trial' and means it"
        ]
      },
      {
        "key": "keystone",
        "label": "Keystone",
        "type": "text",
        "value": "Without counsel the right to a defence is a form, and every claim about the system being fair is unfalsifiable. The Dramagogue needs an undefended defendant to make a case sound like a verdict."
      }
    ],
    "voice": "\"Don't talk to anyone until I get there.\"",
    "senses": [
      "The lawyer appointed to defend people who cannot afford one: the arraignment, the bail application, the plea, the trial. The caseload is the whole story - a defender carrying two hundred files cannot investigate any of them.",
      "It works because the state has to prove its case to somebody whose job is to make it try. A defence that is funded, resourced and allowed to investigate is the difference between a plea bargain and a verdict."
    ],
    "notes": [],
    "example": "\"The **public defender** had the file for eleven minutes, asked for the body-camera footage, and the charge was withdrawn before the second hearing.\"",
    "cite": {
      "label": "Wikipedia · Public defender",
      "url": "https://en.wikipedia.org/wiki/Public_defender"
    },
    "summary": "The lawyer appointed to defend people who cannot afford one: the arraignment, the bail application, the plea, the trial. The caseload is the whole...",
    "og": "/og/keystone/the-public-defender.png?v=c0310056",
    "definition": "The lawyer appointed to defend people who cannot afford one: the arraignment, the bail application, the plea, the trial. The caseload is the whole story - a defender carrying two hundred files cannot investigate any of them.",
    "confusedWith": [
      {
        "term": "The juror",
        "slug": "the-juror",
        "tell": "The defender argues the case; the juror decides it, and neither can do the other's job.",
        "path": "/keystones/the-juror/",
        "kind": "keystone"
      }
    ],
    "related": [
      {
        "term": "Dramagogue",
        "slug": "dramagogue",
        "path": "/species/dramagogue/",
        "kind": "species"
      },
      {
        "term": "Cross-examination",
        "slug": "cross-examination",
        "path": "/remedies/cross-examination/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Dramagogue",
        "slug": "dramagogue",
        "path": "/species/dramagogue/",
        "kind": "species"
      },
      {
        "rel": "practises",
        "label": "Practises",
        "term": "Cross-examination",
        "slug": "cross-examination",
        "path": "/remedies/cross-examination/",
        "kind": "remedy"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Qualified immunity",
        "slug": "qualified-immunity",
        "path": "/abilities/qualified-immunity/",
        "kind": "ability"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "The translator",
    "slug": "the-translator",
    "kind": "keystone",
    "kindLabel": "Keystone",
    "source": "data/entries/keystones/the-translator.json",
    "path": "/keystones/the-translator/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/trænzˈleɪ.tə/",
    "position": 22,
    "sort": {
      "impact": 4,
      "abuse": 1,
      "blowback": 2
    },
    "etymology": "From the Latin transferre, to carry across - in public administration, the trade of carrying a rule across the gap between the office and the person it governs.",
    "identification": [
      {
        "key": "office",
        "label": "Office",
        "type": "text",
        "value": "The plain sentence, the rewritten form, and the difference between a notice and a notice nobody can read."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Say that again, without the acronym.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Rewrites the form, not the rule",
          "Tests the wording on the person it is for",
          "Keeps the meaning when the words change"
        ]
      },
      {
        "key": "keystone",
        "label": "Keystone",
        "type": "text",
        "value": "Without plain language, a right that exists on paper is a right only the literate can use, which is the quietest way to keep a franchise small. Jargon is not an accident of drafting; it is a filter."
      }
    ],
    "voice": "\"Say that again, without the acronym.\"",
    "senses": [
      "The person who carries a rule across the gap between the institution and the public: the plain-language rewrite, the translated form, the notice that says what happens next instead of citing the section that says it.",
      "It works because comprehension is a distribution problem. A rule that only a lawyer can parse has not been published, it has been filed - and the test of a notice is not whether it is accurate but whether the person holding it knows what to do on Monday."
    ],
    "notes": [],
    "example": "\"The form had been rewritten by the **translator**, and the number of people who missed the deadline because they could not tell it was a deadline fell by half.\"",
    "cite": {
      "label": "Wikipedia · Translation",
      "url": "https://en.wikipedia.org/wiki/Translation"
    },
    "summary": "The person who carries a rule across the gap between the institution and the public: the plain-language rewrite, the translated form, the notice...",
    "og": "/og/keystone/the-translator.png?v=8c536b9f",
    "definition": "The person who carries a rule across the gap between the institution and the public: the plain-language rewrite, the translated form, the notice that says what happens next instead of citing the section that says it.",
    "confusedWith": [
      {
        "term": "The librarian",
        "slug": "the-librarian",
        "tell": "The librarian finds the source; the translator makes it usable by somebody who did not write it.",
        "path": "/keystones/the-librarian/",
        "kind": "keystone"
      }
    ],
    "related": [
      {
        "term": "Trust-Me-Brofessor",
        "slug": "trust-me-brofessor",
        "path": "/species/trust-me-brofessor/",
        "kind": "species"
      },
      {
        "term": "The written reason",
        "slug": "the-written-reason",
        "path": "/remedies/the-written-reason/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Trust-Me-Brofessor",
        "slug": "trust-me-brofessor",
        "path": "/species/trust-me-brofessor/",
        "kind": "species"
      },
      {
        "rel": "practises",
        "label": "Practises",
        "term": "The written reason",
        "slug": "the-written-reason",
        "path": "/remedies/the-written-reason/",
        "kind": "remedy"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Freeclaimant",
        "slug": "freeclaimant",
        "path": "/species/freeclaimant/",
        "kind": "species"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "The juror",
    "slug": "the-juror",
    "kind": "keystone",
    "kindLabel": "Keystone",
    "source": "data/entries/keystones/the-juror.json",
    "path": "/keystones/the-juror/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˈdʒʊə.rə/",
    "position": 23,
    "sort": {
      "impact": 5,
      "abuse": 2,
      "blowback": 2
    },
    "etymology": "From the Latin iurare, to swear - twelve people who did not ask for the job, sworn to decide on the evidence and nothing else.",
    "identification": [
      {
        "key": "office",
        "label": "Office",
        "type": "text",
        "value": "The instruction, the deliberation, and the requirement that twelve people agree."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Show us the document.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Asks the question the lawyers avoided",
          "Reads the instruction twice",
          "Refuses to vote before the evidence is on the table"
        ]
      },
      {
        "key": "keystone",
        "label": "Keystone",
        "type": "text",
        "value": "Without the jury the trial is a negotiation between professionals and the Gallopologist's clock decides. Deliberation is the one format where the volume of claims buys nothing, because everybody in the room has the same amount of time."
      }
    ],
    "voice": "\"Show us the document.\"",
    "senses": [
      "The citizen pulled into the process for a fortnight: sworn, instructed, and shut in a room with eleven strangers until they agree on what happened. It is the only public duty that requires a person to weigh evidence rather than repeat a conclusion.",
      "It works because a verdict has to be unanimous and is explained to nobody. The requirement forces the argument to continue past the point where a broadcast would have moved on - and the instruction, read aloud, is the closest thing the system has to a published standard of proof."
    ],
    "notes": [],
    "example": "\"The **juror** asked for the transcript of the first interview, and the answer that had been quoted all week turned out to be a sentence about somebody else.\"",
    "cite": {
      "label": "Wikipedia · Jury",
      "url": "https://en.wikipedia.org/wiki/Jury"
    },
    "summary": "The citizen pulled into the process for a fortnight: sworn, instructed, and shut in a room with eleven strangers until they agree on what happened....",
    "og": "/og/keystone/the-juror.png?v=e0a209d6",
    "definition": "The citizen pulled into the process for a fortnight: sworn, instructed, and shut in a room with eleven strangers until they agree on what happened. It is the only public duty that requires a person to weigh evidence rather than repeat a conclusion.",
    "confusedWith": [
      {
        "term": "The auditor",
        "slug": "the-auditor",
        "tell": "The juror decides one case on the evidence; the auditor examines many on a sample.",
        "path": "/keystones/the-auditor/",
        "kind": "keystone"
      }
    ],
    "related": [
      {
        "term": "Gallopologist",
        "slug": "gallopologist",
        "path": "/species/gallopologist/",
        "kind": "species"
      },
      {
        "term": "The steelman",
        "slug": "the-steelman",
        "path": "/remedies/the-steelman/",
        "kind": "remedy"
      },
      {
        "term": "The public defender",
        "slug": "the-public-defender",
        "path": "/keystones/the-public-defender/",
        "kind": "keystone"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Gallopologist",
        "slug": "gallopologist",
        "path": "/species/gallopologist/",
        "kind": "species"
      },
      {
        "rel": "practises",
        "label": "Practises",
        "term": "The steelman",
        "slug": "the-steelman",
        "path": "/remedies/the-steelman/",
        "kind": "remedy"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Perp walk",
        "slug": "perp-walk",
        "path": "/habitats/perp-walk/",
        "kind": "habitat"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "The statistician",
    "slug": "the-statistician",
    "kind": "keystone",
    "kindLabel": "Keystone",
    "source": "data/entries/keystones/the-statistician.json",
    "path": "/keystones/the-statistician/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˌstæt.ɪˈstɪʃ.ən/",
    "position": 24,
    "sort": {
      "impact": 4,
      "abuse": 2,
      "blowback": 2
    },
    "etymology": "From the German Statistik, the science of the state - the discipline invented to describe a population that could not be counted by hand.",
    "identification": [
      {
        "key": "office",
        "label": "Office",
        "type": "text",
        "value": "The denominator, the sampling frame, and the caveat printed next to the number."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Out of how many?\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Publishes the method before the figure",
          "States the margin without being asked",
          "Corrects the series when the frame was wrong"
        ]
      },
      {
        "key": "keystone",
        "label": "Keystone",
        "type": "text",
        "value": "Without the office there is no denominator, and a panic about a number nobody can size is unanswerable by argument. The Xenophobricator is not defeated by a feeling; it is defeated by a rate per hundred thousand."
      }
    ],
    "voice": "\"Out of how many?\"",
    "senses": [
      "The official who produces the count: the census, the labour survey, the crime series, the hospital waiting list. The job is not to have an opinion about the number; it is to publish how the number was made so that anyone can argue with the method.",
      "It works because a rate is checkable and an anecdote is not. The moment a claim acquires a denominator it can be tested, replicated or refuted - which is why the first move against an unwelcome figure is always to attack the sample rather than the arithmetic."
    ],
    "notes": [],
    "example": "\"The **statistician** put the local figure next to the national rate, and the emergency that had dominated three council meetings turned out to be a rounding error in a series that had been falling for a decade.\"",
    "cite": {
      "label": "Wikipedia · Statistician",
      "url": "https://en.wikipedia.org/wiki/Statistician"
    },
    "summary": "The official who produces the count: the census, the labour survey, the crime series, the hospital waiting list. The job is not to have an opinion...",
    "og": "/og/keystone/the-statistician.png?v=090d008f",
    "definition": "The official who produces the count: the census, the labour survey, the crime series, the hospital waiting list. The job is not to have an opinion about the number; it is to publish how the number was made so that anyone can argue with the method.",
    "confusedWith": [
      {
        "term": "The auditor",
        "slug": "the-auditor",
        "tell": "The auditor checks the books; the statistician checks the number everybody is quoting from them.",
        "path": "/keystones/the-auditor/",
        "kind": "keystone"
      }
    ],
    "related": [
      {
        "term": "Xenophobricator",
        "slug": "xenophobricator",
        "path": "/species/xenophobricator/",
        "kind": "species"
      },
      {
        "term": "The audit",
        "slug": "the-audit",
        "path": "/remedies/the-audit/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Xenophobricator",
        "slug": "xenophobricator",
        "path": "/species/xenophobricator/",
        "kind": "species"
      },
      {
        "rel": "practises",
        "label": "Practises",
        "term": "The audit",
        "slug": "the-audit",
        "path": "/remedies/the-audit/",
        "kind": "remedy"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Push poll",
        "slug": "push-poll",
        "path": "/moves/push-poll/",
        "kind": "move"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Climate hoax",
        "slug": "climate-hoax",
        "path": "/abilities/climate-hoax/",
        "kind": "ability"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Convention bounce",
        "slug": "convention-bounce",
        "path": "/buffs/convention-bounce/",
        "kind": "buff"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "Recusal",
    "slug": "recusal",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/recusal.json",
    "path": "/remedies/recusal/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/rɪˈkjuː.zəl/",
    "position": 26,
    "sort": {
      "impact": 4,
      "abuse": 1,
      "blowback": 2
    },
    "etymology": "From the Latin recusare, to refuse - the judge who declines the case because the case is, in some way, theirs.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Removes the decider from the decision where they have an interest, and puts the reason for stepping back on the record."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "The appearance of guilt, the delay, and the loss of the one person who knows the file."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The recusal announced and quietly reversed, and the modified participation that keeps the vote without the title."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "A written reason for stepping back",
          "A substitute who actually decides",
          "No contact with the parties while it is pending"
        ]
      }
    ],
    "voice": "Removes the decider from the decision where they have an interest, and puts the reason for stepping back on the record.",
    "senses": [
      "The rule that a person with a financial interest, a family tie, or a prior role in the matter steps out of it - and says so in writing, so the step is checkable rather than gallant.",
      "It works because influence is cheapest when it is invisible. A gift, a friendship or a former employer does not have to change a decision in order to change how the decision looks; recusal removes the question instead of answering it, which is the point."
    ],
    "notes": [],
    "example": "\"The **recusal** was filed on a Friday, the substitute read the record cold, and the contract drafted for one signature went out to tender.\"",
    "cite": {
      "label": "Wikipedia · Recusal",
      "url": "https://en.wikipedia.org/wiki/Recusal"
    },
    "summary": "The rule that a person with a financial interest, a family tie, or a prior role in the matter steps out of it - and says so in writing, so the step...",
    "og": "/og/remedy/recusal.png?v=eed177da",
    "definition": "The rule that a person with a financial interest, a family tie, or a prior role in the matter steps out of it - and says so in writing, so the step is checkable rather than gallant.",
    "confusedWith": [
      {
        "term": "Access",
        "slug": "access",
        "tell": "Access buys the meeting; recusal takes the decider out of it.",
        "path": "/buffs/access/",
        "kind": "buff"
      }
    ],
    "related": [
      {
        "term": "The written reason",
        "slug": "the-written-reason",
        "path": "/remedies/the-written-reason/",
        "kind": "remedy"
      },
      {
        "term": "Random draw",
        "slug": "random-draw",
        "path": "/remedies/random-draw/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Access",
        "slug": "access",
        "path": "/buffs/access/",
        "kind": "buff"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "Cross-examination",
    "slug": "cross-examination",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/cross-examination.json",
    "path": "/remedies/cross-examination/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˌkrɒs ɪɡˌzæm.ɪˈneɪ.ʃən/",
    "position": 27,
    "sort": {
      "impact": 5,
      "abuse": 2,
      "blowback": 3
    },
    "etymology": "English legal usage: the questioning of a witness by the side that did not call them - the only part of a hearing designed to find out whether the story survives contact.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Makes the claim answerable, under oath, to somebody paid to test it - and puts the answers in a transcript."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "A deposition, a transcript, and the risk that your own witness fares worse under the same treatment."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The objection sustained, and the time limit that arrives before the point does."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "A question the witness cannot dodge",
          "A transcript of the answer",
          "A claim that changes under pressure"
        ]
      }
    ],
    "voice": "Makes the claim answerable, under oath, to somebody paid to test it - and puts the answers in a transcript.",
    "senses": [
      "The questioning of a witness by the opposing side: leading questions, documents put in front of them, and the requirement that an answer be given rather than a theme restated.",
      "It works because it is the one procedure that makes a claim cost something at the moment it is made. A statement in a hearing can be a performance; the same statement under cross-examination has to survive being interrupted, dated, and read back."
    ],
    "notes": [],
    "example": "\"Under **cross-examination** the witness was shown the letter he had said did not exist, and the account that had held for two years acquired a date, a recipient, and a second version.\"",
    "cite": {
      "label": "Wikipedia · Cross-examination",
      "url": "https://en.wikipedia.org/wiki/Cross-examination"
    },
    "summary": "The questioning of a witness by the opposing side: leading questions, documents put in front of them, and the requirement that an answer be given...",
    "og": "/og/remedy/cross-examination.png?v=298a261e",
    "definition": "The questioning of a witness by the opposing side: leading questions, documents put in front of them, and the requirement that an answer be given rather than a theme restated.",
    "confusedWith": [
      {
        "term": "The steelman",
        "slug": "the-steelman",
        "tell": "The steelman strengthens the other side's argument; cross-examination finds out whether it holds.",
        "path": "/remedies/the-steelman/",
        "kind": "remedy"
      }
    ],
    "related": [
      {
        "term": "Martyrholic",
        "slug": "martyrholic",
        "path": "/species/martyrholic/",
        "kind": "species"
      },
      {
        "term": "The transcript",
        "slug": "the-transcript",
        "path": "/remedies/the-transcript/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Martyrholic",
        "slug": "martyrholic",
        "path": "/species/martyrholic/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "JAQing Off",
        "slug": "jaqing-off",
        "path": "/moves/jaqing-off/",
        "kind": "move"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Good cop, bad cop",
        "slug": "good-cop-bad-cop",
        "path": "/moves/good-cop-bad-cop/",
        "kind": "move"
      }
    ],
    "backlinks": [
      {
        "rel": "practises",
        "label": "Practised by",
        "term": "The public defender",
        "slug": "the-public-defender",
        "path": "/keystones/the-public-defender/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "The stay",
    "slug": "the-stay",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/the-stay.json",
    "path": "/remedies/the-stay/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ðə steɪ/",
    "position": 28,
    "sort": {
      "impact": 4,
      "abuse": 2,
      "blowback": 3
    },
    "etymology": "From the Old French ester, to stand - the order that makes a thing stand still while it is argued about.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Stops the thing from happening while it is being argued about, and puts the status quo back where it was."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "A motion, a bond, and a judge willing to be the one who halted it."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The stay that expires quietly, and the harm ruled not irreparable because it has already happened."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "An order with a date on it",
          "A bond that makes delay expensive",
          "A status quo that actually holds"
        ]
      }
    ],
    "voice": "Stops the thing from happening while it is being argued about, and puts the status quo back where it was.",
    "senses": [
      "The order that suspends an action while a challenge is heard: a rule, an execution, a demolition, a transfer. It is the procedural equivalent of a hand on the arm, granted or refused by a judge who has to say why.",
      "It works because it changes who bears the risk of the delay. Without a stay the challenger loses by default - the thing is done before the argument is heard - so the remedy is not the ruling, it is the preservation of the possibility of one."
    ],
    "notes": [],
    "example": "\"The **stay** came through at four in the afternoon, the demolition crew stood down, and the hearing that followed was about the building instead of about the rubble.\"",
    "cite": {
      "label": "Wikipedia · Stay of proceedings",
      "url": "https://en.wikipedia.org/wiki/Stay_of_proceedings"
    },
    "summary": "The order that suspends an action while a challenge is heard: a rule, an execution, a demolition, a transfer. It is the procedural equivalent...",
    "og": "/og/remedy/the-stay.png?v=ad347879",
    "definition": "The order that suspends an action while a challenge is heard: a rule, an execution, a demolition, a transfer. It is the procedural equivalent of a hand on the arm, granted or refused by a judge who has to say why.",
    "confusedWith": [
      {
        "term": "Nightdocket",
        "slug": "nightdocket",
        "tell": "The night docket moves while nobody is watching; the stay is the thing that makes it wait until somebody is.",
        "path": "/abilities/nightdocket/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "The written reason",
        "slug": "the-written-reason",
        "path": "/remedies/the-written-reason/",
        "kind": "remedy"
      },
      {
        "term": "The audit",
        "slug": "the-audit",
        "path": "/remedies/the-audit/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Nightdocket",
        "slug": "nightdocket",
        "path": "/abilities/nightdocket/",
        "kind": "ability"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "The redistricting commission",
    "slug": "the-redistricting-commission",
    "kind": "keystone",
    "kindLabel": "Keystone",
    "source": "data/entries/keystones/the-redistricting-commission.json",
    "path": "/keystones/the-redistricting-commission/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˌriːˈdɪs.trɪk.tɪŋ kəˈmɪʃ.ən/",
    "position": 29,
    "sort": {
      "impact": 4,
      "abuse": 2,
      "blowback": 3
    },
    "etymology": "American state practice since the 1980s: the pencil moved to a body that is not standing for election under the map it draws.",
    "identification": [
      {
        "key": "office",
        "label": "Office",
        "type": "text",
        "value": "The map, the public hearing, and the requirement that the lines be drawn where the public can see them drawn."
      },
      {
        "key": "call",
        "label": "Call",
        "type": "text",
        "value": "\"Show us the map, and the criteria you drew it with.\""
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "Draws before it knows who benefits",
          "Holds the hearing in the town the first draft splits",
          "Publishes the criteria before the lines"
        ]
      },
      {
        "key": "keystone",
        "label": "Keystone",
        "type": "text",
        "value": "Without the commission the map is drawn by the people it measures, and Gerrythm is not a flaw in the drawing - it is the drawing. Independence here is not a better class of person; it is a different address for the pencil."
      }
    ],
    "voice": "\"Show us the map, and the criteria you drew it with.\"",
    "senses": [
      "The body that draws electoral districts outside the legislature: a fixed membership, published criteria, draft maps released for comment, and a final map that has to be defended against the criteria rather than against the seat count.",
      "It works because it separates the pencil from the beneficiary. A legislature drawing its own districts is answering a question about its own employment, and no amount of good faith changes what the question is - the commission's advantage is distance, not virtue."
    ],
    "notes": [],
    "example": "\"The **redistricting commission** published three drafts, took comment in the one town the first draft split in half, and the final map moved four precincts - which was enough.\"",
    "cite": {
      "label": "Wikipedia · Redistricting commission",
      "url": "https://en.wikipedia.org/wiki/Redistricting_commission"
    },
    "summary": "The body that draws electoral districts outside the legislature: a fixed membership, published criteria, draft maps released for comment...",
    "og": "/og/keystone/the-redistricting-commission.png?v=96f67c53",
    "definition": "The body that draws electoral districts outside the legislature: a fixed membership, published criteria, draft maps released for comment, and a final map that has to be defended against the criteria rather than against the seat count.",
    "confusedWith": [
      {
        "term": "The statistician",
        "slug": "the-statistician",
        "tell": "The statistician counts the population; the commission draws the districts that count it.",
        "path": "/keystones/the-statistician/",
        "kind": "keystone"
      }
    ],
    "related": [
      {
        "term": "Gerrythm",
        "slug": "gerrythm",
        "path": "/abilities/gerrythm/",
        "kind": "ability"
      },
      {
        "term": "Notice and comment",
        "slug": "notice-and-comment",
        "path": "/remedies/notice-and-comment/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Gerrythm",
        "slug": "gerrythm",
        "path": "/abilities/gerrythm/",
        "kind": "ability"
      },
      {
        "rel": "practises",
        "label": "Practises",
        "term": "Notice and comment",
        "slug": "notice-and-comment",
        "path": "/remedies/notice-and-comment/",
        "kind": "remedy"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "The carve-out",
    "slug": "the-carve-out",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/the-carve-out.json",
    "path": "/remedies/the-carve-out/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ðə ˈkɑːv.aʊt/",
    "position": 30,
    "sort": {
      "impact": 4,
      "abuse": 1,
      "blowback": 3
    },
    "etymology": "Legislative drafting: the exception cut into a general rule so that one category of case falls outside it.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Voids the silence clause for a defined category of claim, and makes the agreement unenforceable in that respect."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "A legislature willing to name the category out loud, and a plaintiff willing to be the first to test it."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The carve-out that covers the claim but not the arbitration clause that swallows it, and the category drawn so narrowly that almost nothing falls inside."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "A statute that names the claim",
          "A clause struck rather than read down",
          "A plaintiff who can afford to be the test case"
        ]
      }
    ],
    "voice": "Voids the silence clause for a defined category of claim, and makes the agreement unenforceable in that respect.",
    "senses": [
      "A statutory exception that removes a contract term's power over one kind of dispute: the silence clause that cannot be enforced in a harassment claim, the release that cannot waive a wage claim, the arbitration agreement that does not reach a civil-rights suit.",
      "It works because it changes the default without banning the contract. Nobody has to prove the NDA was coerced; the clause simply has no effect where the statute says so - which is why the drafting fight moves to the definition of the category, where it is quiet and decisive."
    ],
    "notes": [],
    "example": "\"The **carve-out** passed with a definition of harassment that excluded contractors, and the clause held for everyone the statute had not named.\"",
    "cite": {
      "label": "Wikipedia · Grandfather clause",
      "url": "https://en.wikipedia.org/wiki/Grandfather_clause"
    },
    "summary": "A statutory exception that removes a contract term's power over one kind of dispute: the silence clause that cannot be enforced...",
    "og": "/og/remedy/the-carve-out.png?v=bfb7defa",
    "definition": "A statutory exception that removes a contract term's power over one kind of dispute: the silence clause that cannot be enforced in a harassment claim, the release that cannot waive a wage claim, the arbitration agreement that does not reach a civil-rights suit.",
    "confusedWith": [
      {
        "term": "NDA",
        "slug": "nda",
        "tell": "The NDA buys silence with a contract; the carve-out voids the contract for one category of claim.",
        "path": "/abilities/nda/",
        "kind": "ability"
      }
    ],
    "related": [
      {
        "term": "Cross-examination",
        "slug": "cross-examination",
        "path": "/remedies/cross-examination/",
        "kind": "remedy"
      },
      {
        "term": "Sunset clause",
        "slug": "sunset-clause",
        "path": "/remedies/sunset-clause/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "NDA",
        "slug": "nda",
        "path": "/abilities/nda/",
        "kind": "ability"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "Notice and comment",
    "slug": "notice-and-comment",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/notice-and-comment.json",
    "path": "/remedies/notice-and-comment/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˈnəʊ.tɪs ənd ˈkɒm.ent/",
    "position": 31,
    "sort": {
      "impact": 4,
      "abuse": 2,
      "blowback": 3
    },
    "etymology": "American administrative law: the requirement that a proposed rule be published, opened to public comment, and answered before it binds anybody.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Publishes a proposed rule, opens a docket, and requires the agency to answer the comments it received before the rule can take effect."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "Sixty days, a docket to read, and a comment that engages with the text rather than the mood."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The comment period that is technically open, and the final rule identical to the draft with the comments answered in a paragraph."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "A docket number",
          "A response to comments",
          "A difference between the proposed and the final text"
        ]
      }
    ],
    "voice": "Publishes a proposed rule, opens a docket, and requires the agency to answer the comments it received before the rule can take effect.",
    "senses": [
      "The rulemaking procedure: publish the draft, take comment for a fixed period, answer what was said, then issue the rule. It is the administrative state's version of a hearing, and it governs thousands of decisions a year that no camera ever covers.",
      "It works because it creates a record before the decision instead of after it. A comment that names a flaw in the text has to be answered on the record, and an answer on the record is the thing a court can review - which is why the procedure is worth more than the consultation it resembles."
    ],
    "notes": [],
    "example": "\"The **notice and comment** docket drew nine thousand comments, four of them from people who had read the appendix, and the final rule moved the threshold they had questioned.\"",
    "cite": {
      "label": "Wikipedia · Rulemaking",
      "url": "https://en.wikipedia.org/wiki/Rulemaking"
    },
    "summary": "The rulemaking procedure: publish the draft, take comment for a fixed period, answer what was said, then issue the rule. It is the administrative...",
    "og": "/og/remedy/notice-and-comment.png?v=e5b4297e",
    "definition": "The rulemaking procedure: publish the draft, take comment for a fixed period, answer what was said, then issue the rule. It is the administrative state's version of a hearing, and it governs thousands of decisions a year that no camera ever covers.",
    "confusedWith": [
      {
        "term": "School board meeting",
        "slug": "school-board-meeting",
        "tell": "The meeting takes comment in a room; notice and comment takes it in a docket that outlives the room.",
        "path": "/habitats/school-board-meeting/",
        "kind": "habitat"
      }
    ],
    "related": [
      {
        "term": "Signaway",
        "slug": "signaway",
        "path": "/abilities/signaway/",
        "kind": "ability"
      },
      {
        "term": "The written reason",
        "slug": "the-written-reason",
        "path": "/remedies/the-written-reason/",
        "kind": "remedy"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Signaway",
        "slug": "signaway",
        "path": "/abilities/signaway/",
        "kind": "ability"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "School board meeting",
        "slug": "school-board-meeting",
        "path": "/habitats/school-board-meeting/",
        "kind": "habitat"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Angrineer",
        "slug": "angrineer",
        "path": "/species/angrineer/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Passoffist",
        "slug": "passoffist",
        "path": "/species/passoffist/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Provocrop",
        "slug": "provocrop",
        "path": "/species/provocrop/",
        "kind": "species"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Soft launch",
        "slug": "soft-launch",
        "path": "/moves/soft-launch/",
        "kind": "move"
      }
    ],
    "backlinks": [
      {
        "rel": "practises",
        "label": "Practised by",
        "term": "The redistricting commission",
        "slug": "the-redistricting-commission",
        "path": "/keystones/the-redistricting-commission/",
        "kind": "keystone"
      }
    ],
    "committedFrom": []
  },
  {
    "term": "The withdrawal clause",
    "slug": "the-withdrawal-clause",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/the-withdrawal-clause.json",
    "path": "/remedies/the-withdrawal-clause/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˈwɪð.drɔː.əl klɔːz/",
    "position": 32,
    "sort": {
      "impact": 4,
      "abuse": 2,
      "blowback": 3
    },
    "etymology": "English: the paragraph at the back of an agreement that decides how a signatory may leave it - notice, survival, and price.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Turns an exit into a scheduled act with a bill attached: notice in writing, a published list of the obligations that survive the withdrawal, and a successor agreement that names what leaving costs."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "Negotiating leverage, because a state that prices its own exit has admitted it might use it."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The clause that sets a notice period and nothing else - twelve months of waiting, then the same exit with a cleaner headline."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "A notice period with a date on it",
          "A list of obligations that survive the signature",
          "Allies who price the exit into the next agreement"
        ]
      }
    ],
    "voice": "Turns an exit into a scheduled act with a bill attached: notice in writing, a published list of the obligations that survive the withdrawal, and a successor agreement that names what leaving costs.",
    "senses": [
      "The clause that makes withdrawal a procedure rather than an announcement: a period of notice, a statement of what survives the exit, and a schedule of what the departing party still owes.",
      "It works because the benefit of an agreement is paid over decades and the cost of leaving is paid once, in a news cycle. Moving the cost into the text - a notice period the market can read, obligations that outlive the signature - makes the arbitrage visible while it is being proposed instead of after it is done."
    ],
    "notes": [],
    "example": "\"The **withdrawal clause** bought the other parties a year of notice and a list of agreements that would outlive the government that left; the announcement ran three minutes and the bill ran four years.\"",
    "cite": {
      "label": "Wikipedia · Article 50 of the Treaty on European Union",
      "url": "https://en.wikipedia.org/wiki/Article_50_of_the_Treaty_on_European_Union"
    },
    "summary": "The clause that makes withdrawal a procedure rather than an announcement: a period of notice, a statement of what survives the exit, and a schedule...",
    "og": "/og/remedy/the-withdrawal-clause.png?v=d8a7fcdf",
    "definition": "The clause that makes withdrawal a procedure rather than an announcement: a period of notice, a statement of what survives the exit, and a schedule of what the departing party still owes.",
    "confusedWith": [
      {
        "term": "Sunset clause",
        "slug": "sunset-clause",
        "tell": "The sunset clause gives a power a date; the withdrawal clause gives an exit a price, and publishes it before anyone leaves.",
        "path": "/remedies/sunset-clause/",
        "kind": "remedy"
      }
    ],
    "related": [
      {
        "term": "Breaking treaties",
        "slug": "breaking-treaties",
        "path": "/abilities/breaking-treaties/",
        "kind": "ability"
      },
      {
        "term": "Signaway",
        "slug": "signaway",
        "path": "/abilities/signaway/",
        "kind": "ability"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Breaking treaties",
        "slug": "breaking-treaties",
        "path": "/abilities/breaking-treaties/",
        "kind": "ability"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "The sponsor line",
    "slug": "the-sponsor-line",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/the-sponsor-line.json",
    "path": "/remedies/the-sponsor-line/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ˈspɒn.sə laɪn/",
    "position": 33,
    "sort": {
      "impact": 4,
      "abuse": 3,
      "blowback": 2
    },
    "etymology": "English: the sentence at the end of an advertisement that names who paid for it - in the United States, \"I'm a candidate and I approve this message.\"",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Puts the funder's name inside the advertisement, in the same medium and before the vote, at the size of the claim rather than the size of the footnote."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "A disclosure rule enforced against bodies that can afford better lawyers than the regulator can."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The disclaimer read at speed over the last half-second, and the shell company whose name is a noun with an LLC after it."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "A funder named in the ad, not after it",
          "A list published before the ballot",
          "A shell company that has to name its own shell"
        ]
      }
    ],
    "voice": "Puts the funder's name inside the advertisement, in the same medium and before the vote, at the size of the claim rather than the size of the footnote.",
    "senses": [
      "The disclosure requirement attached to political spending: whoever pays for the advertisement is named inside it, at the same moment and in the same medium as the claim.",
      "It works because anonymity is the doctrine's operating condition - an argument made by a body nobody can summon is an argument nobody can answer. The sponsor line does not cap the spending; it makes the spender answerable to the audience the spending was aimed at."
    ],
    "notes": [],
    "example": "\"**The sponsor line** ran for four seconds under a ninety-second advertisement, and the four seconds were the only part of it anybody could check.\"",
    "cite": {
      "label": "Wikipedia · Stand by Your Ad provision",
      "url": "https://en.wikipedia.org/wiki/Stand_by_Your_Ad_provision"
    },
    "summary": "The disclosure requirement attached to political spending: whoever pays for the advertisement is named inside it, at the same moment...",
    "og": "/og/remedy/the-sponsor-line.png?v=3e8bb77f",
    "definition": "The disclosure requirement attached to political spending: whoever pays for the advertisement is named inside it, at the same moment and in the same medium as the claim.",
    "confusedWith": [
      {
        "term": "Records request",
        "slug": "records-request",
        "tell": "The records request produces the document after the decision; the sponsor line puts the payer's name in front of the audience before the vote.",
        "path": "/remedies/records-request/",
        "kind": "remedy"
      }
    ],
    "related": [
      {
        "term": "Citizens United",
        "slug": "citizens-united",
        "path": "/abilities/citizens-united/",
        "kind": "ability"
      },
      {
        "term": "The second source",
        "slug": "the-second-source",
        "path": "/remedies/the-second-source/",
        "kind": "remedy"
      },
      {
        "term": "Lobbyism",
        "slug": "lobbyism",
        "path": "/abilities/lobbyism/",
        "kind": "ability"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Citizens United",
        "slug": "citizens-united",
        "path": "/abilities/citizens-united/",
        "kind": "ability"
      },
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Industry conference",
        "slug": "industry-conference",
        "path": "/habitats/industry-conference/",
        "kind": "habitat"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  },
  {
    "term": "The reserve",
    "slug": "the-reserve",
    "kind": "remedy",
    "kindLabel": "Remedy",
    "source": "data/entries/remedies/the-reserve.json",
    "path": "/remedies/the-reserve/",
    "chapter": "keystones",
    "chapterRoman": "VI",
    "chapterTitle": "The Keystones",
    "partOfSpeech": "noun",
    "ipa": "/ðə rɪˈzɜːv/",
    "position": 34,
    "sort": {
      "impact": 3,
      "abuse": 1,
      "blowback": 3
    },
    "etymology": "French réserve, from Latin reservare, to keep back: the stockpile held against the day a price becomes a policy.",
    "identification": [
      {
        "key": "effect",
        "label": "Effect",
        "type": "text",
        "value": "Breaks the price lever by holding the thing in stock: barrels released on a published schedule, substitutes bought before they are needed, and contracts that outlast the spot price."
      },
      {
        "key": "costs",
        "label": "Costs",
        "type": "text",
        "value": "Money parked in a warehouse, and the political price of spending it at the moment it is most useful."
      },
      {
        "key": "failure",
        "label": "Failure mode",
        "type": "text",
        "value": "The release that arrives after the price has already moved, and the reserve that becomes the market's new floor."
      },
      {
        "key": "tell",
        "label": "Tell",
        "type": "list",
        "value": [
          "A release schedule with dates on it",
          "A stock level published monthly",
          "A contract whose term is longer than the price cycle"
        ]
      }
    ],
    "voice": "Breaks the price lever by holding the thing in stock: barrels released on a published schedule, substitutes bought before they are needed, and contracts that outlast the spot price.",
    "senses": [
      "The strategic stockpile as a counter to supply leverage: a government that can put barrels, gas, or grain on the market on a schedule has made the commodity a worse weapon.",
      "It works because leverage needs scarcity to stay credible. A published reserve turns a threat into a calculation - the squeeze has to outlast the stockpile, and a stockpile is measured in months while an election is measured in weeks."
    ],
    "notes": [],
    "example": "\"**The reserve** released nine million barrels over six weeks, and the foreign minister's visit was rescheduled for the following quarter.\"",
    "cite": {
      "label": "Wikipedia · Strategic Petroleum Reserve (United States)",
      "url": "https://en.wikipedia.org/wiki/Strategic_Petroleum_Reserve_(United_States)"
    },
    "summary": "The strategic stockpile as a counter to supply leverage: a government that can put barrels, gas, or grain on the market on a schedule has made...",
    "og": "/og/remedy/the-reserve.png?v=e1bddef1",
    "definition": "The strategic stockpile as a counter to supply leverage: a government that can put barrels, gas, or grain on the market on a schedule has made the commodity a worse weapon.",
    "confusedWith": [
      {
        "term": "Sunset clause",
        "slug": "sunset-clause",
        "tell": "The sunset clause puts a date on a power; the reserve puts a quantity between the power and its price.",
        "path": "/remedies/sunset-clause/",
        "kind": "remedy"
      }
    ],
    "related": [
      {
        "term": "Oil diplomacy",
        "slug": "oil-diplomacy",
        "path": "/abilities/oil-diplomacy/",
        "kind": "ability"
      },
      {
        "term": "The statistician",
        "slug": "the-statistician",
        "path": "/keystones/the-statistician/",
        "kind": "keystone"
      },
      {
        "term": "Forever war",
        "slug": "forever-war",
        "path": "/abilities/forever-war/",
        "kind": "ability"
      }
    ],
    "edges": [
      {
        "rel": "counters",
        "label": "Counters",
        "term": "Oil diplomacy",
        "slug": "oil-diplomacy",
        "path": "/abilities/oil-diplomacy/",
        "kind": "ability"
      }
    ],
    "backlinks": [],
    "committedFrom": []
  }
]
