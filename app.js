"use strict";

/*
  Tarkov Kit Creator
  ------------------
  This is intentionally plain JavaScript so the site can be hosted on
  GitHub Pages, emailed as a folder, or opened directly from index.html.

  To add gear later:
  1. Find KIT_TABLES below.
  2. Add item("Name", cost, { note, tags, access }) to the correct slot.
  3. access can be ["trader"], ["flea"], or ["trader", "flea"].
*/

const SLOT_ORDER = [
  { key: "weapon", label: "Weapon", icon: "weapon" },
  { key: "helmet", label: "Helmet", icon: "helmet" },
  { key: "armor", label: "Body Armor", icon: "armor" },
  { key: "rig", label: "Rig", icon: "rig" },
  { key: "backpack", label: "Backpack", icon: "backpack" },
  { key: "headset", label: "Headset", icon: "headset" },
  { key: "meds", label: "Meds", icon: "meds" }
];

const ACCESS_MODES = {
  trader: {
    label: "Trader Lv. 1-2",
    copy: "Trader-only pools active",
    costFactor: 0.96,
    footnote: "Estimated trader price"
  },
  flea: {
    label: "Flea Market",
    copy: "Expanded flea pools active",
    costFactor: 1.06,
    footnote: "Estimated flea price"
  }
};

const ICONS = {
  armor: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3h8l3 3-1 14-6 2-6-2L5 6l3-3Z"/><path d="M9 4.5 12 8l3-3.5"/><path d="M9 11h6"/><path d="M10 15h4"/></svg>',
  backpack: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7V6a4 4 0 0 1 8 0v1"/><path d="M6.5 7h11L19 21H5L6.5 7Z"/><path d="M8 12h8"/><path d="M9 16h6"/></svg>',
  clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6l1 2h3v15H5V6h3l1-2Z"/><path d="M9 4v3h6V4"/><path d="M8 12h8"/><path d="M8 16h6"/></svg>',
  crosshair: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 1.8v4"/><path d="M12 18.2v4"/><path d="M1.8 12h4"/><path d="M18.2 12h4"/></svg>',
  dice: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 8.5h.01"/><path d="M15.5 8.5h.01"/><path d="M12 12h.01"/><path d="M8.5 15.5h.01"/><path d="M15.5 15.5h.01"/></svg>',
  headset: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13a8 8 0 0 1 16 0"/><path d="M4 13v4a2 2 0 0 0 2 2h2v-7H6a2 2 0 0 0-2 2Z"/><path d="M20 13v4a2 2 0 0 1-2 2h-2v-7h2a2 2 0 0 1 2 2Z"/></svg>',
  helmet: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13a8 8 0 0 1 16 0v4H4v-4Z"/><path d="M4 17h16"/><path d="M15 17v3H9v-3"/><path d="M8 12h8"/></svg>',
  inventory: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v14H4z"/><path d="M4 10h16"/><path d="M9 5v14"/><path d="M15 10v9"/></svg>',
  map: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18 3 21V6l6-3 6 3 6-3v15l-6 3-6-3Z"/><path d="M9 3v15"/><path d="M15 6v15"/></svg>',
  market: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10h14l-1 10H6L5 10Z"/><path d="M8 10V8a4 4 0 0 1 8 0v2"/><path d="M9 14h6"/></svg>',
  meds: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V5h6v2"/><path d="M12 10v7"/><path d="M8.5 13.5h7"/></svg>',
  pulse: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2-6 4 12 2-6h6"/></svg>',
  rig: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10l2 5v11H5V9l2-5Z"/><path d="M8 10h3v4H8z"/><path d="M13 10h3v4h-3z"/><path d="M8 16h8"/><path d="M9 4l3 5 3-5"/></svg>',
  signal: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17h3"/><path d="M10 17h3V9h-3v8Z"/><path d="M16 17h3V5h-3v12Z"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3"/><path d="M12 19v3"/><path d="M2 12h3"/><path d="M19 12h3"/></svg>',
  weapon: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h11l3-3h4v4h-3l-2 2H9l-2 5H4l1-5H3v-3Z"/><path d="M13 13l2 5"/><path d="M7 10v3"/></svg>'
};

const item = (name, cost, options = {}) => ({
  name,
  cost,
  note: options.note || "",
  tags: options.tags || [],
  access: options.access || ["trader", "flea"]
});

const KIT_TABLES = {
  timmy: {
    label: "Timmy Kit",
    short: "broke asf",
    tier: "Misery",
    accent: "#7d876d",
    maps: [
      { name: "Factory", reason: "Fast raids make the tiny investment hurt less.", tags: ["factory", "cheap"], score: 8 },
      { name: "Woods", reason: "Distance and stashes give low gear a real chance.", tags: ["woods", "cheap"], score: 7 },
      { name: "Customs", reason: "Scav routes and early extracts fit the low-cost gamble.", tags: ["quest", "cheap"], score: 5 }
    ],
    slots: {
      weapon: [
        item("TOZ-106 with 20/70 buckshot", 13500, { note: "The classic apology cannon.", tags: ["cheap", "factory"] }),
        item("PM pistol with one spare mag", 9200, { note: "Leg meta, spiritually.", tags: ["cheap", "light"] }),
        item("MP-18 single-shot with LPS", 21000, { note: "One clean click or one long walk home.", tags: ["cheap", "woods"] }),
        item("Scav AKS-74U with PRS", 29500, { note: "Unmodded, loud, and deeply honest.", tags: ["cheap"] })
      ],
      helmet: [item("No helmet", 0, { note: "Confidence is not included.", tags: ["cheap", "light"] }), item("Kolpak-1S riot helmet", 12000, { note: "Technically a helmet.", tags: ["cheap"] }), item("SSH-68 steel helmet", 22000, { note: "Cheap ricochet lottery.", tags: ["cheap"] })],
      armor: [item("No body armor", 0, { note: "Pockets and prayer.", tags: ["cheap", "light"] }), item("PACA soft armor", 24000, { note: "Class 2 comfort blanket.", tags: ["cheap", "light"] }), item("Damaged 3M armor", 18000, { note: "Quest item energy.", tags: ["cheap"] })],
      rig: [item("Scav vest", 9000, { note: "Enough space to regret things.", tags: ["cheap", "light"] }), item("Bank robber chest rig", 11000, { note: "Bare minimum magazine storage.", tags: ["cheap", "light"] }), item("No rig", 0, { note: "Pockets-only economy mode.", tags: ["cheap", "light"] })],
      backpack: [item("No backpack", 0, { note: "Extract with vibes.", tags: ["cheap", "light"] }), item("Sling bag", 6000, { note: "For one wrench and a dream.", tags: ["cheap", "light"] }), item("Duffle bag", 17000, { note: "Soft loot container.", tags: ["loot"] })],
      headset: [item("No headset", 0, { note: "Every footstep is a rumor.", tags: ["cheap", "light"] }), item("GSSh-01 headset", 16000, { note: "Loud enough to hear your own panic.", tags: ["cheap"] })],
      meds: [item("AI-2 medkit + army bandage", 9000, { note: "Bare survival packet.", tags: ["cheap", "light"] }), item("AI-2 + bandage + splint", 14500, { note: "Budget pain management.", tags: ["cheap"] }), item("Cheese only", 4500, { note: "Optimism in a yellow box.", tags: ["cheap", "light"] })]
    }
  },
  rat: {
    label: "Rat Kit",
    short: "silent looter",
    tier: "Low risk",
    accent: "#6f8f66",
    maps: [
      { name: "Interchange", reason: "Hidden routes, tech spawns, and backpack value.", tags: ["loot", "sneak"], score: 9 },
      { name: "Streets", reason: "Dense loot rewards quiet movement and bag space.", tags: ["loot", "sneak"], score: 9 },
      { name: "Woods", reason: "Suppressed rifles and stash lines shine outside.", tags: ["suppressed", "woods"], score: 7 }
    ],
    slots: {
      weapon: [item("Kedr-B with SP7", 62000, { note: "Suppressed close-range ankle tax.", tags: ["suppressed", "sneak", "light"] }), item("Suppressed VPO-209 with EKO", 72000, { note: "Quiet budget taps.", tags: ["suppressed", "sneak"] }), item("Mosin infantry with PU scope", 61000, { note: "Slow, cheap, scary enough.", tags: ["woods", "sneak"] }), item("Suppressed MP-153 with flechette", 84000, { note: "Doorway problem solver.", tags: ["suppressed", "factory"], access: ["flea"] })],
      helmet: [item("No helmet", 0, { note: "Sound and speed over steel.", tags: ["light", "sneak"] }), item("Boonie hat", 7000, { note: "Camouflage by attitude.", tags: ["light", "sneak"] }), item("Ratnik-BSh helmet", 36000, { note: "Cheap ricochet chance.", tags: ["budget"] })],
      armor: [item("PACA soft armor", 24000, { note: "Enough for scav insurance.", tags: ["light"] }), item("6B23-1 armor", 42000, { note: "Class 3 with low commitment.", tags: ["budget"] }), item("No body armor", 0, { note: "Maximum quiet pockets.", tags: ["light", "sneak"] }), item("Press armor", 54000, { note: "Class 3 with repair value.", tags: ["budget"], access: ["flea"] })],
      rig: [item("Umka M33-SET1", 26000, { note: "Cheap slots, decent shape.", tags: ["loot"] }), item("CSA chest rig", 23000, { note: "Lean rig for looting.", tags: ["light"] }), item("Scav vest", 9000, { note: "Bare stealth economy.", tags: ["cheap", "light"] })],
      backpack: [item("Berkut backpack", 31000, { note: "Compact, practical loot bag.", tags: ["loot"] }), item("Day Pack", 28000, { note: "Quiet profile, enough space.", tags: ["loot", "light"] }), item("Tri-Zip backpack", 69000, { note: "Rat greed enabled.", tags: ["loot"], access: ["flea"] }), item("Pilgrim tourist backpack", 76000, { note: "Huge and extremely visible.", tags: ["loot", "heavy"], access: ["flea"] })],
      headset: [item("GSSh-01 headset", 16000, { note: "Budget audio advantage.", tags: ["budget"] }), item("M32 headset", 26000, { note: "Clean enough for sneaking.", tags: ["sneak"] }), item("ComTac 2 headset", 52000, { note: "Premium rat hearing.", tags: ["sneak"], access: ["flea"] })],
      meds: [item("Salewa + painkillers + splint", 36000, { note: "Enough to leave after looting.", tags: ["budget"] }), item("AFAK + morphine", 52000, { note: "Compact and reliable.", tags: ["sneak"], access: ["flea"] }), item("Car medkit + bandage + ibuprofen", 33000, { note: "Cheap sustain.", tags: ["budget"] })]
    }
  },
  average: {
    label: "Average Kit",
    short: "budget fighter",
    tier: "Medium",
    accent: "#8da06d",
    maps: [
      { name: "Customs", reason: "Balanced fights, quests, and extract options.", tags: ["quest", "budget"], score: 9 },
      { name: "Shoreline", reason: "Mid-tier armor and rifles cover resort edges well.", tags: ["budget", "range"], score: 7 },
      { name: "Reserve", reason: "Good loot density without demanding full meta gear.", tags: ["loot", "budget"], score: 6 }
    ],
    slots: {
      weapon: [item("Lightly modded AK-74N with BT", 118000, { note: "Stable, familiar, affordable.", tags: ["budget", "range"] }), item("Budget ADAR with M855A1", 128000, { note: "Single-fire value with real ammo.", tags: ["budget", "range"] }), item("AKM with rubber pad and BP mix", 132000, { note: "Kicks hard, hits harder.", tags: ["budget"] }), item("RFB with M80", 142000, { note: "Simple 7.62 NATO punch.", tags: ["range"], access: ["flea"] })],
      helmet: [item("Ratnik-BSh helmet", 36000, { note: "Good budget ricochet value.", tags: ["budget"] }), item("LZSh light helmet", 62000, { note: "Light class 3 option.", tags: ["light"] }), item("TC-2001 helmet", 74000, { note: "Class 4 head coverage.", tags: ["budget"], access: ["flea"] })],
      armor: [item("6B23-1 class 3 armor", 42000, { note: "Budget quest workhorse.", tags: ["budget"] }), item("Kirasa-N class 3 armor", 55000, { note: "Durable enough for scav shots.", tags: ["budget"] }), item("6B13 class 4 armor", 94000, { note: "Solid mid-tier protection.", tags: ["budget"] }), item("Trooper class 4 armor", 132000, { note: "Light and repairable.", tags: ["light"], access: ["flea"] })],
      rig: [item("Azimut SS rig", 34000, { note: "Flexible slots for meds and mags.", tags: ["budget"] }), item("Triton M43-A rig", 31000, { note: "Cheap practical layout.", tags: ["budget"] }), item("TV-109 rig", 51000, { note: "Extra capacity for longer raids.", tags: ["loot"], access: ["flea"] })],
      backpack: [item("Scav backpack", 26000, { note: "Classic mid-budget bag.", tags: ["budget", "loot"] }), item("Berkut backpack", 31000, { note: "Compact, reliable loot space.", tags: ["loot"] }), item("Beta 2 backpack", 47000, { note: "More room without going huge.", tags: ["loot"], access: ["flea"] })],
      headset: [item("M32 headset", 26000, { note: "Reliable budget sound.", tags: ["budget"] }), item("Sordin headset", 48000, { note: "Clean fight audio.", tags: ["budget"], access: ["flea"] }), item("GSSh-01 headset", 16000, { note: "Cheap, loud, useful.", tags: ["cheap"] })],
      meds: [item("Salewa + CMS + painkillers", 62000, { note: "Full budget pocket setup.", tags: ["budget"] }), item("AFAK + CMS + morphine", 83000, { note: "Compact and fight-ready.", tags: ["budget"], access: ["flea"] }), item("Car medkit + splint + painkillers", 41000, { note: "Low-cost utility.", tags: ["cheap"] })]
    }
  },
  pro: {
    label: "Pro Kit",
    short: "expensive effective",
    tier: "High",
    accent: "#a7b77a",
    maps: [
      { name: "Customs", reason: "Strong enough for dorms and flexible enough for quests.", tags: ["fight", "quest"], score: 8 },
      { name: "Reserve", reason: "Armor and ammo value hold up in bunker fights.", tags: ["fight", "loot"], score: 8 },
      { name: "Lighthouse", reason: "Modded rifles and good ammo pay off at range.", tags: ["range", "loot"], score: 7 }
    ],
    slots: {
      weapon: [item("Heavily modded AK-101 with M855A1", 245000, { note: "Flat recoil, serious ammo.", tags: ["fight", "range"] }), item("Modded SR-25 with M80/M62", 286000, { note: "Reliable semi-auto pressure.", tags: ["range", "fight"], access: ["flea"] }), item("RD-704 with BP", 318000, { note: "Expensive recoil solution.", tags: ["fight"], access: ["flea"] }), item("M4A1 build with M856A1", 255000, { note: "Strong, not fully meta.", tags: ["fight"] })],
      helmet: [item("ULACH helmet", 115000, { note: "Class 4 favorite.", tags: ["fight"] }), item("TC-800 with face shield", 138000, { note: "Extra face confidence.", tags: ["fight"] }), item("Bastion with plate", 158000, { note: "High ricochet value.", tags: ["fight"], access: ["flea"] })],
      armor: [item("Korund-VM class 5 armor", 136000, { note: "Heavy but accessible.", tags: ["heavy", "fight"] }), item("Gzhel-K class 5 armor", 156000, { note: "Fragile but protective.", tags: ["fight"] }), item("Defender-2 class 5 armor", 228000, { note: "Tough class 5 plate carrier.", tags: ["heavy", "fight"], access: ["flea"] })],
      rig: [item("TV-110 plate carrier rig", 95000, { note: "Flexible, popular layout.", tags: ["fight"] }), item("AVS armored rig", 122000, { note: "Strong slot layout.", tags: ["fight", "loot"] }), item("MPPV rig", 76000, { note: "Lots of utility slots.", tags: ["loot"] })],
      backpack: [item("Tri-Zip backpack", 69000, { note: "Reliable loot room.", tags: ["loot"] }), item("Attack 2 backpack", 116000, { note: "Large but manageable.", tags: ["loot", "heavy"], access: ["flea"] }), item("Beta 2 backpack", 47000, { note: "Mid-size and tidy.", tags: ["loot"] })],
      headset: [item("ComTac 4 headset", 98000, { note: "Premium sound profile.", tags: ["fight"], access: ["flea"] }), item("Sordin headset", 48000, { note: "Reliable combat audio.", tags: ["fight"] }), item("Xcel headset", 68000, { note: "Clean step detail.", tags: ["fight"], access: ["flea"] })],
      meds: [item("AFAK + CMS + propital + hemostat", 126000, { note: "Full pro sustain.", tags: ["fight"] }), item("IFAK + Surv12 + propital + morphine", 158000, { note: "Long-raid medical stack.", tags: ["fight"], access: ["flea"] }), item("Salewa + CMS + propital + adrenaline", 112000, { note: "Strong without going wild.", tags: ["fight"] })]
    }
  },
  unstoppable: {
    label: "Unstoppable Kit",
    short: "heavy survivor",
    tier: "Very high",
    accent: "#b7b67d",
    maps: [
      { name: "Factory", reason: "Heavy helmets and class 6 armor dominate short lanes.", tags: ["heavy", "factory"], score: 9 },
      { name: "Labs", reason: "High survivability offsets expensive room-to-room fights.", tags: ["heavy", "fight"], score: 8 },
      { name: "Customs", reason: "Dorms and fortress favor armored pressure.", tags: ["heavy", "quest"], score: 7 }
    ],
    slots: {
      weapon: [item("SA-58 heavy build with M61", 422000, { note: "Loud, mean, battle rifle energy.", tags: ["heavy", "fight"], access: ["flea"] }), item("M1A SASS with M62", 386000, { note: "Controlled 7.62 NATO pressure.", tags: ["range", "fight"] }), item("RPK-16 drum build with BS", 315000, { note: "Suppressive class 5 shredder.", tags: ["heavy", "fight"] }), item("ASH-12 with PS12B", 344000, { note: "Close-range wall breaker.", tags: ["heavy", "factory"], access: ["flea"] })],
      helmet: [item("Altyn helmet with face shield", 226000, { note: "Heavy face tank.", tags: ["heavy", "factory"] }), item("Vulkan-5 helmet with face shield", 318000, { note: "Brutal protection, brutal weight.", tags: ["heavy", "factory"], access: ["flea"] }), item("Rys-T helmet with face shield", 286000, { note: "Iconic heavy protection.", tags: ["heavy", "fight"], access: ["flea"] })],
      armor: [item("Zhuk-6a class 6 armor", 324000, { note: "High protection, high repair pain.", tags: ["heavy", "fight"], access: ["flea"] }), item("6B43 Zabralo class 6 armor", 368000, { note: "The walking safe.", tags: ["heavy", "factory"] }), item("Gen4 Assault kit class 5", 246000, { note: "Heavy but durable.", tags: ["heavy", "fight"] })],
      rig: [item("AACPC plate carrier rig", 156000, { note: "Clean armored storage.", tags: ["fight"] }), item("BlackRock rig", 62000, { note: "Simple mags over armor.", tags: ["fight"] }), item("LBCR rig", 71000, { note: "Big utility grid.", tags: ["loot"] })],
      backpack: [item("Attack 2 backpack", 116000, { note: "Serious extraction space.", tags: ["loot", "heavy"] }), item("Raid backpack", 198000, { note: "Huge haul capacity.", tags: ["loot", "heavy"], access: ["flea"] }), item("Mystery Ranch Blackjack 50", 226000, { note: "Maximum long-raid greed.", tags: ["loot", "heavy"], access: ["flea"] })],
      headset: [item("No headset under heavy helmet", 0, { note: "Armor over audio.", tags: ["heavy"] }), item("ComTac 2 under compatible helmet", 52000, { note: "If the helmet allows it.", tags: ["fight"] }), item("Xcel headset under compatible helmet", 68000, { note: "Premium if available.", tags: ["fight"], access: ["flea"] })],
      meds: [item("Grizzly + Surv12 + propital + zagustin", 208000, { note: "Sustain for ugly fights.", tags: ["heavy", "fight"] }), item("AFAK + Surv12 + ETG + propital + morphine", 258000, { note: "High-end recovery stack.", tags: ["fight"], access: ["flea"] }), item("Salewa + CMS + propital + SJ6", 162000, { note: "Heavy kit mobility help.", tags: ["heavy"] })]
    }
  },
  chad: {
    label: "Chad Kit",
    short: "OP aggression",
    tier: "Absurd",
    accent: "#d1a760",
    maps: [
      { name: "Labs", reason: "Meta weapons, stims, and armor belong in the loudest rooms.", tags: ["fight", "labs"], score: 10 },
      { name: "Customs", reason: "Dorms, fortress, and boss routes reward hard pushes.", tags: ["fight", "quest"], score: 8 },
      { name: "Streets", reason: "Expensive kits cash out when loot density is massive.", tags: ["loot", "fight"], score: 7 }
    ],
    slots: {
      weapon: [item("Meta Mk47 Mutant with BP", 548000, { note: "Point, click, collect tags.", tags: ["fight"], access: ["flea"] }), item("Meta M4A1 with M995", 586000, { note: "Laser recoil and premium ammo.", tags: ["fight"], access: ["flea"] }), item("HK416A5 meta build with SSA AP", 612000, { note: "Peak recoil control.", tags: ["fight"], access: ["flea"] }), item("RD-704 meta build with MAI AP", 522000, { note: "Expensive push rifle.", tags: ["fight"], access: ["flea"] })],
      helmet: [item("Fast MT with SLAAP + mandible", 264000, { note: "Aggressive face setup.", tags: ["fight"], access: ["flea"] }), item("Team Wendy EXFIL with face shield", 238000, { note: "Clean high-end protection.", tags: ["fight"], access: ["flea"] }), item("No helmet, pure menace", 0, { note: "All aim, no fear.", tags: ["light", "fight"] })],
      armor: [item("LBT Slick class 6 plate carrier", 486000, { note: "The classic ultra-kit.", tags: ["fight", "light"], access: ["flea"] }), item("Hexgrid class 6 plate carrier", 452000, { note: "Light, expensive, terrifying.", tags: ["fight", "light"], access: ["flea"] }), item("AACPC class 5 rig", 214000, { note: "Chad-lite but still sharp.", tags: ["fight"] })],
      rig: [item("Alpha rig packed with mags", 82000, { note: "Clean combat layout.", tags: ["fight"] }), item("BlackRock rig with grenade slots", 62000, { note: "Push-friendly storage.", tags: ["fight"] }), item("Crye AVS rig", 128000, { note: "Premium magazine grid.", tags: ["fight"], access: ["flea"] })],
      backpack: [item("Mystery Ranch Blackjack 50", 226000, { note: "Haul the server home.", tags: ["loot", "heavy"], access: ["flea"] }), item("Raid backpack", 198000, { note: "Huge and fearless.", tags: ["loot", "heavy"], access: ["flea"] }), item("Attack 2 backpack", 116000, { note: "Large without total nonsense.", tags: ["loot"] })],
      headset: [item("ComTac 4 headset", 98000, { note: "Top-tier fight audio.", tags: ["fight"], access: ["flea"] }), item("Xcel headset", 68000, { note: "Sharp directional sound.", tags: ["fight"], access: ["flea"] }), item("Razor headset", 76000, { note: "Clean and aggressive.", tags: ["fight"], access: ["flea"] })],
      meds: [item("AFAK + Surv12 + ETG + propital + SJ6 + mule", 332000, { note: "Excessive combat pharmacy.", tags: ["fight", "loot"], access: ["flea"] }), item("Grizzly + Surv12 + propital + adrenaline + zagustin", 286000, { note: "Fight until the map runs out.", tags: ["fight"], access: ["flea"] }), item("AFAK + CMS + ETG + SJ6 + trimadol", 298000, { note: "Fast pushes and fast exits.", tags: ["fight", "light"], access: ["flea"] })]
    }
  },
  zero: {
    label: "Zero to Hero",
    short: "empty secure",
    tier: "Chaos",
    accent: "#b45f45",
    maps: [
      { name: "Factory", reason: "Fast contact gives pistol and melee runs immediate upside.", tags: ["factory", "cheap"], score: 9 },
      { name: "Reserve", reason: "Loose loot and scav gear can snowball quickly.", tags: ["loot", "cheap"], score: 7 },
      { name: "Streets", reason: "Dense loot lets a nothing run become something fast.", tags: ["loot", "sneak"], score: 7 }
    ],
    slots: {
      weapon: [item("MPL-50 entrenching tool only", 0, { note: "Melee only. Empty secure container.", tags: ["cheap", "light", "factory"] }), item("ER Fulcrum bayonet only", 0, { note: "Melee only. Empty secure container.", tags: ["cheap", "light"] }), item("PM pistol with one magazine", 9200, { note: "Pistol only. Empty secure container.", tags: ["cheap", "light"] })],
      helmet: [item("No helmet", 0, { note: "Nothing to lose.", tags: ["cheap", "light"] })],
      armor: [item("No body armor", 0, { note: "Every bullet is meaningful.", tags: ["cheap", "light"] })],
      rig: [item("No rig", 0, { note: "Pockets only.", tags: ["cheap", "light"] })],
      backpack: [item("No backpack", 0, { note: "First bag found is the upgrade.", tags: ["cheap", "light"] })],
      headset: [item("No headset", 0, { note: "Raw survival audio.", tags: ["cheap", "light"] })],
      meds: [item("No meds, empty secure container", 0, { note: "Zero means zero.", tags: ["cheap", "light"] })]
    }
  }
};

const state = {
  currentKey: "average",
  mode: "trader",
  rollCount: 0,
  lastRoll: null
};

const $ = (selector) => document.querySelector(selector);
const dom = {
  accessCopy: $("#access-copy"),
  accessStatus: $("#access-status"),
  breakdown: $("#breakdown"),
  buttons: $("#kit-buttons"),
  copyButton: $("#copy-button"),
  costNote: $("#cost-note"),
  costValue: $("#cost-value"),
  fleaToggle: $("#flea-toggle"),
  heroCard: $("#hero-card"),
  kitTitle: $("#kit-title"),
  mapName: $("#map-name"),
  mapReason: $("#map-reason"),
  metaRow: $("#meta-row"),
  mobilityLabel: $("#mobility-label"),
  rerollButton: $("#reroll-button"),
  riskLabel: $("#risk-label"),
  rollCount: $("#roll-count"),
  toast: $("#toast")
};

function svg(name) {
  const span = document.createElement("span");
  span.className = "svg-icon";
  span.innerHTML = ICONS[name] || ICONS.target;
  return span;
}

function hydrateIcons() {
  document.querySelectorAll("[data-icon]").forEach((node) => {
    node.appendChild(svg(node.dataset.icon));
  });
}

function randomIndex(length) {
  if (window.crypto && window.crypto.getRandomValues) {
    const values = new Uint32Array(1);
    window.crypto.getRandomValues(values);
    return values[0] % length;
  }
  return Math.floor(Math.random() * length);
}

function pick(list) {
  return list[randomIndex(list.length)];
}

function allowedItems(items) {
  const filtered = items.filter((entry) => entry.access.includes(state.mode));
  return filtered.length ? filtered : items;
}

function formatRoubles(value) {
  return `${new Intl.NumberFormat("en-US").format(value)} roubles`;
}

function createButtons() {
  Object.entries(KIT_TABLES).forEach(([key, kit]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "kit-button";
    button.dataset.key = key;
    button.style.setProperty("--accent", kit.accent);

    const icon = document.createElement("span");
    icon.className = "kit-button-icon";
    icon.appendChild(svg(key === "zero" ? "pulse" : "dice"));

    const text = document.createElement("span");
    text.innerHTML = `<strong>${kit.label}</strong><small>${kit.short}</small>`;

    const tier = document.createElement("span");
    tier.className = "tier-pill";
    tier.textContent = kit.tier;

    button.append(icon, text, tier);
    button.addEventListener("click", () => rollKit(key));
    dom.buttons.appendChild(button);
  });
}

function setActiveButton(key) {
  document.querySelectorAll(".kit-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.key === key);
  });
}

function estimateTotal(items) {
  const base = items.reduce((sum, result) => sum + result.item.cost, 0);
  return Math.round((base * ACCESS_MODES[state.mode].costFactor) / 100) * 100;
}

function allTags(items) {
  return items.flatMap((result) => result.item.tags);
}

function recommendMap(kit, items) {
  const tags = allTags(items);
  const ranked = kit.maps.map((map) => {
    let score = map.score;
    map.tags.forEach((tag) => {
      if (tags.includes(tag)) score += 4;
    });
    if (tags.includes("heavy") && map.tags.includes("factory")) score += 3;
    if (tags.includes("suppressed") && map.tags.includes("sneak")) score += 3;
    if (tags.includes("loot") && map.tags.includes("loot")) score += 2;
    return { ...map, score: score + randomIndex(3) };
  });
  return ranked.sort((a, b) => b.score - a.score)[0];
}

function riskBand(total) {
  if (total < 50000) return "Barebones";
  if (total < 175000) return "Budget";
  if (total < 450000) return "Serious";
  if (total < 950000) return "High Risk";
  return "Millionaire";
}

function mobility(items) {
  const tags = allTags(items);
  const heavy = tags.filter((tag) => tag === "heavy").length;
  const light = tags.filter((tag) => tag === "light").length;
  if (heavy >= 3) return "Heavy";
  if (light >= 3) return "Light";
  if (heavy >= 1) return "Medium";
  return "Balanced";
}

function rollKit(key = state.currentKey) {
  const kit = KIT_TABLES[key];
  state.currentKey = key;
  state.rollCount += 1;

  const items = SLOT_ORDER.map((slot) => ({
    slot,
    item: pick(allowedItems(kit.slots[slot.key]))
  }));

  const total = estimateTotal(items);
  const map = recommendMap(kit, items);
  state.lastRoll = { key, kit, items, total, map, mode: state.mode };
  renderRoll(state.lastRoll);
}

function renderRoll(result) {
  setActiveButton(result.key);
  dom.heroCard.style.setProperty("--accent", result.kit.accent);
  dom.kitTitle.textContent = result.kit.label;
  dom.rollCount.textContent = String(state.rollCount).padStart(3, "0");
  dom.costValue.textContent = formatRoubles(result.total);
  dom.costNote.textContent = ACCESS_MODES[state.mode].footnote;
  dom.riskLabel.textContent = riskBand(result.total);
  dom.mobilityLabel.textContent = mobility(result.items);
  dom.mapName.textContent = result.map.name;
  dom.mapReason.textContent = result.map.reason;

  renderMeta(result);
  renderBreakdown(result.items);
}

function renderMeta(result) {
  dom.metaRow.replaceChildren();
  [
    { icon: "signal", text: ACCESS_MODES[result.mode].label },
    { icon: "pulse", text: riskBand(result.total) },
    { icon: "map", text: result.map.name }
  ].forEach((meta) => {
    const chip = document.createElement("span");
    chip.className = "meta-chip";
    chip.append(svg(meta.icon), document.createTextNode(meta.text));
    dom.metaRow.appendChild(chip);
  });
}

function renderBreakdown(items) {
  const fragment = document.createDocumentFragment();
  dom.breakdown.replaceChildren();

  items.forEach(({ slot, item: selected }) => {
    const card = document.createElement("article");
    card.className = "item-card";

    const label = document.createElement("div");
    label.className = "slot-label";
    label.append(document.createTextNode(slot.label), svg(slot.icon));

    const body = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = selected.name;
    const note = document.createElement("p");
    note.textContent = selected.note || "No extra notes.";
    body.append(title, note);

    const price = document.createElement("span");
    price.className = "item-price";
    price.append(svg("market"), document.createTextNode(formatRoubles(selected.cost)));

    card.append(label, body, price);
    fragment.appendChild(card);
  });

  dom.breakdown.appendChild(fragment);
}

function rollAsText(result) {
  const lines = [
    `Tarkov Kit Creator - ${result.kit.label}`,
    `Access: ${ACCESS_MODES[result.mode].label}`,
    "",
    "Kit Breakdown:"
  ];

  result.items.forEach(({ slot, item: selected }) => {
    lines.push(`${slot.label}: ${selected.name}`);
  });

  lines.push("");
  lines.push(`Rouble Cost: ${formatRoubles(result.total)}`);
  lines.push(`Map Recommendation: ${result.map.name} - ${result.map.reason}`);
  return lines.join("\n");
}

async function copyCurrentKit() {
  if (!state.lastRoll) return;
  const text = rollAsText(state.lastRoll);

  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }

  showToast("Kit copied for Discord.");
}

let toastTimer = 0;
function showToast(message) {
  clearTimeout(toastTimer);
  dom.toast.textContent = message;
  dom.toast.classList.add("is-visible");
  toastTimer = setTimeout(() => dom.toast.classList.remove("is-visible"), 2200);
}

function syncAccess() {
  state.mode = dom.fleaToggle.checked ? "flea" : "trader";
  const mode = ACCESS_MODES[state.mode];
  dom.accessStatus.textContent = mode.label;
  dom.accessCopy.textContent = mode.copy;
}

function bindEvents() {
  dom.fleaToggle.addEventListener("change", () => {
    syncAccess();
    rollKit(state.currentKey);
  });
  dom.rerollButton.addEventListener("click", () => rollKit(state.currentKey));
  dom.copyButton.addEventListener("click", copyCurrentKit);
}

function init() {
  hydrateIcons();
  createButtons();
  bindEvents();
  syncAccess();
  rollKit(state.currentKey);
}

init();
