// Curated question packs and the deterministic daily plan.
//
// Packs are fixed lists of prompts. Picking a pack draws prompts from that
// pack instead of the random pool; difficulty and timer still apply exactly
// as they do for random prompts.
//
// The daily plan is deterministic per calendar date: the same date (and the
// same difficulty) always produces the same three prompts, for everyone.
// It is derived only from the date key, never from Math.random or stored
// state, so there is nothing to sync and nothing to reset.
(function (root) {
  "use strict";

  // Each pack is single-mode so it slots into the existing practice flow:
  // the pack's mode becomes the round's mode, and the prompt text is fixed.
  const QUESTION_PACKS = [
    {
      id: "interview-ready",
      name: "Interview Ready",
      blurb: "Classic interview questions, sharpened for practice.",
      mode: "interview",
      label: "Interview pack",
      prompts: [
        "Tell me about a time you turned a failure into a lesson.",
        "Why should we hire you over every other candidate?",
        "Describe a time you led a team through a difficult change.",
        "What is the hardest problem you have solved at work or school?",
        "Tell me about a time you disagreed with a manager — and what happened.",
        "Where do you see yourself in three years, and why?",
        "Describe a time you had to learn something completely new, fast.",
        "What would your teammates say is your biggest strength?",
        "Tell me about a project you are proud of — and what you would do differently.",
        "How do you handle it when a deadline suddenly moves forward?"
      ]
    },
    {
      id: "debate-club",
      name: "Debate Club",
      blurb: "Take a side and defend it, even when it is not yours.",
      mode: "debate",
      label: "Debate pack",
      prompts: [
        "School should start later in the day. Argue for it.",
        "Social media does more harm than good. Argue against it.",
        "Every student should learn to code. Argue for it.",
        "A four-day workweek would make people happier and more productive. Argue for it.",
        "Books will disappear within a generation. Argue against it.",
        "Money can buy happiness. Argue for it.",
        "Homework should be banned. Argue against it.",
        "Robots should pay taxes. Argue for it.",
        "Fame is more of a burden than a reward. Argue for it.",
        "People should vote from the age of sixteen. Argue against it."
      ]
    },
    {
      id: "storytelling",
      name: "Storytelling",
      blurb: "Short personal stories — a beginning, a turn, an ending.",
      mode: "topic",
      label: "Storytelling pack",
      prompts: [
        "Tell the story of a time you got completely lost — and what you found.",
        "Describe the bravest thing you have ever done, moment by moment.",
        "Tell the story of a small kindness that changed your day.",
        "Describe a place from your childhood as if we were standing in it.",
        "Tell the story of a plan that went wrong — and turned out better.",
        "Describe the most nervous you have ever felt, and how it ended.",
        "Tell the story of someone who believed in you before you believed in yourself.",
        "Describe a meal you will never forget, and who was at the table.",
        "Tell the story of the first time you felt truly proud of yourself.",
        "Describe a stranger you still think about, and why they stayed with you."
      ]
    },
    {
      id: "presentation",
      name: "Presentation",
      blurb: "Open with a hook, explain one idea, and give your audience a takeaway.",
      mode: "topic",
      label: "Presentation pack",
      prompts: [
        "Present a small idea that could make your school or community better. Start with the problem, explain your idea, and end with one clear action.",
        "Teach an audience something you know well. Open with a surprising fact, show how it works, and leave them with one thing to try.",
        "Introduce a project you are proud of. Explain the challenge, the choices you made, and what changed because of it.",
        "Give a two-minute presentation on a book, film, or game you recommend. Hook us, make your case, and close with who would enjoy it.",
        "Pitch a useful invention. Show the problem, describe how it works, and explain why people should care.",
        "Present a place you know well to someone who has never visited. Help them picture it and end with one reason to go.",
        "Explain a topic that is often misunderstood. Name the misconception, clarify it with an example, and close with the main takeaway.",
        "Give a short talk on a skill you learned. Explain why you started, what practice looked like, and what you would tell a beginner."
      ]
    }
  ];

  function getPack(id) {
    return QUESTION_PACKS.find((pack) => pack.id === id) || null;
  }

  // Difficulty really changes the draw: easier rounds stay in the first
  // half of the pack, harder rounds move into the later, tougher prompts.
  // Within that window prompts are taken in order (cursor), never random
  // with replacement, so a pack cannot repeat until its window wraps.
  function packWindow(pack, difficulty) {
    const prompts = pack?.prompts || [];
    if (!prompts.length) return [];
    const half = Math.ceil(prompts.length / 2);
    if (difficulty === "Easy") return prompts.slice(0, half);
    if (difficulty === "Hard") return prompts.slice(half);
    if (difficulty === "Expert") return prompts.slice(Math.floor(prompts.length * 2 / 3));
    return prompts.slice();
  }
  function packPromptAt(pack, difficulty, cursor) {
    const win = packWindow(pack, difficulty);
    if (!win.length) return null;
    const index = ((Number(cursor) || 0) % win.length + win.length) % win.length;
    return { text: win[index], index, total: win.length };
  }

  // FNV-1a hash: turns a "YYYY-MM-DD" date key into a stable 32-bit seed.
  function hashSeed(text) {
    let hash = 0x811c9dc5;
    for (let i = 0; i < text.length; i += 1) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return hash >>> 0;
  }

  // mulberry32: a tiny deterministic PRNG. Same seed, same sequence.
  function mulberry32(seed) {
    let state = seed >>> 0;
    return function next() {
      state = (state + 0x6d2b79f5) >>> 0;
      let value = state;
      value = Math.imul(value ^ (value >>> 15), value | 1);
      value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
  }

  // The daily plan: one word, one topic, and one situation or debate prompt.
  // `pools` is the app's prompts object (mode -> difficulty -> prompt list);
  // the difficulty is the one the user has picked, defaulting to Medium.
  // Returns [{ mode, difficulty, text }] — three items, same order every day.
  function getDailyPlan(dateKey, difficulty, pools) {
    const safeDifficulty = ["Easy", "Medium", "Hard", "Expert"].includes(difficulty) ? difficulty : "Medium";
    const rng = mulberry32(hashSeed(String(dateKey)));
    const thirdMode = rng() < 0.5 ? "situation" : "debate";
    const modes = ["word", "topic", thirdMode];
    return modes.map((mode) => {
      const pool = (pools && pools[mode] && pools[mode][safeDifficulty]) || [];
      const text = pool.length ? pool[Math.floor(rng() * pool.length)] : "";
      return { mode, difficulty: safeDifficulty, text };
    });
  }

  const api = { QUESTION_PACKS, getPack, getDailyPlan, hashSeed, mulberry32, packWindow, packPromptAt };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.SpeakUpPacks = api;
})(typeof window !== "undefined" ? window : globalThis);
