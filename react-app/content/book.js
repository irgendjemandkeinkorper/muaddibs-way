/* Book-level configuration for this fork of the reparsing template.
   See TEMPLATE.md in the pedagogy-unbound repo this was forked from for the
   full schema. */

export const BOOK = {
  siteTitle: "Muad'Dib's Way",
  tagline: "a practical reparsing of Frank Herbert's first four Dune novels",

  downloadSlug: "muaddibs-way-notes",
  citation: "Frank Herbert, Dune (1965), Dune Messiah (1969), Children of Dune (1976), and God Emperor of Dune (1981)",
  notesTitle: "Notes · Muad'Dib's Way",

  hero: {
    kicker: "Muad'Dib's Way · a practical reparsing",
    chips: ["fear", "is", "the", "mind", "killer"],
    chipsSubline: [],
    pullQuote: "Herbert did not write a hero. He wrote a warning, gave it the shape of a hero, and spent three more books watching readers miss the difference.",
    lede: "Paul Atreides gets everything a chosen-one story promises him — the prophecy, the army, the throne — and Frank Herbert wrote the next three books making sure you understood what that victory actually cost. This site follows the whole argument across all four novels, not just the one everyone stopped at."
  },

  aboutBox: {
    label: "About the text on this site",
    paras: [
      "These four novels are still in copyright, so Herbert's own sentences are not reproduced here at length. Short phrases are quoted only where the phrase itself is the thing under discussion — the litany against fear, a handful of named terms the series coined and that entered wider language. What you get instead is the argument reparsed book by book, in three registers, two essays on the questions the series raises and never fully closes, and commentary on where the case lands today.",
      "This site treats the four novels as one continuous argument rather than four separate stories — Herbert wrote them that way, revising and complicating the previous book's apparent resolution each time. Read in publication order, the same way the argument was built.",
      "Every objection here is given in a steelman exchange: the objection at full strength, the best available reply in the text's own terms, and the rejoinder. Several rejoinders concede."
    ]
  },

  frontMatter: [
    { n: "01", title: "How this site is built",
      paras: ["Four things are happening, and they are kept visually separate on purpose.",
        "The codification plate at the top of each chapter is a single image built around one contradiction in that book's argument — decode it before you read a word, if you like."],
      list: ["The reparsing. The four novels, one chapter each, in your choice of register — Plain, Standard, or Academic. The choice persists as you move between pages.",
        "Practical reparsing. Where the argument lands now: water politics, prediction markets, longtermist ethics, benevolent-dictator arguments, multi-generational infrastructure planning. Each case gets a verdict, including partly and genuinely open.",
        "Steelman exchanges. The objection at full strength, the best available reply, and the rejoinder. Several rejoinders go against the series' own logic.",
        "Two essays on the questions underneath: whether Herbert's anti-hero warning actually landed, and whether the Golden Path's utilitarian math can ever be justified."] },
    { n: "02", title: "Where the books came from",
      paras: ["Herbert researched U.S. Department of Agriculture dune-stabilization work on the Oregon coast in the late 1950s while on a magazine assignment, and the ecological research became the seed of an entire planet before it became a plot. Dune was serialized in Analog magazine before being turned down by roughly twenty publishers; it was eventually published in 1965 by Chilton Books, a company better known for auto-repair manuals. It won the first Nebula Award for Best Novel and shared the Hugo Award for Best Novel the following year.",
        "Herbert wrote three direct sequels — Dune Messiah (1969), Children of Dune (1976), and God Emperor of Dune (1981) — each one explicitly correcting how readers had understood the previous book. He said plainly, in interviews and essays over the following decades, that Paul Atreides was meant as a warning against charismatic leadership, not a wish-fulfillment hero — a stated intent this site takes seriously and tests directly in Essay One.",
        "Herbert wrote two further novels (Heretics of Dune, 1984; Chapterhouse: Dune, 1985) before his death in 1986. This site stops at God Emperor of Dune, the book where the series' central argument — the Golden Path — is stated in full."] },
    { n: "03", title: "What this site is not",
      paras: ["It is not the books, it is not a substitute for them, and it is not neutral about them. The stance is sympathetic and auditing: take Herbert's own stated intent seriously, hold the series to it, and report where the books meet that standard and where they don't.",
        "It is also written well after the fact, with the benefit of knowing how the series' reputation actually turned out — including the parts of its legacy Herbert did not intend and could not control. Read the reception page for that history in full."] }
  ],

  footerNote: "Commentary written for this site. Herbert's text is in copyright and is not reproduced here at length.",

  appsCaption: "Cases are judged on the series' own terms: does the arrangement actually breed unpredictability and distributed judgment, or does it just relocate control to a new single point of failure. Verdicts include the ones that go against the books' own apparent conclusions.",
  steelCaption: "The objection at full strength, then the best available reply in the series' own terms, then the rejoinder. Several rejoinders concede.",
  replyLabel: "The series' own reply"
};
