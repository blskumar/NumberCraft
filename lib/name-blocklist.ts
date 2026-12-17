// Compact blocklist for display-name moderation (see lib/name-moderation.ts).
// Pure data, no imports: copied verbatim into functions/src/shared by
// functions/scripts/sync-shared.mjs (a lib test fails if the copies drift).
//
// Matching kinds (all matched after NFKC, lowercase, leetspeak and repeated
// character folding; list entries are normalised the same way at load):
//   SUBSTRING  also matched inside the space-stripped name ("f u c k",
//              "xxfuckxx"). Only long, distinctive words belong here.
//   PREFIX     whole token that STARTS with the word ("shithead", "porny").
//   EXACT      whole token equal to the word, plus a trailing "s" ("tits").
// Short or ambiguous words are EXACT only, so "Classic", "Assassin",
// "Scunthorpe", "Hancock", "Titan", "Chutney", "Gandhi", "Brandi" pass.
//
// Deliberate decisions: "Randi", "Paki" are exact-blocked (real names exist but
// they are common slurs aimed at children; users can pick another name).
// "Dick", "Lund" (real given name / surname) and the food/animal words in
// NAME_ALLOWLIST pass when they stand alone as a whole word exactly as typed;
// obfuscated or extended forms ("d1ck", "dickhead", "lunds") stay blocked. "Badass"/"Killer" style gamer names
// are blocked/allowed per the lists below. Not exhaustive: this is a first line
// of defence, not a substitute for report/moderation tooling.

/**
 * Whole words (lowercase, as typed: no leetspeak or letter-repeat folding) that
 * the folded matchers would otherwise block by accident. Removed from the name
 * before matching, so "Dick Smith" and "Shiitake" pass but "d1ck" does not.
 */
export const NAME_ALLOWLIST: readonly string[] = [
  'dick',
  'lund',
  'shiitake',
  'pussycat',
];

/** Impersonation / authority words. Substring-matched when squashed. */
export const RESERVED_SUBSTRING: readonly string[] = [
  'numbercraft',
  'admin',
  'moderator',
  'teacher',
];

/** Reserved words matched as whole tokens only. */
export const RESERVED_EXACT: readonly string[] = [
  'support',
  'staff',
  'official',
  'system',
  'root',
  'owner',
  'mod',
  'mods',
  'helpdesk',
  'principal',
];

export const PROFANITY_SUBSTRING: readonly string[] = [
  // English
  'fuck',
  'motherfucker',
  'fvck',
  'phuck',
  'bitch',
  'asshole',
  'dumbass',
  'jackass',
  'badass',
  'smartass',
  'whore',
  'pussy',
  'nigger',
  'nigga',
  'faggot',
  'bastard',
  'dickhead',
  'cocksucker',
  'blowjob',
  'handjob',
  'jerkoff',
  'wanker',
  'bullshit',
  'shithead',
  'pedophile',
  'paedophile',
  'terrorist',
  'hitler',
  'killyourself',
  // Hinglish / Hindi / Urdu transliterations
  'chutiya',
  'chutia',
  'madarchod',
  'maderchod',
  'bhenchod',
  'behenchod',
  'behnchod',
  'bhosdi',
  'bhosda',
  'bhosad',
  'gaandu',
  'haramzada',
  'haramkhor',
  'harami',
  'randwa',
  'chodu',
  'chodna',
  // Tamil / Telugu / Malayalam / Bengali / Marathi transliterations
  'thevidiya',
  'thevdiya',
  'pundai',
  'koothi',
  'lanjakodaka',
  'lanjakoduku',
  'bokachoda',
  'thayoli',
  'zavadya',
  // Native scripts (Devanagari, Tamil, Telugu, Bengali)
  'चूतिया',
  'मादरचोद',
  'बहनचोद',
  'भोसड़ी',
  'गांडू',
  'रंडी',
  'हरामी',
  'लंड',
  'தேவிடியா',
  'புண்டை',
  'లంజ',
  'মাগি',
  'খানকি',
];

export const PROFANITY_PREFIX: readonly string[] = [
  'shit',
  'cunt',
  'porn',
  'sexy',
  'sexual',
  'sexting',
  'retard',
  'suicid',
  'murder',
  'molest',
  'pedo',
  'genital',
  'orgasm',
  'masturb',
  'erotic',
  'rapey',
  'tranny',
  'gaand',
  'gandu',
  'bsdk',
  'bhosd',
  'bhench',
];

export const PROFANITY_EXACT: readonly string[] = [
  // sexual
  'sex',
  'ass',
  'tit',
  'tits',
  'boob',
  'boobs',
  'dick',
  'cock',
  'penis',
  'vagina',
  'anus',
  'anal',
  'cum',
  'slut',
  'nude',
  'nudes',
  'horny',
  'dildo',
  'milf',
  'hentai',
  'bdsm',
  'fap',
  'fag',
  // slurs
  'chink',
  'kike',
  'spic',
  'dyke',
  'paki',
  'coon',
  // violence
  'rape',
  'rapist',
  'nazi',
  'nazis',
  'kamina',
  'kamine',
  'lauda',
  'lawda',
  'punda',
  'kill',
  'kys',
  'bomb',
  'suicide',
  // abuse / bullying
  'idiot',
  'moron',
  'stupid',
  'dumb',
  'loser',
  'ugly',
  'fatty',
  'crap',
  'piss',
  'wtf',
  'stfu',
  'gtfo',
  // Hinglish exact-only (collide with names/words when used as prefix)
  'chut',
  'chuth',
  'gand',
  'lund',
  'lode',
  'randi',
  'saala',
  'saale',
  'kutta',
  'kutti',
  'kutte',
  'bakchod',
  'bkl',
  'mkc',
  'otha',
  'ommala',
  'dengu',
  'denga',
  'modda',
  'lanja',
  'pooku',
  'khanki',
];

/** Cyrillic/Greek look-alikes folded to Latin before matching. */
export const CONFUSABLES: Readonly<Record<string, string>> = {
  а: 'a',
  е: 'e',
  о: 'o',
  р: 'p',
  с: 'c',
  х: 'x',
  у: 'y',
  і: 'i',
  ї: 'i',
  ѕ: 's',
  ј: 'j',
  ԁ: 'd',
  ɡ: 'g',
  ο: 'o',
  α: 'a',
  ρ: 'p',
  ν: 'v',
  ι: 'i',
  κ: 'k',
  τ: 't',
  υ: 'u',
  ɑ: 'a',
};
