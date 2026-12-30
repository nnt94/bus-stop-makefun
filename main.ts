// Your Bus Drove Right Past Your Stop - One-Sentence Excuse
// make.fun entry, slug
// u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64
// Pot $2.00, 10 paid places, opened 15:05 VN 30/12/2026
// (2026-12-30T08:05:00Z), R1 cutoff 23:05 VN 30/12/2026
// (2026-12-30T16:05:00Z), deadline 15:05 VN 31/12/2026
// (2026-12-31T08:05:00Z).
// Live recheck at build start (2026-12-30T09:49:02Z,
// authenticated API): detail HTTP 200, entry fee null,
// accepting submissions, status open, field 1734, paid
// places 10, quota entries_made 0, day left 5, can_submit
// true. Kit downloaded authenticated and extracted locally;
// kit.json competition field confirms this slug.
// Gate from the kit RULES.txt: the program writes UTF-8 text
// of 1 to 280 characters, not only white space, to
// /output/entry.txt. The brief asks for exactly ONE
// sentence: the excuse the bus itself would make for driving
// right past a waiting rider who stood there waving. Judged
// pairwise, most important first, on: bus's own voice about
// driving past, comic personality read aloud, joke landing
// inside the single line, one specific everyday detail, and
// exactly one sentence. A generic traffic / running-late
// excuse ranks below a concrete detail, and length for its
// own sake does not count.
//
// Approved mechanism (user approved idea b, 30/12): the
// passenger in seat 4 has just opened a tuna sandwich, and
// stopping would trap the whole bus with that smell for
// three more red lights. The comedy is the bus's selfish
// triage, not a mechanical failure: it saw the rider, weighed
// one person's wait against forty people's noses, and chose
// motion. Keeping rolling is presented as mercy. The smell
// is an everyday, instantly pictured detail, seat four pins
// it to one guilty passenger, and "three more red lights"
// converts an abstract stink into a sentence with a duration
// everyone who has sat in traffic can feel. The punchline is
// saved for the final words, so the line ends on the
// punishment rather than explaining itself.
//
// Candidate phrasings measured before choosing:
//  A. Chosen first draft (172 chars): "I saw you waving, but
//     the man in seat four had just opened a tuna sandwich,
//     and stopping would have sealed all forty of us in
//     with that smell through three more red lights."
//     "I saw you waving" answers the brief in the first four
//     words and makes the snub deliberate, which is funnier
//     than not noticing. "Sealed ... in" treats the bus as a
//     tin, echoing the tuna. "All forty of us" puts the bus
//     itself among the victims instead of reporting from
//     outside, so the voice stays the bus's own.
//  B. Seat-as-person (166 chars): "I saw you waving, but
//     seat four had just opened a tuna sandwich, and if I
//     stopped, that smell would be trapped in here with all
//     forty of us for three more red lights." A bus would
//     know its seats better than its passengers' names, so
//     this may read more in character, but "if I stopped"
//     weakens the past-tense excuse into a hypothetical.
//  C. Apologetic (165 chars): opening "Sorry, I saw you
//     waving, but the passenger in seat four just opened..."
//     The apology softens the bus into politeness; the
//     brief rewards a particular personality, and a bus
//     calmly defending its choice is funnier than one
//     grovelling. "Forty strangers" also pushes the bus
//     outside its own passenger count.
//  D. Rolling first (162 chars): "I kept rolling because
//     seat four just opened a tuna sandwich, and stopping
//     for you would have sealed forty of us in with that
//     smell through three more red lights." Clean, but it
//     drops the waving rider, the image the judge's first
//     criterion names, and "stopping for you" sounds like a
//     favour rather than the bus's job.
// Crowded motifs deliberately avoided: traffic, running
// late, chasing the timetable, checking the wing mirror,
// the cord nobody pulled, a warm engine, the driver on a
// phone, not seeing the rider, and a full bus with no room.
// Several of those are named in the brief itself, so the
// field of 1734 will be thick with them. No existing entry
// was copied; the line is built from the approved tuna
// mechanism above.
//
// Why the numbers matter: "seat four" is close enough to
// the doors that the smell reaches the driver, "forty" is a
// plausible full bus rather than a round hundred, and
// "three more red lights" is long enough to dread and short
// enough to be a petty, selfish calculation. Removing any
// one of them makes the excuse generic; adding a fourth
// detail (windows that do not open, a hot afternoon) would
// delay the punchline and explain a joke that already lands.
//
// Revision 1 (after the first local run, 172/280, and the
// first commit): "the man in seat four" is how a passenger
// would describe the culprit, not how the bus would. The
// bus knows its own seats the way a landlord knows rooms,
// so "seat four had just opened a tuna sandwich" gives the
// seat the guilt and puts the judge inside the bus's head,
// which is the first judging criterion. It also drops three
// flat words before the smell arrives. One word is then
// spent back on voice: "I saw you waving, honest," makes
// the bus sheepish rather than smug, a bus caught in the
// act and pleading its case, which reads funnier aloud than
// a flat confession. Two endings were rejected here:
// "...through three more red lights with the windows shut"
// explains why the smell stays, which the word "sealed"
// already does, and it steals the final-word punch from
// "lights"; and "...for three more red lights" is weaker
// than "through", which makes the forty of us endure each
// light in turn. Final line: 169 characters, well inside
// the 280 gate, one sentence, joke on the final words.
//
// This program is deterministic: no randomness, no clock, no
// network, no input. It self-validates the gate contract
// (single line, 1-280 characters, exactly one sentence-
// ending full stop at the end, no leading/trailing padding)
// and throws instead of writing if the line ever breaks it,
// so a bad edit fails loudly rather than submitting an
// invalid entry. Output defaults to /output/entry.txt and
// can be overridden with ENTRY_OUT for local verification.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I saw you waving, honest, but seat four had just opened a tuna sandwich, and stopping would have sealed all forty of us in with that smell through three more red lights.";

// Contract: one line, one sentence, 1-280 characters.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line !== line.trim()) {
  throw new Error("entry must not have leading/trailing whitespace");
}
if (line.trim().length < 1 || line.length > 280) {
  throw new Error(`entry is ${line.length} characters, gate allows 1-280`);
}
const sentenceEnds = line.match(/[.!?](?=\s|$)/g) ?? [];
if (sentenceEnds.length !== 1 || !line.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/280 characters -> ${out})`);
