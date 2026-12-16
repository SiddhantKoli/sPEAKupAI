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

  // Twist cards, revealed halfway through a Twist Mode story. Each
  // twist maps to a pixel-animation scene (see TWIST_SCENES below);
  // several twists share a scene. Text is unchanged from the
  // original plain-text cards so saved history still matches.
  const TWIST_CARDS = [
    { text: "Now something goes wrong — badly wrong.", scene: "burst" },
    { text: "A stranger arrives who knows your name.", scene: "stranger" },
    { text: "The thing you were counting on disappears.", scene: "poof" },
    { text: "You realise you misunderstood everything so far.", scene: "burst" },
    { text: "Someone you trusted was lying all along.", scene: "burst" },
    { text: "The clock is suddenly against you — you have minutes left.", scene: "clock" },
    { text: "You find something that changes what this story is about.", scene: "poof" },
    { text: "The person you were avoiding walks straight toward you.", scene: "stranger" },
    { text: "It starts raining — and that changes the plan completely.", scene: "rain" },
    { text: "You have to choose: save one thing, lose the other.", scene: "choice" },
    { text: "A phone call brings news you never expected.", scene: "phone" },
    { text: "The door you came through is now locked.", scene: "door" },
    { text: "Everyone else knew the secret except you.", scene: "poof" },
    { text: "Your biggest problem turns out to be your only way out.", scene: "door" },
    { text: "You wake up — but only half of it was a dream.", scene: "clock" }
  ];

  // Edgy / uncanny twist deck: psychological, no gore. Drawn only
  // when the EDGY toggle is on in Twist Mode setup.
  const EDGY_TWIST_CARDS = [
    { text: "You are the villain of this story. You just realised.", scene: "shadow" },
    { text: "The person helping you caused the problem.", scene: "glitch" },
    { text: "Everyone is acting normal. Too normal. They know.", scene: "stranger" },
    { text: "You have to betray someone to survive this.", scene: "heart" },
    { text: "The happy memory was a lie you told yourself.", scene: "glitch" },
    { text: "You wake up. Same morning. Again. Nobody else remembers.", scene: "loop" },
    { text: "The stranger has your face.", scene: "shadow" },
    { text: "You get exactly what you wanted. It costs someone else everything.", scene: "choice" },
    { text: "Nobody can hear you anymore. Keep talking.", scene: "phone" },
    { text: "The door opens. You wish it hadn't.", scene: "door" },
    { text: "You are the only one who remembers it differently.", scene: "glitch" },
    { text: "Your reflection is smiling. You are not.", scene: "shadow" },
    { text: "Everyone keeps calling you by the wrong name. The same wrong name.", scene: "stranger" },
    { text: "The exit sign points back the way you came. Every time.", scene: "loop" }
  ];

  // Scene for a twist text (retells and old saved history carry only
  // the text). Unknown twists fall back to the burst scene.
  function twistSceneFor(text) {
    const card = [...TWIST_CARDS, ...EDGY_TWIST_CARDS].find((item) => item.text === text);
    return card ? card.scene : "burst";
  }

  // Pixel-animation scenes for twist cards: code-drawn 16x16
  // sprites, 3 frames each, theme palette only. No image assets.
  // Chars: K ink, W paper, Y yellow, R red, B blue, S soft.
  const TWIST_PALETTE = {
    K: "#111111", W: "#fffdf7", Y: "#ffd166",
    R: "#ed3447", B: "#465cf4", S: "#ece7db"
  };
  const TWIST_SCENES = {
    rain: [
      [
        "................",
        "....KKKKKKKK....",
        "..KKSSSSSSSSKK..",
        ".KSSSSSSSSSSSSK.",
        ".KSSSSSSSSSSSSK.",
        "..KKKKKKKKKKKK..",
        "................",
        "..B...B...B.....",
        "...B...B...B....",
        "..B...B...B.....",
        "...B...B...B....",
        "..B...B...B.....",
        "................",
        "....BBBBBBBB....",
        "..BB..BBBB..BB..",
        "................"
      ],
      [
        "................",
        "....KKKKKKKK....",
        "..KKSSSSSSSSKK..",
        ".KSSSSSSSSSSSSK.",
        ".KSSSSSSSSSSSSK.",
        "..KKKKKKKKKKKK..",
        "................",
        "...B...B...B....",
        "....B...B...B...",
        "...B...B...B....",
        "....B...B...B...",
        "...B...B...B....",
        "................",
        "....BBBBBBBB....",
        "..BB..BBBB..BB..",
        "................"
      ],
      [
        "................",
        "....KKKKKKKK....",
        "..KKSSSSSSSSKK..",
        ".KSSSSSSSSSSSSK.",
        ".KSSSSSSSSSSSSK.",
        "..KKKKKKKKKKKK..",
        "................",
        "....B...B...B...",
        "..B...B...B.....",
        "....B...B...B...",
        "..B...B...B.....",
        "....B...B...B...",
        "................",
        "...BBBBBBBBBB...",
        ".BB...BBBB...BB.",
        "................"
      ]
    ],
    door: [
      [
        "..KKKKKKKKKKKK..",
        "..KRRRRRRRRRRK..",
        "..KRKKKKKKKKRK..",
        "..KRKWWWWWWKRK..",
        "..KRKWKKKKWKRK..",
        "..KRKWKYYKWKRK..",
        "..KRKWKYYKWKRK..",
        "..KRKWKKKKWKRK..",
        "..KRKWWWWWWKRK..",
        "..KRKKKKKKKKRK..",
        "..KRRRRKKRRRRK..",
        "..KRRRKYYKRRRK..",
        "..KRRRKYKRRRRK..",
        "..KRRRKYYKRRRK..",
        "..KKKKKKKKKKKK..",
        "................"
      ],
      [
        "..KKKKKKKKKKKK..",
        "..KRRRRRRRRRRK..",
        "..KRKKKKKKKKRK..",
        "..KRKWWWWWWKRK..",
        "..KRKWKKKKWKRK..",
        "..KRKWKRRKWKRK..",
        "..KRKWKRRKWKRK..",
        "..KRKWKKKKWKRK..",
        "..KRKWWWWWWKRK..",
        "..KRKKKKKKKKRK..",
        "..KRRRRKKRRRRK..",
        "..KRRRKYYKRRRK..",
        "..KRRRKYKRRRRK..",
        "..KRRRKYYKRRRK..",
        "..KKKKKKKKKKKK..",
        "................"
      ],
      [
        "Y.KKKKKKKKKKKK.Y",
        "..KRRRRRRRRRRK..",
        "..KRKKKKKKKKRK..",
        "..KRKWWWWWWKRK..",
        "..KRKWKKKKWKRK..",
        "..KRKWKYYKWKRK..",
        "..KRKWKYYKWKRK..",
        "..KRKWKKKKWKRK..",
        "..KRKWWWWWWKRK..",
        "..KRKKKKKKKKRK..",
        "..KRRRRKKRRRRK..",
        "..KRRRKRRKRRRK..",
        "..KRRRKRRKRRRK..",
        "..KRRRKRRKRRRK..",
        "..KKKKKKKKKKKK..",
        "................"
      ]
    ],
    phone: [
      [
        ".....KKKKKK.....",
        "....KWWWWWWK....",
        "....KWBBBBWK....",
        "..R.KWBWWBWK.R..",
        "....KWBBBBWK....",
        "...RKWBBBBWKR...",
        "....KWBBBBWK....",
        "..R.KWBBBBWK.R..",
        "....KWBBBBWK....",
        "....KWBBBBWK....",
        "....KWWKKWWK....",
        "....KKKKKKKK....",
        "................",
        "................",
        "................",
        "................"
      ],
      [
        ".....KKKKKK.....",
        "....KWWWWWWK....",
        ".R..KWBBBBWK..R.",
        "....KWBWWBWK....",
        "..R.KWBBBBWK.R..",
        "....KWBBBBWK....",
        ".R..KWBBBBWK..R.",
        "....KWBBBBWK....",
        "..R.KWBBBBWK.R..",
        "....KWBBBBWK....",
        "....KWWKKWWK....",
        "....KKKKKKKK....",
        "................",
        "................",
        "................",
        "................"
      ],
      [
        ".....KKKKKK.....",
        "R...KWWWWWWK...R",
        "....KWBBBBWK....",
        ".R..KWBWWBWK..R.",
        "....KWBBBBWK....",
        "R...KWBBBBWK...R",
        "....KWBBBBWK....",
        ".R..KWBBBBWK..R.",
        "....KWBBBBWK....",
        "R...KWBBBBWK...R",
        "....KWWKKWWK....",
        "....KKKKKKKK....",
        "................",
        "................",
        "................",
        "................"
      ]
    ],
    clock: [
      [
        ".....KKKKKK.....",
        "...KKWWWWWWKK...",
        "..KWWWWWWWWWWK..",
        "..KWWWKWWWWWWK..",
        ".KWWWWKWWWWWWWK.",
        ".KWWWWKWWWWWWWK.",
        ".KWWWWKWWWWWWWK.",
        ".KWWWWKKKKWWWWK.",
        ".KWWWWWWWWWWWWK.",
        ".KWWWWWWWWWWWWK.",
        ".KWWWWWWWWWWWWK.",
        "..KWWWWWWWWWWK..",
        "..KWWWWWWWWWWK..",
        "...KKWWWWWWKK...",
        ".....KKKKKK.....",
        "................"
      ],
      [
        ".....KKKKKK.....",
        "...KKWWWWWWKK...",
        "..KWWWWWWWWWWK..",
        "..KWWWWWWWWWWK..",
        ".KWWWWWWWWKWWWK.",
        ".KWWWWWWWKWWWWK.",
        ".KWWWWWWKWWWWWK.",
        ".KWWWWKKKKWWWWK.",
        ".KWWWWWWWWWWWWK.",
        ".KWWWWWWWWWWWWK.",
        ".KWWWWWWWWWWWWK.",
        "..KWWWWWWWWWWK..",
        "..KWWWWWWWWWWK..",
        "...KKWWWWWWKK...",
        ".....KKKKKK.....",
        "................"
      ],
      [
        ".....KKKKKK.....",
        "...KKWWWWWWKK...",
        "..KWWWWWWWWWWK..",
        "..KWWWWWWWWWWK..",
        ".KWWWWWWWWWWWWK.",
        ".KWWWWWWWWWWWWK.",
        ".KWWWWWWWWWWWWK.",
        ".KWWWWKKKKKKKWK.",
        ".KWWWWWWWWWWWWK.",
        ".KWWWWWKWWWWWWK.",
        ".KWWWWWKWWWWWWK.",
        "..KWWWWKWWWWWK..",
        "..KWWWWWWWWWWK..",
        "...KKWWWWWWKK...",
        ".....KKKKKK.....",
        "................"
      ]
    ],
    stranger: [
      [
        ".....KKKKKK.....",
        "...KKKKKKKKKK...",
        "..KKKKKKKKKKKK..",
        ".....KSSSSK.....",
        ".....KSKKSK.....",
        ".....KSSSSK.....",
        "......KSSK......",
        "....KKKKKKKK....",
        "..KKKKKKKKKKKK..",
        "..KKK.KKKK.KKK..",
        "..KKK.KKKK.KKK..",
        "..KKK.KKKK.KKK..",
        "..KKK.KKKK.KKK..",
        "..KKKKKKKKKKKK..",
        "................",
        "................"
      ],
      [
        ".....KKKKKK.....",
        "...KKKKKKKKKK...",
        "..KKKKKKKKKKKK..",
        ".....KSSSSK.....",
        ".....KSYYSK.....",
        ".....KSSSSK.....",
        "......KSSK......",
        "....KKKKKKKK....",
        "..KKKKKKKKKKKK..",
        "..KKK.KKKK.KKK..",
        "..KKK.KKKK.KKK..",
        "..KKK.KKKK.KKK..",
        "..KKK.KKKK.KKK..",
        "..KKKKKKKKKKKK..",
        "................",
        "................"
      ],
      [
        ".....KKKKKK.....",
        "...KKKKKKKKKK...",
        "..KKKKKKKKKKKK..",
        ".....KSSSSK.....",
        ".....KSRRSK.....",
        ".....KSKKSK.....",
        "......KSSK......",
        "....KKKKKKKK....",
        "..KKKKKKKKKKKK..",
        "..KKK.KKKK.KKK..",
        "..KKK.KKKK.KKK..",
        "..KKK.KKKK.KKK..",
        "..KKK.KKKK.KKK..",
        "..KKKKKKKKKKKK..",
        "................",
        "................"
      ]
    ],
    poof: [
      [
        "................",
        "................",
        ".......KK.......",
        "......KYYK......",
        "......KYYK......",
        "...KKKYYYYKKK...",
        "..KYYYYYYYYYYK..",
        "...KKKYYYYKKK...",
        "......KYYK......",
        "......KYYK......",
        ".......KK.......",
        "................",
        "................",
        "................",
        "................",
        "................"
      ],
      [
        "................",
        "................",
        "...B...KK...B...",
        "......KYYK......",
        "......KYYK......",
        ".....KYYYYK.....",
        "..B.KYYYYYYK.B..",
        ".....KYYYYK.....",
        "......KYYK......",
        "......KYYK......",
        "...B...KK...B...",
        "................",
        "................",
        "................",
        "................",
        "................"
      ],
      [
        "................",
        ".B....B..B....B.",
        ".......KK.......",
        ".......KK.......",
        "......KYYK......",
        "......KYYK......",
        ".B....KYYK....B.",
        "......KYYK......",
        "......KYYK......",
        ".......KK.......",
        ".......KK.......",
        ".B....B..B....B.",
        "................",
        "................",
        "................",
        "................"
      ]
    ],
    burst: [
      [
        ".......KYYK.....",
        "......KYYK......",
        ".....KYYK.......",
        "....KYYYK.......",
        "...KYYYYYYK.....",
        "...KKKKYYK......",
        "......KYYK......",
        ".....KYYK.......",
        "....KYYK........",
        "....KYK.........",
        "...KK...........",
        "................",
        "................",
        "................",
        "................",
        "................"
      ],
      [
        ".......KYYK.....",
        "..R...KYYK...R..",
        ".....KYYK.......",
        "....KYYYK.......",
        ".R.KYYYYYYK...R.",
        "...KKKKYYK......",
        "......KYYK......",
        "..R..KYYK....R..",
        "....KYYK........",
        "....KYK.........",
        "...KK......R....",
        "................",
        "................",
        "................",
        "................",
        "................"
      ],
      [
        "R......KYYK....R",
        "......KYYK......",
        ".....KYYK.......",
        "....KYYYK....R..",
        "...KYYYYYYK.....",
        "R..KKKKYYK......",
        "......KYYK......",
        ".....KYYK.......",
        "....KYYK.....R..",
        "....KYK.........",
        "...KK...........",
        "..R..........R..",
        "................",
        "................",
        "................",
        "................"
      ]
    ],
    choice: [
      [
        "..YYYYYY........",
        "..KKKKKK.KKKKKK.",
        "..KBBBBK.KRRRRK.",
        "..KBWWBK.KRWWRK.",
        "..KBWWBK.KRWWRK.",
        "..KBWWBK.KRWWRK.",
        "..KBWWBK.KRWWRK.",
        "..KBBBBK.KRRRRK.",
        "..KBBKBK.KRKRRK.",
        "..KBBBBK.KRRRRK.",
        "..KBBBBK.KRRRRK.",
        "..KKKKKK.KKKKKK.",
        "................",
        ".......KK.......",
        "......KYYK......",
        ".......KK......."
      ],
      [
        "........YYYYYY..",
        "..KKKKKK.KKKKKK.",
        "..KBBBBK.KRRRRK.",
        "..KBWWBK.KRWWRK.",
        "..KBWWBK.KRWWRK.",
        "..KBWWBK.KRWWRK.",
        "..KBWWBK.KRWWRK.",
        "..KBBBBK.KRRRRK.",
        "..KBBKBK.KRKRRK.",
        "..KBBBBK.KRRRRK.",
        "..KBBBBK.KRRRRK.",
        "..KKKKKK.KKKKKK.",
        "................",
        ".......KK.......",
        "......KYYK......",
        ".......KK......."
      ],
      [
        "..YYYYYY.YYYYYY.",
        "..KKKKKK.KKKKKK.",
        "..KBBBBK.KRRRRK.",
        "..KBWWBK.KRWWRK.",
        "..KBWWBK.KRWWRK.",
        "..KBWWBK.KRWWRK.",
        "..KBWWBK.KRWWRK.",
        "..KBBBBK.KRRRRK.",
        "..KBBKBK.KRKRRK.",
        "..KBBBBK.KRRRRK.",
        "..KBBBBK.KRRRRK.",
        "..KKKKKK.KKKKKK.",
        "................",
        ".......KK.......",
        "......KYYK......",
        ".......KK......."
      ]
    ],
    glitch: [
      [
        "................",
        "....KKKKKKKK....",
        "..KKSSSSSSSSKK..",
        "..KSSSSSSSSSSK..",
        "..KSKKSSSSKKSK..",
        "..KSSSSSSSSSSK..",
        "..KSSSKKKKSSSK..",
        "..KSSSSSSSSSSK..",
        "...KKSSSSSSKK...",
        "....KKKKKKKK....",
        "................",
        "..KKKKKKKKKKKK..",
        "..KKK.KKKK.KKK..",
        "..KKK.KKKK.KKK..",
        "................",
        "................"
      ],
      [
        "................",
        "....KKKKKKKK....",
        "..KKSSSSSSSSKK..",
        "..KSSSSSSSSSSK..",
        "..RSKKSSSSKKSB..",
        "..KSSSSSSSSSSK..",
        "..BSSSKKKKSSSR..",
        "..KSSSSSSSSSSK..",
        "...KKSSSSSSKK...",
        "....KKKKKKKK....",
        "................",
        "..RKKKKKKKKKKB..",
        "..KKK.KKKK.KKK..",
        "..KKK.KKKK.KKK..",
        "................",
        "................"
      ],
      [
        "................",
        "....KKKKKKKK....",
        "..KKSSSSSSSSKK..",
        "...KSSSSSSSSSK..",
        "..KSKKSSSSKKSK..",
        "...SSSSSSSSSSK..",
        "..KSSSKKKKSSSK..",
        "..KSSSSSSSSSSK..",
        "...KKSSSSSSKK...",
        "....KKKKKKKK....",
        "................",
        "..KKKKKKKKKKKK..",
        "...KK.KKKK.KKK..",
        "..KKK.KKKK.KKK..",
        "................",
        "................"
      ]
    ],
    loop: [
      [
        "..RR.KKKKKK.....",
        ".RRRKKWWWWWWKK..",
        "..KWWWWWWWWWWK..",
        "..KWWWKWWWWWWK..",
        ".KWWWWKWWWWWWWK.",
        ".KWWWWKWWWWWWWK.",
        ".KWWWWKWWWWWWWK.",
        ".KWWWWKKKKWWWWK.",
        ".KWWWWWWWWWWWWK.",
        ".KWWWWWWWWWWWWK.",
        "..KWWWWWWWWWWK..",
        "..KWWWWWWWWWWK..",
        "...KKWWWWWWKK...",
        ".....KKKKKK.....",
        "................",
        "................"
      ],
      [
        ".....KKKKKK.RR..",
        "...KKWWWWWWKKRRR",
        "..KWWWWWWWWWWK..",
        "..KWWWKWWWWWWK..",
        ".KWWWWKWWWWWWWK.",
        ".KWWWWKWWWWWWWK.",
        ".KWWWWKWWWWWWWK.",
        ".KWWWWKKKKWWWWK.",
        ".KWWWWWWWWWWWWK.",
        ".KWWWWWWWWWWWWK.",
        "..KWWWWWWWWWWK..",
        "..KWWWWWWWWWWK..",
        "...KKWWWWWWKK...",
        ".....KKKKKK.....",
        "................",
        "................"
      ],
      [
        ".....KKKKKK.....",
        "...KKWWWWWWKK...",
        "..KWWWWWWWWWWK..",
        "..KWWWKWWWWWWK..",
        ".KWWWWKWWWWWWWK.",
        ".KWWWWKWWWWWWWK.",
        ".KWWWWKWWWWWWWK.",
        ".KWWWWKKKKWWWWK.",
        ".KWWWWWWWWWWWWK.",
        ".KWWWWWWWWWWWWK.",
        "..KWWWWWWWWWWK..",
        "..KWWWWWWWWWWK..",
        "...KKWWWWWWKK...",
        "...KKWWWWWWKK...",
        ".....KKKKKK.RR..",
        "...........RRR.."
      ]
    ],
    shadow: [
      [
        "....KKK....KKK..",
        "...KSSSK..KKKKK.",
        "...KSKSK..KKKKK.",
        "...KSSSK..KKKKK.",
        "....KSK....KKK..",
        "..KKKKKKK.KKKKK.",
        "..KKKKKKK.KKKKK.",
        "..KK.K.KK.KK.KK.",
        "..KK.K.KK.KK.KK.",
        "..KK.K.KK.KK.KK.",
        "..KKKKKKK.KKKKK.",
        "................",
        "................",
        "................",
        "................",
        "................"
      ],
      [
        "....KKK....KKK..",
        "...KSSSK..KKKKK.",
        "...KSRSK..KRKKK.",
        "...KSSSK..KKKKK.",
        "....KSK....KKK..",
        "..KKKKKKK.KKKKK.",
        "..KKKKKKK.KKKKK.",
        "..KK.K.KK.KK.KK.",
        "..KK.K.KK.KK.KK.",
        "..KK.K.KK.KK.KK.",
        "..KKKKKKK.KKKKK.",
        "................",
        "................",
        "................",
        "................",
        "................"
      ],
      [
        "....KKK....KKK..",
        "....KKK...KKK...",
        "...KSSSK.KKKKK..",
        "...KSSSK..KKKKK.",
        "....KSK....KKK..",
        "..KKKKKKKKKKKK..",
        "..KKKKKKK.KKKKK.",
        "..KK.K.KK.KK.KK.",
        "..KK.K.KK.KK.KK.",
        "..KK.K.KK.KK.KK.",
        "..KKKKKKK.KKKKK.",
        "................",
        "................",
        "................",
        "................",
        "................"
      ]
    ],
    heart: [
      [
        "................",
        "..KKKK....KKKK..",
        ".KRRRRK..KRRRRK.",
        ".KRRRRRKKKRRRRK.",
        ".KRRRRRRKRRRRRK.",
        ".KRRRRRKRRRRRRK.",
        "..KRRRRKRRRRRK..",
        "..KRRRRKRRRRK...",
        "...KRRRKRRRK....",
        "....KRRKRRK.....",
        ".....KRRRK......",
        "......KKK.......",
        ".......K........",
        "................",
        "................",
        "................"
      ],
      [
        "................",
        "..KKKK....KKKK..",
        ".KRRRRK..KRRRRK.",
        ".KRRRRRKKKRRRRK.",
        ".KRRRRRKKRRRRRK.",
        ".KRRRRRKRRRRRRK.",
        "..KRRRRKKRRRRK..",
        "..KRRRRKRRRRK...",
        "...KRRRKKRRK....",
        "....KRRKRRK.....",
        ".....KRRRK......",
        "......KKK.......",
        ".......K........",
        "................",
        "................",
        "................"
      ],
      [
        "................",
        "..KKKK....KKKK..",
        ".KRRRRK..KRRRRK.",
        ".KRRRRK..KRRRRK.",
        ".KRRRRRRKRRRRRK.",
        ".KRRRRKKKRRRRRK.",
        "..KRRRRKRRRRRK..",
        "..KRRRKKKRRRK...",
        "...KRRRKRRRK....",
        "....KRKKKRK.....",
        ".....KRRRK......",
        "......KKK.......",
        ".......K........",
        "................",
        "................",
        "................"
      ]
    ]
  };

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

  // ---- Local story rubric -------------------------------------------
  // Deterministic transcript heuristics for when no AI scoring ran.
  // These measure story shape (hook, arc, detail, payoff), not truth,
  // and the UI labels them as local scoring.

  const TURN_MARKERS = /\b(but|then|suddenly|however|until|finally|when|after|before|so|because|instead|meanwhile|next|later|one day|that night|in the end)\b/gi;
  const SENSORY_WORDS = /\b(red|blue|green|yellow|black|white|bright|dark|loud|quiet|silent|hot|cold|warm|wet|dry|sweet|sour|smell|smelled|sound|sounded|taste|tasted|soft|rough|smooth|heavy|tiny|huge|narrow|crowded|empty|golden|silver|wooden|broken|shaking|trembling|whispered|shouted|screamed|laughed|cried|smiled|stared|ran|jumped|grabbed|dropped|slammed)\b/gi;
  const PAYOFF_MARKERS = /\b(learned|realised|realized|understood|since then|from that day|now i|that is why|that's why|never again|changed|taught me|in the end|finally|looking back|to this day)\b/gi;
  const THROAT_CLEARING = /^\s*(so,?\s*)?(today|in this (story|speech)|my topic is|i am going to (talk|tell)|i will (talk|tell)|let me tell you about|this story is about)\b/i;

  function clampScore(value) {
    return Math.round(Math.max(1, Math.min(10, value)) * 10) / 10;
  }

  function wordsOf(text) {
    return String(text || "").match(/\b[\w']+\b/g) || [];
  }

  function sentencesOf(text) {
    return String(text || "")
      .split(/(?<=[.!?])\s+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  function countMatches(text, regex) {
    const copy = new RegExp(regex.source, regex.flags);
    return (String(text || "").match(copy) || []).length;
  }

  // Split the transcript into beginning / turn / ending by sentence,
  // weighted so each part holds roughly a third of the words.
  function splitStoryMap(transcript) {
    const sentences = sentencesOf(transcript);
    if (!sentences.length) return { beginning: "", turn: "", ending: "" };
    if (sentences.length < 3) {
      return {
        beginning: sentences[0] || "",
        turn: sentences[1] || "",
        ending: sentences[2] || ""
      };
    }
    const total = wordsOf(transcript).length || 1;
    const parts = [[], [], []];
    let seen = 0;
    sentences.forEach((sentence, index) => {
      const before = seen / total;
      seen += wordsOf(sentence).length;
      let part = before < 1 / 3 ? 0 : before < 2 / 3 ? 1 : 2;
      // Keep at least one sentence in the turn and ending.
      if (index === sentences.length - 1) part = 2;
      else if (part === 2 && !parts[1].length) part = 1;
      parts[part].push(sentence);
    });
    return {
      beginning: parts[0].join(" "),
      turn: parts[1].join(" "),
      ending: parts[2].join(" ")
    };
  }

  const WEAKEST_FIXES = {
    beginning: "Open mid-scene: start at the moment something happened, not with background.",
    turn: "Add a turn in the middle — a problem, a surprise, or a choice that changes things.",
    ending: "Land the ending: one last line that shows what changed or what you learned."
  };

  function scoreStoryLocally(transcript) {
    const text = String(transcript || "").trim();
    const words = wordsOf(text);
    const sentences = sentencesOf(text);
    const map = splitStoryMap(text);
    if (words.length < 4) {
      return {
        scores: { hook: 1, arc: 1, detail: 1, payoff: 1 },
        map: { ...map, weakest: "beginning", fix: WEAKEST_FIXES.beginning }
      };
    }

    const firstSentence = sentences[0] || "";
    const firstWords = wordsOf(firstSentence).length;
    let hook = 4.6;
    if (firstWords >= 4 && firstWords <= 22) hook += 1.1;
    if (/[?!"]/.test(firstSentence)) hook += 0.9;
    if (/\d/.test(firstSentence)) hook += 0.6;
    if (countMatches(firstSentence, SENSORY_WORDS)) hook += 0.7;
    if (/\b(i|we|she|he|they|my)\b/i.test(firstSentence)) hook += 0.5;
    if (THROAT_CLEARING.test(text)) hook -= 1.6;

    const turnMarkers = countMatches(map.turn, TURN_MARKERS);
    const allMarkers = countMatches(text, TURN_MARKERS);
    const partWords = [map.beginning, map.turn, map.ending].map((part) => wordsOf(part).length);
    const balanced = partWords.every((count) => count >= words.length * 0.15);
    let arc = 4.2 + Math.min(2.2, turnMarkers * 0.55) + Math.min(1.2, allMarkers * 0.18);
    if (sentences.length >= 5) arc += 0.8;
    if (balanced) arc += 0.8;
    if (words.length >= 80) arc += 0.5;

    const sensory = countMatches(text, SENSORY_WORDS);
    const numbers = (text.match(/\d+/g) || []).length;
    const dialogue = (text.match(/["“”]/g) || []).length >= 2 ? 1 : 0;
    const uniqueRatio = new Set(words.map((word) => word.toLowerCase())).size / words.length;
    let detail = 4 + Math.min(2.6, sensory * 0.45) + Math.min(0.9, numbers * 0.3)
      + dialogue * 0.7 + Math.max(0, (uniqueRatio - 0.45)) * 3;

    const payoffMarkers = countMatches(map.ending, PAYOFF_MARKERS);
    const openingWords = new Set(wordsOf(map.beginning).map((word) => word.toLowerCase()).filter((word) => word.length > 3));
    const echo = wordsOf(map.ending).some((word) => openingWords.has(word.toLowerCase()));
    const lastSentence = sentences[sentences.length - 1] || "";
    let payoff = 4.1 + Math.min(2.4, payoffMarkers * 1.1) + (echo ? 0.8 : 0);
    if (wordsOf(lastSentence).length >= 4) payoff += 0.7;
    if (/\b(and then|so yeah|that'?s it|the end)\.?\s*$/i.test(text)) payoff -= 1.2;

    // Weakest third by marker + detail density, for the story map.
    const density = (part) => {
      const count = wordsOf(part).length;
      if (!count) return 0;
      return (countMatches(part, TURN_MARKERS) + countMatches(part, SENSORY_WORDS)
        + countMatches(part, PAYOFF_MARKERS)) / count;
    };
    const densities = { beginning: density(map.beginning), turn: density(map.turn), ending: density(map.ending) };
    const weakest = Object.entries(densities).sort((a, b) => a[1] - b[1])[0][0];

    // Length cap: a six-word "story" cannot earn mid-range shape
    // scores no matter how marker-dense it is.
    const cap = words.length < 15 ? 4 : words.length < 30 ? 5.5 : words.length < 60 ? 7.5 : 10;
    const capped = (value) => clampScore(Math.min(value, cap));
    return {
      scores: {
        hook: capped(hook),
        arc: capped(arc),
        detail: capped(detail),
        payoff: capped(payoff)
      },
      map: { ...map, weakest, fix: WEAKEST_FIXES[weakest] }
    };
  }

  const api = {
    STORY_FORMATS,
    STORY_DURATIONS,
    FICTION_STARTERS,
    TWIST_CARDS,
    EDGY_TWIST_CARDS,
    twistSceneFor,
    TWIST_PALETTE,
    TWIST_SCENES,
    STORY_WORDS,
    getFormat,
    splitStoryMap,
    scoreStoryLocally
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.SpeakUpStory = api;
})(typeof window !== "undefined" ? window : globalThis);
