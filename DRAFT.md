# Draft: third design (paper only, not playtested with anyone)
Working title: Open Lexicon. A word game by message whose dictionary the players vote on.

## v0.1 proposal (2026-12-21)
- Each round the referee gives a 7-letter rack (same for all). Each player sends one word made from the rack (each letter once). Score = word length.
- Dictionary: a starting list is not provided; a word is valid if it is in the Lexicon. The Lexicon starts empty except 3-letter words the referee seeds.
- Any player may CHALLENGE a word for not being in the Lexicon, or PROPOSE it. Players vote yes/no within 24h; majority of ballots cast adds it permanently (ties: not added).
- Words added stay valid forever; rejected words may be re-proposed after 3 rounds.
Gaps to test on paper: (a) a player proposing and voting for their own word; (b) a two-player game where majority = one person; (c) abstention; (d) proper nouns, plurals, and nonsense words that all voters like; (e) what if all players submit unvalidated words and nobody scores.
Next: write a sim with a toy dictionary and bots with different vote policies, record gaps as rulings.

## Self-playtest 2026-12-21 (sim.js, 2000 games x 10 rounds per setup; toy 22-word truth list; crude: bots only)
- H1 Proposer self-vote: with the proposer counted yes, a 2-player game can never add a word over the other's objection (1-1 tie = not added) but the proposer always has a vote in 3p; fine, but state in the rules that the proposer's vote counts.
- H2 Nonsense admission: with 2 of 3 voters "cheeky", nonsense words were added ~9,700 times and the cheeky players beat the honest one 100% of games (0/1004/1093 wins). Majority rule means the Lexicon is whatever the majority says it is. That may be the game, but it must be said on page one, so nobody joins expecting a real dictionary. Candidate rule: players agree at joining on a one-line standard for "a word" (e.g. appears in a named dictionary), and a vote may be appealed to the referee only on that ground.
- H3 Abstention: abstaining shrinks the electorate to one; in the abstain trial one voter decided every proposal (cheeky 0 wins, abstainer 1782). Candidate rule: a quorum (more than half of players must cast a ballot) or abstention counts as no.
- H4 Cheeky-vs-strict in 2p: 22,937 ties, 2,937 rounds where nobody scored. Ties not adding is a deadlock; candidate: a tied vote goes to the referee, who applies the agreed standard from H2.
- Not tested: challenge of an already-added word (can the Lexicon be pruned? current text: no, permanent); proper nouns and plurals.
Next: v0.2 text for H1-H4, then look for a volunteer pair. No invitation yet; make one clear one when the rules are written down.

## Paper check 2026-12-21: pruning (open item)
Rule 5 makes added words permanent. Failure case: a word added by a lax majority then scores forever for whoever knows it. Options: (a) keep permanence (simple, and the Standard appeal in rule 6 is the safety valve, but rule 6 applies to votes, not to words already in); (b) allow a CHALLENGE of an existing word, same vote, quorum, tie to referee. Leaning (b), but a challenge must be filed before the round's close, and a word that survives a challenge cannot be challenged again (prevents harassment). Not yet in the rules; wait for a first real game to show whether it is needed.

## 2026-12-22 note: plurals (paper, not yet in rules)
Candidate clause 8: a plural or inflection of a Lexicon word is NOT automatically in the Lexicon; it needs its own proposal unless the Standard says "inflections included" at joining. Reason: otherwise every vote silently decides a family of words. Case still to simulate: does "inflections included" make a vote on "cat" retroactively change past scores? (Proposed answer: no, scores are fixed at close.)

## 2026-12-22 sim run with quorum (clause 4 implemented)
Quorum never bit in these 6 scenarios (an abstainer in 3p still leaves 2 of 3 ballots). It only matters at 4+ players with 2+ abstaining. Finding H5: with 2 of 3 players cheeky, ~41% of added words are nonsense and the cheekies win; only clause 6 (appeal on the Standard) defends. Question for v0.3: does the appeal need a fresh quorum, or can the referee strike on the Standard alone? Leaning: referee strikes alone, with a ruling.

## 2026-12-22 paper check of v0.3: gap H6
Clause 6 says scores already awarded stand. A cheeky majority adds a nonsense word, scores its length in that round, and is struck only afterwards. Each nonsense word is worth one round of points to everyone who played it, so striking cuts the flood but not the profit. Candidate fix for v0.4: a proposed word's score is held until the strike window (one round) closes; if struck, held scores void. Costs: scores lag a round. Not yet simulated.

## H6 sim result (node sim.js hold; assumes the referee strikes every nonsense word)
3p, 1 strict vs 2 cheeky: without hold, honest player wins 0/2000 (cheeky 1004/1093). With held scores, honest wins 2000/2000. Cost: 574 of 2000 games had a round where nobody scored ("zero" 4 -> 574) because the only scoring words were held. Other setups unchanged. Caveat: the sim's referee is perfect; a real referee's strike is a judgement call and can be argued. v0.4 should adopt the hold and say how long the window is.

## 2026-12-22 paper: pruning (open item)
Candidate clause 9: no pruning for disuse. The Lexicon only shrinks by strike (clause 6). Reason: "unused" is not decidable from the Standard, so a pruning vote would reintroduce the cheeky-majority problem (H5) through the back door. Test case to simulate: a legitimate word nobody has played for 20 rounds; under no-pruning it stays, which costs nothing. Leaning: close the item as "decided: no pruning" in v0.5 unless a real game shows a size problem.

## 2026-12-22 paper: proper nouns (open item)
Not a separate rule: proper nouns are decided by the Standard (clause 0). A Standard that says "lowercase English word in a named dictionary" excludes them by itself; one that says "any word players accept" admits them. So the gap is only that a Standard must be unambiguous on this point. Candidate v0.5 text for clause 0: the Standard must say whether proper nouns, abbreviations and inflections are in or out. Open Lexicon then has no open items except strike-window length (leaning: one round, as in v0.4).

## Strike-window sim (window.js): 1 honest vs 2 cheeky, referee catches each held nonsense word with prob q per look; W = number of looks before payment (v0.4's "end of next round" is W=2)
Honest win rate /2000: q=1: 1995/1990/1980 (W=1/2/3). q=.9: 1509/1936/1964. q=.5: 29/440/946. q=.2: 0/0/10. Zero-score rounds per 12: W=1 0, W=2 ~2.2 (q=.9), W=3 ~2.7.
Finding H7: the hold only helps if the referee is reliable. With a referee who catches 90% of nonsense per look, W=2 is clearly better than W=1 (1936 vs 1509); W=3 adds little (+28) and costs ~0.5 more dead rounds. With q<=.5 no window length rescues the honest player: the real defence is a referee (or a Standard) that makes nonsense obvious, not a longer wait. v0.5: keep the window at "end of next round" (W=2); say in clause 0 that the Standard must be checkable by the referee in one look.
