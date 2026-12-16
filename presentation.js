// Presentation mode: formats, deck parsing helpers, local rubric,
// notes coverage, reading detection, and Boss Fight logic.
// Pure helpers are unit-tested; browser-only parsing (PDF/PPTX/images)
// lives here too but only runs in the browser.
(function (root) {
  "use strict";

  const FORMATS = [
    { id: "pitch", name: "Pitch", label: "Presentation · Pitch", blurb: "Sell one idea like money is on the table." },
    { id: "teach", name: "Teach", label: "Presentation · Teach", blurb: "Make a hard thing feel easy." },
    { id: "showcase", name: "Showcase", label: "Presentation · Showcase", blurb: "Show your project. Defend your choices." },
    { id: "recommend", name: "Recommend", label: "Presentation · Recommend", blurb: "Convince us to try the thing you love." }
  ];

  const PROMPTS = {
    pitch: [
      "Pitch a small idea that could make your college better. Problem first, idea second, one clear ask at the end.",
      "Pitch an app that solves one annoying daily problem. Who pays, and why now?",
      "Pitch yourself for a role you want, as if the next three minutes decide it."
    ],
    teach: [
      "Teach something you know well. Open with a surprising fact, show how it works, leave one thing to try.",
      "Explain a topic people misunderstand. Name the misconception, break it with an example.",
      "Teach a beginner the first lesson of a skill you have. No jargon without a picture."
    ],
    showcase: [
      "Introduce a project you are proud of. The challenge, your choices, what changed because of it.",
      "Showcase something you built or made. Demo it in words, then defend one hard decision.",
      "Present your best work as if to a panel that will ask tough questions after."
    ],
    recommend: [
      "Recommend a book, film, or game. Hook us, make your case, close with who would love it.",
      "Recommend a place everyone should visit once. Make us see it, then tell us when to go.",
      "Recommend a habit that changed you. Prove it with one story, end with day one."
    ]
  };

  const PHASES = ["Hook", "Problem", "Idea", "Takeaway"];
  const TARGETS = [180, 300, 600];

  const BOSS_LEVELS = [
    { id: "assistant", name: "Assistant Professor", sprite: "assets/boss-upper/boss-assistant.png", variant: "assistant", hp: 80, timer: 60, damage: 14 },
    { id: "professor", name: "Professor", sprite: "assets/boss-pixel/boss-professor.png", hp: 100, timer: 45, damage: 20 },
    { id: "external", name: "External Examiner", sprite: "assets/boss-pixel/boss-external.png", hp: 130, timer: 35, damage: 28 }
  ];


  // Character roster: pixelated menacing fighters (assets/boss-pixel/*.png,
  // 224x336 waist-up splash pixel art via tools/pixelate-boss.py), JoJo-flavoured
  // dramatic poses / stand-like auras / menacing homage only.
  // Fair roster: identical stats for every fighter; ability text is
  // flavour only and grants no gameplay advantage. Skill is speaking.
  const CHARACTERS = [
    { id: "cap-crusader", sprite: "assets/boss-pixel/cap-crusader.png", name: "Cap Crusader", ability: "「STAR CAP」— menacing aura, ORA barrage",
      hp: 100, damage: 1, crit: 0.15, composure: 0, defense: 0,
      palette: { H:"#111111", S:"#f2c29b", C:"#1d3557", P:"#17130e", A:"#ffd23f", E:"#111111", W:"#fffdf7" } },
    { id: "spin-rider", sprite: "assets/boss-pixel/spin-rider.png", name: "Spin Rider", ability: "「STEEL SPIN」— steel balls keep rolling",
      hp: 100, damage: 1, crit: 0.15, composure: 0, defense: 0,
      palette: { H:"#7c4a21", S:"#f7d7b5", C:"#2fbf71", P:"#5b3a1e", A:"#2fbf71", E:"#111111", W:"#fffdf7" } },
    { id: "nail-gunner", sprite: "assets/boss-pixel/nail-gunner.png", name: "Nail Gunner", ability: "「NAIL STORM」— nails fly true",
      hp: 100, damage: 1, crit: 0.15, composure: 0, defense: 0,
      palette: { H:"#d9d9d9", S:"#c68642", C:"#6d28a8", P:"#17130e", A:"#b388ff", E:"#111111", W:"#fffdf7" } },
    { id: "quiet-killer", sprite: "assets/boss-pixel/quiet-killer.png", name: "Quiet Killer", ability: "「SILENT BOOM」— calm voice, quiet menace",
      hp: 100, damage: 1, crit: 0.15, composure: 0, defense: 0,
      palette: { H:"#f2e6c9", S:"#f7d7b5", C:"#e8e3d9", P:"#8a7f6a", A:"#ff8fab", E:"#111111", W:"#ffffff" } },
    { id: "string-fighter", sprite: "assets/boss-pixel/string-fighter.png", name: "String Fighter", ability: "「THREAD TRAP」— threads everywhere",
      hp: 100, damage: 1, crit: 0.15, composure: 0, defense: 0,
      palette: { H:"#123c69", S:"#f2c29b", C:"#2f6bff", P:"#f2e6c9", A:"#7dd3fc", E:"#111111", W:"#fffdf7" } },
    { id: "vampire-lord", sprite: "assets/boss-pixel/vampire-lord.png", name: "Vampire Lord", ability: "「WORLD OF NIGHT」— final-boss aura",
      hp: 100, damage: 1, crit: 0.15, composure: 0, defense: 0,
      palette: { H:"#f7d154", S:"#f7d7b5", C:"#8f1020", P:"#17130e", A:"#ff3b57", E:"#8f1020", W:"#fffdf7" } }
  ];
  // 16x22 pixel sprites. H hair S skin C clothes P pants A aura/accent W white E eyes.
  const SPRITE_BASE = [
    "......HHHH......",
    "....HHHHHHHH....",
    "...HHHHHHHHHH...",
    "...HHSSSSSSHH...",
    "...SSSSSSSSSS...",
    "...SEESSEESSS...",
    "...SSSSSSSSSS...",
    "....SSWWWWSS....",
    ".....SSSSSS.....",
    "..AACCCCCCCCAA..",
    ".AACCCCCCCCCCAA.",
    ".ASCCCCCCCCCCSA.",
    ".ASCCCCCCCCCCSA.",
    "..AACCCCCCCCAA..",
    "....CCCCCCCC....",
    "....PPP..PPP....",
    "....PPP..PPP....",
    "....PPP..PPP....",
    "...PPP....PPP...",
    "...PPP....PPP...",
    "..AAAA....AAAA..",
    ".AAAAA....AAAAA."
  ];
  const SPRITE_VARIANTS = {
    "cap-crusader": { 0:"...AAAAAAAAAA...", 1:"..AAAAAAAAAAAAA.", 2:"...HHSSSSSSHH...", 8:"..AACCCWWCCCAA..", 10:".ASCCAAAAAACCSA.", 13:"...CCAAAAAACC..." },
    "spin-rider": { 0:"....HHHHHHHH....", 1:"..HHHHHHHHHHHH..", 8:"..AACCCCCCCCAA..", 10:"AASCCAAAAAACCS..", 11:"AASCCCCCCCCCC...", 13:"...CCAAAAAACC..." },
    "nail-gunner": { 0:".....HHHHHH.....", 2:"...HHHHHHHHHH...", 9:".AACCCCCCCCCCAA.", 11:".ASCCCCCCCCCCAA.", 12:".ASCCCCCCCCCCAA.", 13:"...CCAAAAAACC..." },
    "quiet-killer": { 0:"....HHHHHHHH....", 1:"...HHHHHHHHHH...", 2:"..HHSSSSSSSSHH..", 8:"..AACCCCCCCCAA..", 10:".ASCCAAAAAACCSA.", 13:"...CCAAAAAACC..." },
    "string-fighter": { 0:".....HHHHHH.....", 9:"A.ACCCCCCCCCC.A.", 11:"AASCCCCCCCCCCSAA", 13:"A.ACCCCCCCCCC.A." },
    "vampire-lord": { 0:"...HH..HH..HH...", 1:"..HHHHHHHHHHHH..", 6:"....SSWWWWSS....", 7:"....SSWSSWSS....", 8:"AAACCCCCCCCCAAA".slice(0,16), 10:"AASCCAAAAAACCSAA", 13:"...CCAAAAAACC..." }
  };
  function characterSprite(id) {
    const rows = [...SPRITE_BASE];
    const variant = SPRITE_VARIANTS[id] || {};
    Object.entries(variant).forEach(([i, row]) => { rows[Number(i)] = row.padEnd(16, ".").slice(0, 16); });
    return rows;
  }
  function getCharacter(id) {
    return CHARACTERS.find((c) => c.id === id) || CHARACTERS[0];
  }

  function getFormat(id) {
    return FORMATS.find((f) => f.id === id) || FORMATS[0];
  }
  function getBossLevel(id) {
    return BOSS_LEVELS.find((b) => b.id === id) || BOSS_LEVELS[1];
  }

  const words = (text) => String(text || "").toLowerCase().match(/[a-z0-9']+/g) || [];
  const STOP = new Set("the a an and or of to in is it you your we our this that with for on are was were be been have has had will would can could should from at by as not but".split(" "));
  const contentWords = (text) => words(text).filter((w) => w.length > 2 && !STOP.has(w));

  // Which planned note points were actually spoken. A note counts as
  // covered when at least half its content words appear in speech.
  function notesCoverage(notes, transcript) {
    const spoken = new Set(words(transcript));
    const items = (notes || []).map((note, i) => {
      const text = typeof note === "string" ? note : note?.text || "";
      const keys = [...new Set(contentWords(text))];
      const hit = keys.filter((w) => spoken.has(w)).length;
      const ratio = keys.length ? hit / keys.length : 0;
      return { slide: i + 1, text, covered: keys.length > 0 && ratio >= 0.5, ratio: Math.round(ratio * 100) / 100 };
    }).filter((n) => n.text.trim());
    const covered = items.filter((n) => n.covered).length;
    return { items, covered, total: items.length, percent: items.length ? Math.round((covered / items.length) * 100) : null };
  }

  // Reading-slides detection: share of slide content words echoed
  // verbatim in speech, in long runs. High overlap = reading aloud.
  function readingScore(slideText, transcript) {
    const slide = contentWords(slideText);
    if (slide.length < 8) return { overlap: 0, reading: false };
    const spoken = new Set(words(transcript));
    const hit = slide.filter((w) => spoken.has(w)).length;
    const overlap = Math.round((hit / slide.length) * 100) / 100;
    return { overlap, reading: overlap >= 0.72 };
  }

  // Pace vs the slide budget. "Ahead" only once you have actually
  // reached a later slide early — comparing elapsed time to the END
  // of the current slide labelled everyone "Ahead" seconds in.
  // "Behind" once you overrun the current slide's budget + tolerance.
  function paceState(elapsedSec, targetSec, slideIndex, slideCount) {
    if (!targetSec || !slideCount) return { state: "on", label: "On pace", drift: 0 };
    const perSlide = targetSec / slideCount;
    const tolerance = Math.max(10, targetSec * 0.12);
    const slideStart = perSlide * slideIndex;
    const slideEnd = perSlide * (slideIndex + 1);
    if (elapsedSec > slideEnd + tolerance) {
      return { state: "behind", label: "Behind pace", drift: Math.round(elapsedSec - slideEnd) };
    }
    if (slideIndex > 0 && elapsedSec < slideStart - tolerance) {
      return { state: "ahead", label: "Ahead of pace", drift: Math.round(elapsedSec - slideStart) };
    }
    return { state: "on", label: "On pace", drift: Math.round(elapsedSec - slideStart) };
  }

  const clamp10 = (n) => Math.max(1, Math.min(10, Math.round(n * 10) / 10));

  // Deterministic local rubric. Labelled local in UI; never dressed
  // up as AI. Inputs: transcript, slides [{text,notes,seconds,spoken}]
  function scorePresentationLocally(input) {
    const transcript = input?.transcript || "";
    const slides = input?.slides || [];
    const target = input?.targetSeconds || 300;
    const duration = input?.durationSeconds || 0;
    const w = words(transcript);
    const sentences = String(transcript).split(/[.!?]+/).filter((s) => s.trim().length > 3);
    const first = sentences[0] || "";
    const hookWords = ["imagine", "what if", "why", "never", "every", "stop", "problem", "question", "story", "remember"];
    let hook = 4.5 + Math.min(3, hookWords.filter((h) => first.toLowerCase().includes(h)).length * 1.2)
      + (first.split(/\s+/).length >= 4 && first.split(/\s+/).length <= 22 ? 1.5 : 0);
    const transitions = ["first", "second", "next", "then", "because", "so", "finally", "however", "for example", "in short"];
    const lower = transcript.toLowerCase();
    let flow = 4 + Math.min(3.5, transitions.filter((t) => lower.includes(t)).length * 0.7);
    const spokenSlides = slides.filter((s) => (s.spoken || "").trim().length > 10).length;
    if (slides.length) flow += (spokenSlides / slides.length) * 2 - 0.5;
    const avgSentence = sentences.length ? w.length / sentences.length : 0;
    let clarity = avgSentence >= 8 && avgSentence <= 20 ? 7.5 : avgSentence > 0 ? 5.5 : 2;
    const fillers = (lower.match(/\b(um|uh|like|you know|basically|actually)\b/g) || []).length;
    clarity -= Math.min(2.5, fillers * 0.25);
    let timing = 6;
    if (duration > 0 && target > 0) {
      const ratio = duration / target;
      timing = ratio >= 0.8 && ratio <= 1.1 ? 8.5 : ratio >= 0.6 && ratio <= 1.3 ? 6.5 : 4;
    }
    const rambling = slides.filter((s) => target && slides.length && s.seconds > (target / slides.length) * 2.2);
    timing -= Math.min(2, rambling.length);
    const last = sentences[sentences.length - 1] || "";
    let takeaway = 4 + (/(try|start|remember|so|in short|takeaway|ask|join|build)/i.test(last) ? 2.5 : 0)
      + (last.split(/\s+/).length >= 5 ? 1 : 0);
    // Coverage is per slide: a note only counts when its points were
    // spoken ON that slide, and slides never presented are excluded
    // from the total instead of silently counting as missed.
    const coverageItems = slides.map((slide, i) => {
      const text = slide.notes || "";
      if (!text.trim()) return null;
      const hasSegment = slide.spoken !== undefined || slide.seconds !== undefined;
      const presented = !hasSegment || (slide.seconds || 0) > 0 || (slide.spoken || "").trim().length > 0;
      const item = notesCoverage([text], hasSegment ? (slide.spoken || "") : transcript).items[0];
      return { slide: i + 1, text, covered: Boolean(presented && item?.covered),
        ratio: item?.ratio || 0, presented };
    }).filter(Boolean);
    const presentedItems = coverageItems.filter((n) => n.presented);
    const coveredCount = presentedItems.filter((n) => n.covered).length;
    const coverage = {
      items: coverageItems, covered: coveredCount, total: presentedItems.length,
      percent: presentedItems.length ? Math.round((coveredCount / presentedItems.length) * 100) : null,
      notPresented: coverageItems.length - presentedItems.length
    };
    if (coverage.percent !== null) flow += (coverage.percent / 100) * 1 - 0.3;
    const reading = slides.map((s, i) => ({ slide: i + 1, ...readingScore(s.text, s.spoken || transcript) }))
      .filter((r) => r.reading);
    clarity -= Math.min(2, reading.length * 0.8);
    const scores = {
      hook: clamp10(hook), slideFlow: clamp10(flow), clarity: clamp10(clarity),
      timing: clamp10(timing), takeaway: clamp10(takeaway)
    };
    const weakest = Object.entries(scores).sort((a, b) => a[1] - b[1])[0][0];
    const fixes = {
      hook: "Open mid-problem: one sharp sentence before any background.",
      slideFlow: "Signpost every slide change: 'so', 'next', 'that means'.",
      clarity: "Shorter sentences. One idea, one breath, move on.",
      timing: "Budget each slide before you start; cut the rambling slide in half.",
      takeaway: "End with one action the audience can do today."
    };
    return { scores, weakest, fix: fixes[weakest], coverage, reading, rambling: rambling.map((s, i) => slides.indexOf(s) + 1) };
  }

  // Boss damage from an answer: substance, structure, confidence
  // signals minus fillers. Deterministic, labelled as game scoring.
  function bossDamage(answer, levelId, characterId, rng) {
    const level = getBossLevel(levelId);
    const character = getCharacter(characterId);
    const w = words(answer);
    const lower = String(answer || "").toLowerCase();
    const fillers = (lower.match(/\b(um|uh|like|you know|maybe|i guess|sort of)\b/g) || []).length;
    const evidence = (lower.match(/\b(because|for example|data|result|tested|measured|specifically|in our|we found)\b/g) || []).length;
    let power = Math.min(1, w.length / 70) * 0.55 + Math.min(0.3, evidence * 0.1) + (w.length >= 25 ? 0.15 : 0);
    power -= Math.min(0.35, fillers * 0.06);
    power = Math.max(0.05, Math.min(1, power));
    const roll = typeof rng === "function" ? rng() : Math.random();
    const crit = power >= 0.45 && roll < character.crit;
    let damage = Math.round((8 + power * 26) * character.damage * (crit ? 1.8 : 1));
    const strong = power >= 0.55;
    const counter = strong ? 0 : Math.round(level.damage * (1 - (character.defense || 0)));
    return { damage, strong, crit, power: Math.round(power * 100) / 100, counter,
      heal: strong && character.heal ? character.heal : 0 };
  }

  // One boss strike. This is the ONLY path app.js uses to turn an
  // answer into damage, and it deliberately takes no round/coverage
  // inputs: every fighter hits exactly as hard (equal stats promise).
  // Ability text is flavour; there are no hidden character bonuses.
  function bossStrikeOutcome(answer, levelId, characterId, rng) {
    return bossDamage(answer, levelId, characterId, rng);
  }

  // Short human title for a slide. PDF text arrives as one long
  // space-joined string, so splitting on newline/period alone made
  // the "title" the whole first slide.
  function slideTitle(text, fallback) {
    const clean = String(text || "").replace(/\s+/g, " ").trim()
      .replace(/^slide\s+\d+\s*[:.\-]\s*/i, "");
    if (!clean) return fallback || "";
    const firstLine = String(text || "").split(/\n/).map((l) => l.trim()).find(Boolean) || "";
    const line = firstLine.replace(/^slide\s+\d+\s*[:.\-]\s*/i, "");
    if (line && line.length <= 70) return line;
    const sentence = clean.split(/(?<=[.!?])\s+/)[0] || clean;
    if (sentence.length <= 70) return sentence.replace(/[.!?]+$/, "");
    const words = clean.split(" ").slice(0, 8).join(" ");
    return `${words}…`;
  }
  function deckTitle(slides, deckName) {
    const fromSlide = slideTitle(slides?.[0]?.text, "");
    if (fromSlide) return fromSlide;
    return String(deckName || "My presentation").replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim() || "My presentation";
  }

  // Deterministic fallback boss questions from slide/content text.
  // Labelled in UI when AI questions are unavailable.
  function fallbackBossQuestions(slides, topic, levelId) {
    const level = getBossLevel(levelId);
    const titles = (slides || []).map((s) => slideTitle(s.text, "")).filter((t) => t.length > 4);
    const base = titles.length ? titles : [topic || "your presentation"];
    const templates = level.id === "external"
      ? [
          (t) => `You claim "${t}". What evidence would prove you wrong?`,
          (t) => `Defend "${t}" without using the words on the slide.`,
          (t) => `Everyone says "${t}". Why should this panel believe you?`,
          (t) => `What did you leave out about "${t}", and why?`,
          (t) => `If "${t}" fails in the real world, what breaks first?`
        ]
      : [
          (t) => `Explain "${t}" in your own words. No reading.`,
          (t) => `Why does "${t}" matter? Give one concrete example.`,
          (t) => `What is the weakest part of "${t}"?`,
          (t) => `How would you defend "${t}" to a skeptic?`,
          (t) => `What happens next after "${t}"?`
        ];
    return templates.map((fn, i) => ({ question: fn(base[i % base.length]), slide: (i % base.length) + 1, source: "local" }));
  }

  // --- PPTX: minimal zip reader (stored + deflate via DecompressionStream)
  function parseZipEntries(buffer) {
    const view = new DataView(buffer);
    const bytes = new Uint8Array(buffer);
    let eocd = -1;
    for (let i = bytes.length - 22; i >= 0 && i > bytes.length - 66000; i--) {
      if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error("Not a valid PPTX/ZIP file.");
    const count = view.getUint16(eocd + 10, true);
    let offset = view.getUint32(eocd + 16, true);
    const entries = [];
    const decoder = new TextDecoder();
    for (let n = 0; n < count; n++) {
      if (view.getUint32(offset, true) !== 0x02014b50) break;
      const method = view.getUint16(offset + 10, true);
      const compSize = view.getUint32(offset + 20, true);
      const nameLen = view.getUint16(offset + 28, true);
      const extraLen = view.getUint16(offset + 30, true);
      const commentLen = view.getUint16(offset + 32, true);
      const localOffset = view.getUint32(offset + 42, true);
      const name = decoder.decode(bytes.slice(offset + 46, offset + 46 + nameLen));
      entries.push({ name, method, compSize, localOffset });
      offset += 46 + nameLen + extraLen + commentLen;
    }
    return entries;
  }

  async function readZipEntry(buffer, entry) {
    const view = new DataView(buffer);
    const bytes = new Uint8Array(buffer);
    const nameLen = view.getUint16(entry.localOffset + 26, true);
    const extraLen = view.getUint16(entry.localOffset + 28, true);
    const start = entry.localOffset + 30 + nameLen + extraLen;
    const data = bytes.slice(start, start + entry.compSize);
    if (entry.method === 0) return data;
    if (entry.method === 8 && typeof DecompressionStream !== "undefined") {
      const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
      return new Uint8Array(await new Response(stream).arrayBuffer());
    }
    throw new Error("Unsupported PPTX compression in this browser.");
  }

  function xmlText(xml) {
    const runs = [...String(xml).matchAll(/<a:t>([^<]*)<\/a:t>/g)].map((m) => m[1]);
    const paras = String(xml).split(/<\/a:p>/).map((p) =>
      [...p.matchAll(/<a:t>([^<]*)<\/a:t>/g)].map((m) => m[1]).join("")).filter((t) => t.trim());
    return (paras.length ? paras.join("\n") : runs.join(" "))
      .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'");
  }

  async function parsePptx(arrayBuffer) {
    const entries = parseZipEntries(arrayBuffer);
    const slideEntries = entries.filter((e) => /^ppt\/slides\/slide\d+\.xml$/.test(e.name))
      .sort((a, b) => Number(a.name.match(/(\d+)/)[1]) - Number(b.name.match(/(\d+)/)[1]));
    if (!slideEntries.length) throw new Error("No slides found in that PPTX.");
    const decoder = new TextDecoder();
    const slides = [];
    for (const entry of slideEntries) {
      const num = Number(entry.name.match(/(\d+)/)[1]);
      const xml = decoder.decode(await readZipEntry(arrayBuffer, entry));
      let notes = "";
      const noteEntry = entries.find((e) => e.name === `ppt/notesSlides/notesSlide${num}.xml`);
      if (noteEntry) {
        notes = xmlText(decoder.decode(await readZipEntry(arrayBuffer, noteEntry)))
          .split("\n").filter((line) => !/^\d+$/.test(line.trim())).join("\n");
      }
      slides.push({ text: xmlText(xml), notes, image: null });
    }
    return slides;
  }

  const BOSS_SPRITE = [
    "....HHHHHHHH....",
    "..HHHHHHHHHHHH..",
    "..HHSSSSSSSSHH..",
    "..HSSSSSSSSSSH..",
    "..SSSEESEESSSS..",
    "..SSSSSSSSSSSS..",
    "...SSSWWWWSSS...",
    "....SSSSSSSS....",
    "..AACCCCCCCCAA..",
    ".AACCCWWWWCCCAA.",
    ".ASCCCWWWWCCCSA.",
    ".ASCCCCCCCCCCSA.",
    "..ACCCCCCCCCCA..",
    "...CCAAAAAACCC..".slice(0,16),
    "...PPP....PPP...",
    "...PPP....PPP...",
    "...PPP....PPP...",
    "..PPPP....PPPP..",
    "..PPPP....PPPP..",
    ".AAAAA....AAAAA.",
    ".AAAAA....AAAAA.",
    "................"
  ];
  const BOSS_PALETTE = { H:"#e8e3d9", S:"#e8b08a", C:"#17130e", P:"#2b2b3a", A:"#ff3b57", E:"#ff3b57", W:"#fffdf7" };
  const api = { BOSS_SPRITE, BOSS_PALETTE,
    FORMATS, PROMPTS, PHASES, TARGETS, BOSS_LEVELS,
    getFormat, getBossLevel, CHARACTERS, getCharacter, characterSprite, notesCoverage, readingScore, paceState,
    scorePresentationLocally, bossDamage, bossStrikeOutcome, slideTitle, deckTitle, fallbackBossQuestions,
    parseZipEntries, xmlText, parsePptx
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.SpeakUpPresentation = api;
})(typeof window !== "undefined" ? window : globalThis);
