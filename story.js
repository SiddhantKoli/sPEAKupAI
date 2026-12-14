// Storytelling mode data and pure helpers.
//
// Loaded before app.js (window.SpeakUpStory) and required by tests
// (module.exports). Everything here is deterministic and side-effect
// free: prompt pools, the local story rubric heuristics, and the
// story-map split. No fake AI scores — local scores are labelled
// local by the caller, and the AI path only replaces them when the
// server actually returns story scores.
(function (root) {
  "use strict";

  const STORY_FORMATS = [
    {
      id: "personal",
      name: "My Story",
      blurb: "A real memory. Beginning, turn, ending.",
      label: "Storytelling · My Story"
    },
    {
      id: "fiction",
      name: "Fiction Starter",
      blurb: "We give the opening line. You invent the rest.",
      label: "Storytelling · Fiction Starter"
    },
    {
      id: "words",
      name: "3 Words",
      blurb: "Three random words. Weave all three into one story.",
      label: "Storytelling · 3 Words"
    },
    {
      id: "twist",
      name: "Twist Mode",
      blurb: "Start a story. Halfway, a twist card changes everything.",
      label: "Storytelling · Twist Mode"
    }
  ];

  const STORY_DURATIONS = [60, 120, 180];

  // Fiction opening lines: each one drops the teller mid-scene so the
  // hook is built in and shy tellers don't need a personal memory.
  const FICTION_STARTERS = [
    "The train stopped between stations, and the lights went out.",
    "The letter arrived twenty years late, addressed in her own handwriting.",
    "Nobody in the village remembered building the door in the hill.",
    "The last bus left without him, but his bag was still on it.",
    "She opened the shop that morning and found every clock stopped at 7:13.",
    "The dog came home wearing a collar with a phone number from another country.",
    "He had exactly one hour to return the key before anyone noticed it was gone.",
    "The photograph showed the whole family — plus one person nobody recognised.",
    "When the rain finally stopped, the river was flowing the wrong way.",
    "The old lighthouse keeper swore the light had answered him back.",
    "Her grandmother's recipe book had one page glued shut, marked 'never again'.",
    "The elevator stopped on a floor that wasn't on the buttons.",
    "Every mirror in the house showed the room a second too late.",
    "The pilot announced they would be landing somewhere that wasn't on the map.",
    "He bought the umbrella from a stranger who said, 'You'll know when to open it.'"
  ];

  // Twist cards, revealed halfway through a Twist Mode story.
  const TWIST_CARDS = [
    "Now something goes wrong — badly wrong.",
    "A stranger arrives who knows your name.",
    "The thing you were counting on disappears.",
    "You realise you misunderstood everything so far.",
    "Someone you trusted was lying all along.",
    "The clock is suddenly against you — you have minutes left.",
    "You find something that changes what this story is about.",
    "The person you were avoiding walks straight toward you.",
    "It starts raining — and that changes the plan completely.",
    "You have to choose: save one thing, lose the other.",
    "A phone call brings news you never expected.",
    "The door you came through is now locked.",
    "Everyone else knew the secret except you.",
    "Your biggest problem turns out to be your only way out.",
    "You wake up — but only half of it was a dream."
  ];

  // Concrete nouns for 3 Words: easy to picture, easy to weave in.
  // (The generic word pool is abstract — Freedom, Trust — which makes
  // for weak stories, so story mode keeps its own concrete pool.)
  const STORY_WORDS = [
    "lantern", "ticket", "bridge", "mirror", "storm", "garden", "rocket",
    "puzzle", "harbour", "candle", "compass", "market", "window", "coffee",
    "bicycle", "umbrella", "staircase", "envelope", "violin", "island",
    "thunder", "library", "key", "river", "mountain", "train", "shadow",
    "feather", "clock", "map", "door", "boat", "fire", "snow", "letter",
    "camera", "ring", "tower", "forest", "ocean"
  ];

  function getFormat(id) {
    return STORY_FORMATS.find((format) => format.id === id) || STORY_FORMATS[0];
  }

  const api = {
    STORY_FORMATS,
    STORY_DURATIONS,
    FICTION_STARTERS,
    TWIST_CARDS,
    STORY_WORDS,
    getFormat
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.SpeakUpStory = api;
})(typeof window !== "undefined" ? window : globalThis);
