// bestiary-shapes - the site's own shape pack (packstruct SPEC v1, check profile).
//
// What it defends: the record grammar in data/ has to survive the round trip to
// baked HTML. An entry carries an identification block whose rows depend on its
// kind - a species has occasion / call / tell / counter, a move has trigger / tell /
// counter - and a page that silently drops any of them still looks fine in a
// browser, because the prose is all there. These checks read the artifact, not
// the source, so a generator regression that swallowed a block would go red here.
//
// Every check reads through ctx (host-owned path safety, no direct fs, no network).

// Entries are addressed by the prefix their kind dictates, so the pack walks
// every kind's tree rather than assuming /species/.
const KIND_PREFIXES = ['species', 'moves', 'abilities', 'habitats', 'buffs', 'fallacies']
const ENTRY_PAGE = new RegExp(`^(${KIND_PREFIXES.join('|')})/[^/]+/index\\.html$`)
// The URL prefix is plural, the record's kind is singular: moves/ holds moves.
const KIND_OF_PREFIX = {
  species: 'species', moves: 'move', abilities: 'ability', habitats: 'habitat',
  buffs: 'buff', fallacies: 'fallacy',
}

const PAGE_MARKERS = [
  ['identification block', 'species-spec'],
  ['sighting caption', 'Sighting in the wild'],
  ['compare with', 'species-compare'],
]

// A kind with no rows would bake an empty <dl> and still pass the marker test,
// so the row count is checked separately.
const MIN_IDENTIFICATION_ROWS = 3

// The citation is a label followed by the link, whatever classes wrap them: the
// rule is that a source row exists and points off-site, not that it points at
// one particular host.
const SOURCE_ROW = />\s*Source\s*<\/span>\s*<a href="https?:\/\//

function walk(ctx, relPrefix = '', out = []) {
  for (const name of ctx.readdir(relPrefix) || []) {
    const rel = relPrefix ? `${relPrefix}/${name}` : name
    if (/\.html$/i.test(rel)) out.push(rel)
    else if ((ctx.readdir(rel) || []).length) walk(ctx, rel, out)
  }
  return out.sort()
}

const count = (haystack, needle) => haystack.split(needle).length - 1

// --- the editorial invariants ----------------------------------------------
//
// The shape checks above prove the record survived the bake. These prove the
// voice did, which is harder: nothing here is structurally wrong when a
// sighting ends "makes him a textbook algodemic". It is only wrong in the sense
// the record states - an entry describes a pattern and asserts nothing about a
// person - so each rule below is narrow enough to be a ratchet rather than an
// opinion, and each one is something a reviewer would have had to catch by eye.

// A front door's intro is a paragraph. A kind with no note falls back to its
// one-line blurb and still renders, so length is the only evidence of the
// difference between onboarding and a subtitle.
const MIN_FRONT_DOOR_WORDS = 40

// The phrases that turn a description into a classification. Deliberately
// short: these are the frames the species corpus actually drifted into.
const VERDICT_WORD = /\b(textbook|peak|pure|seasoned|full[- ]time|a true)\b/i
const PERSON_WORD = /\b(he|she|him|her|his|hers|himself|herself)\b/i

// A deny-list, not vocabulary. These are the words the guide refuses, listed
// here so the check can catch them: nothing in the guide quotes them and no
// entry should. Short by design, and only words that cannot be justified in
// the guide's own voice whatever the entry is about. The boundary is
// load-bearing: `retardant` is a fire regulation and does not match `retard`.
const SLUR = /\b(retard(ed|s)?|spastic|moron(s|ic)?|imbecile|tranny|faggot(s)?|nigger|kike|wetback|chink)\b/i

// Exemptions are reviewed, not inferred: each one is a human decision that the
// sentence is fine, recorded here so the debt is visible instead of forgotten.
const SIGHTING_EXEMPT = new Map([
  // On request: the labels are the evidence the entry is about, and it is the
  // one sighting still closing on a verdict. Revisit with the label list.
  ['species/ismatic/index.html', 'left as-is on request'],
  // A scene, not a verdict: the person is the actor and "a textbook filibuster"
  // names the act. This is the house voice the check is trying to preserve.
  ['abilities/filibluster/index.html', 'person is the actor, verdict names the act'],
])

const plainText = (html) =>
  html.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim()

// Sentence-level on purpose: a sighting may name a person in one clause and a
// verdict in another, and that is a scene. The rule is about the same sentence.
function sightingFindings(ctx, predicate, message, include = () => true) {
  const findings = []
  for (const rel of walk(ctx).filter((page) => ENTRY_PAGE.test(page) && include(page))) {
    if (SIGHTING_EXEMPT.has(rel)) continue
    const html = ctx.text(rel) || ''
    const block = html.match(/<blockquote>([\s\S]*?)<\/blockquote>/)
    if (!block) continue
    for (const sentence of plainText(block[1]).split(/(?<=[.!?])\s+/)) {
      if (predicate(sentence)) {
        findings.push({ page: rel, message: `${message}: "${sentence.trim().slice(0, 90)}"` })
        break
      }
    }
  }
  return findings
}

export default {
  checks: [
    {
      id: 'entry-page-carrying-identification',
      level: 'fail',
      run(ctx) {
        const findings = []
        const pages = walk(ctx).filter((rel) => ENTRY_PAGE.test(rel))
        if (!pages.length) {
          return [{ message: 'no entry pages under <kind>/*/index.html - bake before auditing the shape' }]
        }
        for (const rel of pages) {
          const html = ctx.text(rel) || ''
          const prefix = rel.split('/')[0]
          const kind = KIND_OF_PREFIX[prefix]
          const missing = PAGE_MARKERS.filter(([, marker]) => !html.includes(marker)).map(([label]) => label)
          if (missing.length) {
            findings.push({ page: rel, message: `entry page dropped ${missing.join(', ')}` })
            continue
          }
          const rows = count(html, '<dt>')
          if (rows < MIN_IDENTIFICATION_ROWS) {
            findings.push({ page: rel, message: `identification block has ${rows} row(s), expected ${MIN_IDENTIFICATION_ROWS}` })
          }
          if (!html.includes(`badge badge-${kind}`)) {
            findings.push({ page: rel, message: `page never declares its kind (badge-${kind})` })
          }
        }
        return findings
      },
    },
    {
      // The appendix exists because these are documented rather than invented:
      // a fallacy page without a citation is just another coinage wearing a
      // lab coat, so the source link is a shape requirement, not a nicety.
      // Wikipedia is the usual home for that account, not the only one - the
      // Kafka trap's write-up lives elsewhere - so this asks for a Source row
      // with an external link rather than for a particular host.
      id: 'reference-entries-cite-a-source',
      level: 'fail',
      run(ctx) {
        return walk(ctx, 'fallacies')
          .filter((page) => page !== 'fallacies/index.html')
          .filter((page) => !SOURCE_ROW.test(ctx.text(page) || ''))
          .map((page) => ({ page, message: 'fallacy page cites no source' }))
      },
    },
    {
      id: 'field-guide-lists-every-entry',
      level: 'fail',
      run(ctx) {
        const pages = walk(ctx).filter((rel) => ENTRY_PAGE.test(rel))
        const guide = ctx.text('guide/index.html')
        if (guide == null) return [{ page: 'guide/index.html', message: 'the field guide did not bake' }]
        const unreachable = pages
          .map((rel) => rel.replace(/\/index\.html$/, '/'))
          .filter((path) => !guide.includes(`href="/${path}"`))
        return unreachable.map((path) => ({
          page: 'guide/index.html',
          message: `field guide never links ${path}`,
        }))
      },
    },
    {
      id: 'listing-offers-a-way-in',
      level: 'warn',
      run(ctx) {
        const guide = ctx.text('guide/index.html')
        if (guide == null) return []
        const rows = count(guide, 'class="listing"')
        const links = count(guide, 'Read the full entry')
        if (rows && links < rows) {
          return [{ page: 'guide/index.html', message: `${rows - links} of ${rows} listing rows have no read-more link`, count: rows - links }]
        }
        return []
      },
    },
    {
      // A kind's front door lives at the kind's own prefix, and it must show
      // that kind and nothing else - otherwise the URL is a lie and the page
      // duplicates the guide.
      id: 'kind-front-door-is-scoped',
      level: 'fail',
      run(ctx) {
        const findings = []
        for (const prefix of KIND_PREFIXES) {
          const html = ctx.text(`${prefix}/index.html`)
          if (html == null) {
            findings.push({ page: `${prefix}/index.html`, message: 'kind front door did not bake' })
            continue
          }
          const kind = KIND_OF_PREFIX[prefix]
          // A kind with no records yet is a legitimate state; it still has to
          // say so rather than render as a blank guide.
          const empty = count(html, 'class="listing"') === 0
          if (empty && !html.includes('Nothing of this kind has been recorded yet')) {
            findings.push({ page: `${prefix}/index.html`, message: `empty ${prefix} page does not say it is empty` })
          }
          if (!empty && !html.includes(`badge badge-${kind}`)) {
            findings.push({ page: `${prefix}/index.html`, message: `front door shows no ${kind}` })
          }
          for (const other of KIND_PREFIXES) {
            const otherKind = KIND_OF_PREFIX[other]
            if (otherKind !== kind && html.includes(`badge badge-${otherKind}`)) {
              findings.push({ page: `${prefix}/index.html`, message: `front door leaks a ${otherKind}` })
            }
          }
          if (!html.includes('href="/guide/"')) {
            findings.push({ page: `${prefix}/index.html`, message: 'front door never links back to the guide' })
          }
        }
        return findings
      },
    },
    {
      // The compare block is the best onward link on the page: what a reader who
      // recognised the pattern clicks next. The marker check above proves the
      // container survived the bake; it proves nothing about what is inside it.
      // An entry with an empty `related` renders <h2>Compare with</h2> followed
      // by nothing, which reads as a design choice and is a missing field
      // wearing a heading.
      id: 'entry-compares-with-another',
      level: 'fail',
      run(ctx) {
        const findings = []
        for (const rel of walk(ctx).filter((page) => ENTRY_PAGE.test(page))) {
          const html = ctx.text(rel) || ''
          const start = html.indexOf('class="species-compare"')
          if (start < 0) continue
          const block = html.slice(start, html.indexOf('</div>', start))
          if (!block.includes('href="/')) {
            findings.push({ page: rel, message: 'compare block names no other entry - related is empty' })
          }
        }
        return findings
      },
    },
    {
      // "Easily confused with" is the page's sharpest distinction: the term a
      // reader is most likely to have arrived looking for. Species.jsx renders
      // the whole section inside a length guard, so an empty confused_with does
      // not leave a visible hole - the section simply never appears, and the
      // page still looks complete. Every entry carries one today, so this is a
      // ratchet: it holds the line rather than asking for new prose.
      id: 'entry-names-what-it-is-confused-with',
      level: 'fail',
      run(ctx) {
        return walk(ctx)
          .filter((page) => ENTRY_PAGE.test(page))
          .filter((page) => !(ctx.text(page) || '').includes('species-twins'))
          .map((page) => ({ page, message: 'no "Easily confused with" section - confused_with is empty' }))
      },
    },
    {
      // The failure mode a row count cannot see: <dt>Counter</dt><dd></dd> is
      // three rows and no counter. Every identification row has to carry text.
      id: 'identification-rows-are-filled',
      level: 'fail',
      run(ctx) {
        const findings = []
        for (const rel of walk(ctx).filter((page) => ENTRY_PAGE.test(page))) {
          const html = ctx.text(rel) || ''
          for (const row of html.matchAll(/<dt>([^<]+)<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>/g)) {
            if (!row[2].replace(/<[^>]+>/g, '').trim()) {
              findings.push({ page: rel, message: `identification row "${row[1]}" is empty` })
            }
          }
        }
        return findings
      },
    },
    {
      // A front door opens with a paragraph that says what the page is for.
      // A kind falls back to its one-line blurb when its note is missing, and
      // the page still renders - it just stops inviting anyone in. So the
      // threshold is a paragraph, not a sentence, and it is the same number for
      // kinds and chapters because they share the slot.
      id: 'front-doors-onboard',
      level: 'fail',
      run(ctx) {
        const findings = []
        const doors = [
          ...KIND_PREFIXES.map((prefix) => `${prefix}/index.html`),
          ...walk(ctx, 'chapters').filter((rel) => /^chapters\/[^/]+\/index\.html$/.test(rel)),
        ]
        for (const rel of doors) {
          const html = ctx.text(rel)
          if (html == null) continue // a missing page is another check's finding
          const intro = html.match(/<p class="sub">([\s\S]*?)<\/p>/)
          if (!intro) {
            findings.push({ page: rel, message: 'front door has no intro paragraph (class="sub")' })
            continue
          }
          const words = plainText(intro[1]).split(' ').filter(Boolean).length
          if (words < MIN_FRONT_DOOR_WORDS) {
            findings.push({ page: rel, message: `intro is ${words} word(s), expected at least ${MIN_FRONT_DOOR_WORDS}` })
          }
        }
        return findings
      },
    },
    {
      // The species corpus drifted into closing every sighting on a verdict
      // about the person - "makes him a textbook algodemic", "he's a seasoned
      // biasographer" - and the difference from a move or an ability is not
      // the pronoun, it is that the judgment lands on a character rather than
      // on an act. A sighting that puts a verdict word in the same sentence as
      // a person is making a claim about somebody, which is the one claim the
      // record says entries do not make.
      id: 'sighting-does-not-classify-a-person',
      level: 'fail',
      run(ctx) {
        return sightingFindings(ctx, (sentence) => VERDICT_WORD.test(sentence) && PERSON_WORD.test(sentence),
          'sighting classifies a person rather than the pattern')
      },
    },
    {
      // The softer half of the same invariant, and a warn on purpose: a verdict
      // frame over an act ("the compromise was dead - a textbook filibuster")
      // is the house voice in the other kinds, so it cannot be a failure here.
      // In species it is drift worth seeing, because that is where it started.
      id: 'sighting-closes-on-the-pattern',
      level: 'warn',
      run(ctx) {
        return sightingFindings(ctx, (sentence) => VERDICT_WORD.test(sentence),
          'species sighting ends on a verdict frame', (rel) => rel.startsWith('species/'))
      },
    },
    {
      // A deny-list, deliberately short: the words that cannot be justified in
      // the guide's own voice at all, whatever the entry is about. This is the
      // check that would have caught the coinage built on an ableist slur, and
      // the usage note that explained the slur after the coinage was renamed -
      // the second one survived a rename because nobody re-read `notes`.
      // `retardant` does not match: the word boundary is what keeps a fire
      // regulation out of the findings.
      id: 'entry-carries-no-slur',
      level: 'fail',
      run(ctx) {
        const findings = []
        for (const rel of walk(ctx).filter((page) => page !== 'index.html')) {
          const html = ctx.text(rel) || ''
          const hit = plainText(html).match(SLUR)
          if (hit) {
            findings.push({ page: rel, message: `page carries "${hit[0].toLowerCase()}" - the guide does not use it in its own voice` })
          }
        }
        return findings
      },
    },
  ],
}
