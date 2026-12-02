// TAILWIND's word list: plain everyday English words, 3 to 9 letters, written for
// this game. The game only accepts words from this list, so every guess gets a
// clear yes or no. Words are grouped by first letter so any chain can continue.
export const WORDS = new Set([
  // A
  "apple", "ant", "anchor", "amber", "actor", "agile", "alarm", "album", "alley",
  "anger", "angle", "animal", "answer", "april", "arrow", "artist", "atlas", "aunt",
  "awake", "axle", "ash",
  // B
  "banana", "ball", "beach", "bear", "bird", "black", "blanket", "blue", "boat",
  "book", "bread", "bridge", "bright", "brown", "bubble", "bus", "butter", "button",
  // C
  "cake", "camel", "candle", "candy", "castle", "cat", "chair", "cheese", "cherry",
  "chicken", "circle", "city", "clock", "cloud", "coffee", "coin", "cold", "color",
  "comet", "cookie", "copper", "corn", "couch", "cow", "crab", "crane", "crown",
  // D
  "dance", "dark", "day", "dear", "deer", "desert", "desk", "diamond", "dice",
  "dinner", "dog", "doll", "door", "dove", "dragon", "dream", "dress", "drink",
  "drum", "duck", "dust",
  // E
  "eagle", "early", "earth", "east", "easy", "echo", "edge", "egg", "eight",
  "elbow", "elder", "elephant", "eleven", "elm", "ember", "empty", "end", "engine",
  "enjoy", "enter", "escape", "evening", "ever", "every", "eel",
  // F
  "face", "fact", "fair", "fall", "family", "fan", "farm", "fast", "feather",
  "fence", "fever", "field", "fight", "film", "fin", "fire", "fish", "flag",
  "flame", "flash", "flower", "fly", "fog", "food", "foot", "forest", "fork",
  "fox", "friend", "frog", "fruit", "fun",
  // G
  "game", "garden", "gas", "gate", "gem", "ghost", "giant", "gift", "girl",
  "glass", "glove", "glow", "goat", "gold", "golf", "good", "grape", "grass",
  "great", "green", "grin", "ground", "group", "grow", "guard", "guess", "guitar",
  // H
  "hair", "half", "hall", "hand", "happy", "hard", "hat", "hawk", "head", "heart",
  "heat", "heavy", "hello", "help", "hen", "hero", "hidden", "high", "hill", "hint",
  "hip", "hit", "hobby", "hold", "hole", "home", "honey", "hook", "hope", "horn",
  "horse", "hot", "house", "hug", "human", "hunt", "hut",
  // I
  "ice", "icon", "idea", "inch", "ink", "insect", "inside", "iron", "island",
  "item", "ivory",
  // J
  "jam", "jar", "jazz", "jeans", "jelly", "jewel", "job", "join", "joke", "joy",
  "jump", "jungle", "june", "just",
  // K
  "keen", "keep", "key", "kick", "kid", "kind", "king", "kiss", "kite", "kitten",
  "knee", "knife", "knock", "knot", "know",
  // L
  "lab", "ladder", "lady", "lake", "lamp", "land", "lane", "large", "last", "late",
  "laugh", "law", "lazy", "leaf", "learn", "leather", "left", "leg", "lemon", "lend",
  "lesson", "letter", "level", "lid", "life", "light", "like", "lily", "lion", "lip",
  "list", "little", "live", "load", "loan", "lock", "log", "lonely", "long", "look",
  "loose", "lord", "lose", "lot", "loud", "love", "low", "luck",
  // M
  "machine", "mad", "magic", "mail", "main", "make", "man", "many", "map", "march",
  "mark", "market", "marry", "mask", "mass", "master", "match", "mate", "math",
  "matter", "may", "meal", "mean", "meat", "meet", "melon", "melt", "member",
  "memory", "men", "mend", "menu", "merry", "mess", "metal", "meter", "middle",
  "might", "mild", "milk", "mill", "mind", "mine", "mint", "minute", "mirror",
  "miss", "mist", "mix", "mode", "model", "modern", "mom", "money", "monkey",
  "month", "moon", "more", "morning", "most", "mother", "motion", "mountain",
  "mouse", "mouth", "move", "movie", "much", "mud", "mug", "music", "must",
  // N
  "nail", "name", "narrow", "nation", "native", "nature", "near", "neat", "neck",
  "need", "needle", "neighbor", "nest", "net", "never", "new", "news", "next",
  "nice", "night", "nine", "noble", "nod", "noise", "none", "noon", "north",
  "nose", "note", "nothing", "notice", "now", "number", "nurse", "nut",
  // O
  "oak", "ocean", "odd", "off", "offer", "office", "often", "oil", "old", "olive",
  "on", "once", "one", "onion", "only", "open", "opera", "orange", "order", "organ",
  "other", "oven", "over", "owl", "own", "owner",
  // P
  "pack", "page", "pain", "paint", "pair", "pale", "pan", "paper", "park", "part",
  "party", "pass", "past", "path", "patient", "pay", "peace", "peach", "peak",
  "pear", "pen", "pencil", "people", "pepper", "perfect", "person", "pet", "phone",
  "photo", "piano", "pick", "picnic", "picture", "piece", "pig", "pilot", "pin",
  "pink", "pipe", "pirate", "place", "plain", "plan", "plane", "planet", "plant",
  "plate", "play", "please", "plenty", "plum", "plus", "pocket", "poem", "point",
  "pole", "police", "pond", "pool", "poor", "pop", "port", "post", "pot", "potato",
  "pound", "powder", "power", "praise", "pray", "present", "press", "pretty",
  "price", "pride", "prince", "print", "prize", "proud", "prove", "public", "pull",
  "pump", "punch", "pupil", "pure", "purple", "push", "put",
  // Q
  "queen", "quick", "quiet", "quilt", "quit", "quite", "quiz",
  // R
  "rabbit", "race", "radio", "rain", "raise", "range", "rank", "rapid", "rare",
  "rat", "rate", "raw", "ray", "reach", "read", "ready", "real", "reason", "rebel",
  "record", "red", "reed", "reel", "refer", "region", "relax", "relay", "release",
  "relief", "remain", "remember", "remote", "rent", "repair", "repeat", "reply",
  "report", "rescue", "rest", "result", "return", "rice", "rich", "ride", "right",
  "ring", "ripe", "rise", "river", "road", "roar", "roast", "rock", "rocket",
  "roll", "roof", "room", "root", "rope", "rose", "rough", "round", "route", "row",
  "royal", "rub", "rude", "rug", "rule", "run", "rush", "rust",
  // S
  "sad", "safe", "sail", "salad", "sale", "salt", "same", "sand", "save", "say",
  "scale", "scan", "scar", "scare", "scene", "school", "science", "score", "sea",
  "seal", "search", "season", "seat", "second", "secret", "see", "seed", "seek",
  "seem", "seen", "sell", "send", "sense", "sent", "serve", "set", "seven",
  "shade", "shake", "shall", "shame", "shape", "share", "sharp", "shave", "she",
  "sheep", "sheet", "shelf", "shell", "shine", "ship", "shirt", "shock", "shoe",
  "shop", "shore", "short", "shot", "should", "shoulder", "shout", "show", "shut",
  "shy", "sick", "side", "sigh", "sight", "sign", "silk", "silly", "silver",
  "simple", "since", "sing", "single", "sink", "sir", "sister", "sit", "six",
  "size", "skate", "ski", "skin", "skirt", "sky", "sleep", "slice", "slide",
  "slim", "slip", "slow", "small", "smart", "smell", "smile", "smoke", "smooth",
  "snake", "snow", "soap", "soccer", "social", "sock", "soda", "soft", "soil",
  "solar", "sold", "sole", "solid", "solve", "some", "son", "song", "soon", "sort",
  "soul", "sound", "soup", "sour", "south", "space", "spare", "speak", "special",
  "speed", "spell", "spend", "spice", "spider", "spill", "spin", "spirit", "split",
  "spoil", "spoon", "sport", "spot", "spring", "square", "stable", "staff",
  "stage", "stain", "stair", "stand", "star", "start", "state", "station", "stay",
  "steam", "steel", "steep", "step", "stick", "still", "sting", "stir", "stock",
  "stone", "stop", "store", "storm", "story", "stove", "straight", "strange",
  "straw", "stream", "street", "stress", "stretch", "strict", "strike", "string",
  "strip", "strong", "stuck", "student", "study", "stuff", "style", "subject",
  "such", "sudden", "suffer", "sugar", "suit", "sum", "summer", "sun", "sunny",
  "super", "supper", "sure", "surf", "surprise", "surround", "survey", "survive",
  "swallow", "swan", "swap", "sway", "swear", "sweat", "sweep", "sweet", "swim",
  "swing", "switch", "sword", "symbol",
  // T
  "table", "tail", "take", "tale", "talk", "tall", "tank", "tap", "tape",
  "target", "task", "taste", "tax", "tea", "teach", "team", "tear", "tech",
  "tell", "ten", "tend", "tent", "term", "test", "text", "than", "thank", "that",
  "the", "their", "them", "then", "there", "these", "they", "thick", "thin",
  "thing", "think", "third", "this", "those", "though", "thought", "three",
  "throat", "through", "throw", "thumb", "thunder", "ticket", "tide", "tidy",
  "tie", "tiger", "tight", "till", "time", "tin", "tiny", "tip", "tire", "title",
  "to", "toast", "today", "toe", "together", "toilet", "told", "tomato",
  "tomorrow", "ton", "tone", "tongue", "tonight", "too", "tool", "tooth", "top",
  "torch", "total", "touch", "tough", "tour", "towel", "tower", "town", "toy",
  "trace", "track", "trade", "trail", "train", "trap", "travel", "tray", "tread",
  "treat", "tree", "trend", "trial", "tribe", "trick", "trim", "trip", "troop",
  "trouble", "truck", "true", "trunk", "trust", "truth", "try", "tube", "tulip",
  "tune", "turn", "turtle", "twin", "two", "type",
  // U
  "ugly", "umbrella", "unable", "uncle", "under", "unfair", "uniform", "union",
  "unique", "unit", "united", "universe", "unless", "until", "up", "upon",
  "upper", "upset", "urban", "urge", "use", "used", "useful", "usual",
  // V
  "valley", "value", "van", "various", "vast", "vegetable", "vehicle", "velvet",
  "vendor", "venture", "verb", "very", "vest", "vet", "via", "video", "view",
  "village", "vine", "violet", "violin", "virtual", "virus", "visit", "visual",
  "voice", "volcano", "vote",
  // W
  "wagon", "wait", "wake", "walk", "wall", "want", "war", "warm", "warn", "wash",
  "waste", "watch", "water", "wave", "way", "weak", "wealth", "wear", "weather",
  "weave", "web", "wedding", "week", "weigh", "welcome", "well", "west", "wet",
  "whale", "what", "wheat", "wheel", "when", "where", "which", "while", "whisper",
  "white", "who", "whole", "whose", "why", "wide", "wife", "wild", "will", "win",
  "wind", "window", "wine", "wing", "winter", "wipe", "wire", "wise", "wish",
  "with", "without", "witness", "wolf", "woman", "wonder", "wood", "wool", "word",
  "work", "world", "worry", "worth", "would", "wound", "wrap", "wrist", "write",
  "wrong",
  // X
  "xray", "xenon",
  // Y
  "yard", "year", "yell", "yellow", "yes", "yesterday", "yet", "yield", "yoga",
  "young", "your", "youth",
  // Z
  "zebra", "zero", "zigzag", "zone", "zoo", "zoom",
]);

// Opening words: each ends in a friendly letter with many follow-ups.
export const START_WORDS = [
  "apple", "tiger", "river", "garden", "castle", "rocket", "banana", "window",
];
