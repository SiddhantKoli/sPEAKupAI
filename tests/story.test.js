const test = require("node:test");
const assert = require("node:assert/strict");
const story = require("../story.js");

test("story formats and pools are complete", () => {
  assert.deepEqual(story.STORY_FORMATS.map((f) => f.id), ["personal", "fiction", "words", "twist"]);
  assert.deepEqual(story.STORY_DURATIONS, [60, 120, 180]);
  assert.ok(story.FICTION_STARTERS.length >= 15);
  assert.ok(story.TWIST_CARDS.length >= 15);
  assert.ok(story.STORY_WORDS.length >= 30);
  assert.equal(story.getFormat("nope").id, "personal");
});

test("splitStoryMap divides a story into thirds", () => {
  const map = story.splitStoryMap(
    "One morning I missed the bus. The road was empty and cold. " +
    "Then a stranger stopped his bicycle. Suddenly the rain started falling hard. " +
    "We rode through the storm together. Since then I always leave early."
  );
  assert.match(map.beginning, /missed the bus/);
  assert.match(map.turn, /stranger|rain/);
  assert.match(map.ending, /leave early/);
});

test("local story scoring rewards shape and punishes throat-clearing", () => {
  const strong = story.scoreStoryLocally(
    "The train stopped between stations and the lights went out. My heart was shaking in the dark. " +
    "Then a stranger whispered my name. Suddenly the doors slammed open and cold rain rushed in. " +
    "I grabbed my bag and ran through the wet tunnel. Since then I never ignore a quiet stranger."
  );
  for (const key of ["hook", "arc", "detail", "payoff"]) {
    assert.ok(strong.scores[key] >= 1 && strong.scores[key] <= 10, key);
  }
  assert.ok(strong.scores.arc >= 6);
  assert.ok(["beginning", "turn", "ending"].includes(strong.map.weakest));
  assert.ok(strong.map.fix.length > 10);

  const weak = story.scoreStoryLocally("Today I am going to tell a story about my day. It was fine. Then I went home. That is it.");
  assert.ok(weak.scores.hook < strong.scores.hook);
});

test("empty transcript scores floor, never NaN", () => {
  const empty = story.scoreStoryLocally("");
  assert.deepEqual(empty.scores, { hook: 1, arc: 1, detail: 1, payoff: 1 });
});

test("every twist maps to a valid pixel scene", () => {
  const decks = [...story.TWIST_CARDS, ...story.EDGY_TWIST_CARDS];
  assert.ok(story.EDGY_TWIST_CARDS.length >= 10);
  for (const card of decks) {
    assert.equal(typeof card.text, "string");
    assert.ok(card.text.length > 10, card.text);
    assert.ok(story.TWIST_SCENES[card.scene], `${card.text} -> ${card.scene}`);
    assert.equal(story.twistSceneFor(card.text), card.scene);
  }
  assert.equal(story.twistSceneFor("unknown twist"), "burst");
});

test("pixel scenes are 16x16 frames in the theme palette", () => {
  const scenes = Object.entries(story.TWIST_SCENES);
  assert.ok(scenes.length >= 8);
  for (const [name, frames] of scenes) {
    assert.ok(frames.length >= 2 && frames.length <= 4, name);
    for (const frame of frames) {
      assert.equal(frame.length, 16, name);
      for (const row of frame) {
        assert.equal(row.length, 16, `${name}: ${row}`);
        for (const ch of row) {
          assert.ok(ch === "." || story.TWIST_PALETTE[ch], `${name} char ${ch}`);
        }
      }
    }
    // Frames must actually differ, or there is no animation.
    assert.ok(new Set(frames.map((f) => f.join(""))).size > 1, name);
  }
});

test("tiny story cannot earn mid-range local scores", () => {
  const tiny = story.scoreStoryLocally("Suddenly the red door slammed shut!");
  for (const key of ["hook", "arc", "detail", "payoff"]) {
    assert.ok(tiny.scores[key] <= 4, `${key}=${tiny.scores[key]}`);
  }
});
