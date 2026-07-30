/* Optional second-pass layer. Everything else for this book was written
   directly into core.js/apparatus.js; this file is used only to upgrade
   every chapter's bare objections into full steelman exchanges (objection
   → reply → rejoinder), matching each entry's `t` to an objection title
   already defined in that chapter's `objs`. */

export const GLOSS_ADD = {};
export const SEC_ADD = {};

export const STEEL = {
ch1:[
  { t:"Fremen culture borrows Arab and Islamic identity without being about Arab or Islamic people",
    reply:"The Fremen are consistently portrayed as the story's most competent and ecologically wise culture, ultimately victorious rather than villainized or played for exoticism — a real difference from the more casually extractive uses of \"exotic\" culture common in period science fiction.",
    rejoinder:"Respectful tone doesn't resolve the representational problem. A culture can be portrayed as admirable and still be used as raw material for someone else's story, with its real-world referents never present on the page as themselves. Competence and eventual victory are compatible with instrumentalization — the Fremen exist in the text to serve Paul's arc, not as subjects with a story independent of the outsider hero who arrives to lead them." },
  { t:"The ecological argument is undercut by its own ending",
    reply:"The first novel was always going to be incomplete on this point — Herbert plants a genuinely long-term planetary terraforming project in dialogue and background material that the immediate plot doesn't have room to resolve. Judging the ecological argument by book one alone judges an argument still in progress.",
    rejoinder:"That defense relocates the problem rather than answering it. If the ecological resolution stays deferred indefinitely while the political resolution — who sits on the throne, who controls extraction — happens completely and immediately, that asymmetry in what actually gets finished, and on what timeline, is itself evidence for which plot Herbert prioritized closing." }
],
ch2:[
  { t:"A deliberately unsatisfying sequel is still a storytelling problem, not just a correction",
    reply:"\"Unsatisfying,\" in the sense of denying readers easy heroics, was the explicit goal — a book succeeding exactly at its stated aim shouldn't be graded by the standards of the genre it's specifically refusing to indulge.",
    rejoinder:"A didactic goal being worth pursuing and the execution being judgeable on craft terms are not mutually exclusive — plenty of committedly anti-triumphant, message-driven fiction manages to also be gripping. Citing the intent doesn't answer the specific complaint that large stretches of the book are simply hard to get through, which is a claim about execution, not about whether the goal itself was legitimate." },
  { t:"Paul's abdication is a privilege only a messiah gets",
    reply:"The text doesn't claim Paul's exit resolves anything for anyone else — his walk into the desert is framed as his own personal reckoning, not a fix for the jihad's dead, and the following two novels spend considerable time on exactly the unresolved mess he left behind.",
    rejoinder:"That later books show the mess doesn't change what this book's ending does emotionally and structurally in the moment: positioning Paul's blind walk into the desert as Dune Messiah's climactic, cathartic final image still centers his personal release as the story's payoff, even if subsequent novels complicate it. The immediate reading experience privileges his closure over anyone else's lack of it." }
],
ch3:[
  { t:"Alia's possession uses psychological distress as horror imagery",
    reply:"The novel isn't making light of Alia's condition — it treats her suffering with real gravity, gives her interiority and sympathy even while she is dangerous, and the Abomination mechanism is a specific, fictional hazard tied to a particular supernatural substance, not a stand-in for any real diagnosis.",
    rejoinder:"Authorial sympathy for a character doesn't neutralize how the imagery functions for readers who recognize the pattern. \"A hostile personality taking over from inside\" is a stock horror beat regardless of the fictional mechanism dressing it up, and that specificity doesn't stop the trope from landing the way it would in a less sympathetic telling, for readers already primed by real-world stigma to read it that way." }
],
ch4:[
  { t:"The Golden Path's logic is exactly the logic the series warns against",
    reply:"There's a real, meaningful distinction between Paul's jihad — unintended, spiraling beyond his control, killing on a scale he foresaw with horror — and Leto II's Peace: intended, deliberately bounded, and aimed explicitly at eliminating the conditions that could ever produce another Paul. Same tool, opposite intent and opposite designed outcome.",
    rejoinder:"Intent and designed outcome are exactly what every unaccountable authority claims distinguishes their control from tyranny. The series' own earlier argument is that trusting a single actor's claim to benevolent foresight is the mechanism of catastrophe, not a safeguard against it — Leto II asking to be trusted because his goals are better puts his subjects in precisely the epistemic position Paul's followers were in, asked to trust that his sight justified their sacrifice." },
  { t:"Thirty-five hundred years of stagnation is a loss, not a gift, to everyone who lived it",
    reply:"The text does not claim the arrangement was good for the people living under it — Leto II's own suffering and the era's total absence of joy or freedom are shown, not hidden. The novel may simply be making the harder, more honest point that a real net benefit to the species can still mean a real, uncompensated loss to billions of individual lives, without pretending otherwise.",
    rejoinder:"Naming a loss honestly is not the same as justifying it, and the novel's structure — following Leto II's interiority in loving detail while giving almost no comparable interiority to any of the billions living and dying under his Peace — makes a values judgment through its own attention regardless of what it states explicitly. A text can name a cost plainly and still be organized in a way that treats only one party's suffering as worth dwelling on." }
]
};

export const APP_ADD = {};
