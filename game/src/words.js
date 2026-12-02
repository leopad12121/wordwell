// Wordwell — the whole dictionary, baked into the game so it never needs the network.
// Plain common English words, 3 to 8 letters. A submitted word counts only if it is here.
export const WORDS = [
  // 3 letters
  'act', 'add', 'age', 'ago', 'air', 'ale', 'all', 'and', 'ant', 'ape',
  'arc', 'arm', 'art', 'ash', 'ask', 'ate', 'bad', 'bag', 'bar', 'bat',
  'bay', 'bed', 'bee', 'beg', 'bet', 'bib', 'big', 'bin', 'bit', 'bow',
  'box', 'boy', 'bud', 'bug', 'bun', 'bus', 'but', 'buy', 'cab', 'can',
  'cap', 'car', 'cat', 'cob', 'cod', 'cog', 'cop', 'cow', 'coy', 'cry',
  'cub', 'cue', 'cup', 'cut', 'dad', 'dam', 'day', 'den', 'dew', 'did',
  'die', 'dig', 'dim', 'din', 'dip', 'dog', 'dot', 'dry', 'due', 'dug',
  'ear', 'eat', 'egg', 'ego', 'elf', 'elk', 'elm', 'end', 'era', 'eve',
  'eye', 'fan', 'far', 'fat', 'fax', 'fed', 'fee', 'few', 'fig', 'fin',
  'fir', 'fit', 'fix', 'flu', 'fly', 'fog', 'for', 'fox', 'fun', 'fur',
  'gap', 'gas', 'gem', 'get', 'gig', 'gin', 'got', 'gum', 'gun', 'gut',
  'guy', 'gym', 'ham', 'has', 'hat', 'hay', 'hen', 'her', 'hey', 'hid',
  'him', 'hip', 'his', 'hit', 'hog', 'hop', 'hot', 'how', 'hub', 'hue',
  'hug', 'hum', 'hut', 'ice', 'icy', 'ill', 'ink', 'inn', 'ion', 'its',
  'jam', 'jar', 'jaw', 'jay', 'jet', 'job', 'jog', 'joy', 'jug', 'key',
  'kid', 'kin', 'kit', 'lab', 'lad', 'lag', 'lap', 'law', 'lay', 'led',
  'leg', 'let', 'lid', 'lie', 'lip', 'lit', 'log', 'lot', 'low', 'mad',
  'man', 'map', 'mat', 'may', 'men', 'met', 'mix', 'mop', 'mud', 'mug',
  'nap', 'net', 'new', 'nil', 'nod', 'nor', 'not', 'now', 'nut', 'oak',
  'oar', 'oat', 'odd', 'off', 'oil', 'old', 'one', 'opt', 'orb', 'our',
  'out', 'owl', 'own', 'pad', 'pan', 'par', 'pat', 'paw', 'pay', 'pea',
  'pen', 'per', 'pet', 'pie', 'pig', 'pin', 'pit', 'ply', 'pod', 'pop',
  'pot', 'pry', 'pub', 'pun', 'pup', 'put', 'rag', 'ram', 'ran', 'rap',
  'rat', 'raw', 'ray', 'red', 'rib', 'rid', 'rig', 'rim', 'rip', 'rob',
  'rod', 'rot', 'row', 'rub', 'rug', 'rum', 'run', 'rut', 'rye', 'sad',
  'sag', 'sap', 'sat', 'saw', 'say', 'sea', 'see', 'set', 'sew', 'sex',
  'she', 'shy', 'sin', 'sip', 'sir', 'sit', 'six', 'ski', 'sky', 'sob',
  'son', 'sow', 'soy', 'spa', 'spy', 'sub', 'sue', 'sum', 'sun', 'tab',
  'tag', 'tan', 'tap', 'tar', 'tax', 'tea', 'ten', 'the', 'tie', 'tin',
  'tip', 'toe', 'ton', 'too', 'top', 'tow', 'toy', 'try', 'tub', 'tug',
  'two', 'use', 'van', 'vat', 'vet', 'via', 'vow', 'war', 'was', 'wax',
  'way', 'web', 'wed', 'wet', 'who', 'why', 'win', 'wit', 'won', 'yak',
  'yam', 'yap', 'yaw', 'yen', 'yes', 'yet', 'you', 'zip', 'zoo',
  // 4 letters
  'able', 'acid', 'acre', 'aged', 'aide', 'aims', 'also', 'alto', 'area', 'army',
  'atom', 'aunt', 'auto', 'away', 'baby', 'back', 'bake', 'ball', 'band', 'bank',
  'bare', 'bark', 'barn', 'base', 'bath', 'beam', 'bean', 'bear', 'beat', 'been',
  'beer', 'bell', 'belt', 'bend', 'bent', 'best', 'beta', 'bike', 'bill', 'bird',
  'bite', 'blew', 'blow', 'blue', 'boat', 'body', 'boil', 'bold', 'bolt', 'bond',
  'bone', 'book', 'boom', 'boot', 'bore', 'born', 'boss', 'both', 'bowl', 'bulk',
  'bull', 'bump', 'burn', 'bury', 'bush', 'busy', 'cage', 'cake', 'calm', 'came',
  'camp', 'cane', 'cape', 'card', 'care', 'cart', 'case', 'cash', 'cast', 'cats',
  'cave', 'cell', 'chap', 'char', 'chat', 'chef', 'chip', 'chop', 'cite', 'city',
  'clan', 'clap', 'claw', 'clay', 'clip', 'club', 'clue', 'coal', 'coat', 'code',
  'coin', 'cold', 'colt', 'comb', 'come', 'cook', 'cool', 'cope', 'copy', 'cord',
  'core', 'cork', 'corn', 'cost', 'cove', 'crab', 'crew', 'crib', 'crop', 'crow',
  'cube', 'cure', 'curl', 'cute', 'dare', 'dark', 'dart', 'dash', 'data', 'date',
  'dawn', 'days', 'dead', 'deal', 'dear', 'debt', 'deck', 'deed', 'deep', 'deer',
  'deli', 'demo', 'dent', 'deny', 'desk', 'dial', 'dice', 'died', 'diet', 'digs',
  'dime', 'dine', 'dirt', 'dish', 'dive', 'dock', 'does', 'dogs', 'doll', 'dome',
  'done', 'doom', 'door', 'dose', 'dots', 'dove', 'down', 'drag', 'draw', 'drew',
  'drip', 'drop', 'drum', 'duck', 'dues', 'dull', 'duty', 'each', 'ears', 'ease',
  'east', 'easy', 'eats', 'echo', 'edge', 'edit', 'eggs', 'else', 'emit', 'ends',
  'envy', 'epic', 'even', 'ever', 'evil', 'exam', 'exit', 'eyes', 'face', 'fact',
  'fade', 'fail', 'fair', 'fall', 'fame', 'fare', 'farm', 'fast', 'fate', 'fear',
  'feat', 'feed', 'feel', 'feet', 'fell', 'felt', 'fern', 'file', 'fill', 'film',
  'find', 'fine', 'fins', 'fire', 'firm', 'fish', 'fist', 'fits', 'five', 'flag',
  'flap', 'flat', 'fled', 'flee', 'flew', 'flex', 'flip', 'flow', 'foam', 'foil',
  'fold', 'folk', 'fond', 'font', 'food', 'fool', 'foot', 'ford', 'fork', 'form',
  'fort', 'foul', 'four', 'free', 'frog', 'from', 'fuel', 'full', 'fund', 'funk',
  'gala', 'game', 'gate', 'gave', 'gaze', 'gear', 'gems', 'gene', 'germ', 'gift',
  'gill', 'girl', 'give', 'glad', 'glee', 'glen', 'glow', 'glue', 'goal', 'goat',
  'goes', 'gold', 'golf', 'gone', 'gong', 'good', 'gore', 'gown', 'grab', 'gram',
  'gray', 'grid', 'grin', 'grip', 'grit', 'grow', 'gulf', 'gums', 'guns', 'guru',
  'gust', 'guts', 'guys', 'hail', 'hair', 'hale', 'half', 'hall', 'halt', 'hand',
  'hang', 'hard', 'harm', 'harp', 'hats', 'haul', 'have', 'hawk', 'haze', 'head',
  'heal', 'heap', 'hear', 'heat', 'heed', 'heel', 'held', 'hell', 'helm', 'help',
  'herb', 'herd', 'here', 'hero', 'hide', 'high', 'hill', 'hint', 'hire', 'hits',
  'hive', 'hoax', 'hold', 'hole', 'holy', 'home', 'honk', 'hood', 'hook', 'hoop',
  'hope', 'horn', 'hose', 'host', 'hour', 'huge', 'hull', 'hunt', 'hurl', 'hurt',
  'hush', 'huts', 'icon', 'idea', 'idle', 'inch', 'info', 'inks', 'into', 'ions',
  'iris', 'iron', 'isle', 'itch', 'item', 'jail', 'jams', 'jars', 'jaws', 'jazz',
  'jeep', 'jets', 'jobs', 'join', 'joke', 'jolt', 'jots', 'jugs', 'july', 'jump',
  'june', 'junk', 'jury', 'just', 'keen', 'keep', 'kept', 'kick', 'kids', 'kill',
  'kind', 'king', 'kiss', 'kite', 'knee', 'knew', 'knit', 'knot', 'know', 'labs',
  'lace', 'lack', 'lads', 'lady', 'laid', 'lake', 'lamb', 'lamp', 'land', 'lane',
  'laps', 'lash', 'last', 'late', 'lawn', 'laws', 'lays', 'lazy', 'lead', 'leaf',
  'leak', 'lean', 'leap', 'leek', 'left', 'legs', 'lend', 'lens', 'lent', 'less',
  'lets', 'liar', 'lick', 'lids', 'lies', 'life', 'lift', 'like', 'lily', 'limb',
  'lime', 'line', 'link', 'lion', 'lips', 'list', 'live', 'load', 'loaf', 'loan',
  'lock', 'loft', 'logs', 'lone', 'long', 'look', 'loom', 'loop', 'loot', 'lord',
  'lose', 'loss', 'lost', 'lots', 'loud', 'love', 'luck', 'lump', 'lung', 'lure',
  'lush', 'made', 'mage', 'maid', 'mail', 'main', 'make', 'male', 'mall', 'malt',
  'mama', 'mane', 'many', 'maps', 'mare', 'mark', 'mars', 'mart', 'mask', 'mass',
  'mast', 'mate', 'math', 'mats', 'maze', 'mead', 'meal', 'mean', 'meat', 'meek',
  'meet', 'meld', 'melt', 'memo', 'mend', 'menu', 'meow', 'mere', 'mess', 'mice',
  'mild', 'mile', 'milk', 'mill', 'mime', 'mind', 'mine', 'mini', 'mint', 'mist',
  'mite', 'mock', 'mode', 'mold', 'mole', 'moms', 'monk', 'mood', 'moon', 'moor',
  'more', 'moss', 'most', 'moth', 'move', 'much', 'muck', 'muds', 'mugs', 'mule',
  'muse', 'mush', 'must', 'mute', 'myth', 'nail', 'name', 'naps', 'navy', 'near',
  'neat', 'neck', 'need', 'nest', 'nets', 'news', 'next', 'nice', 'nick', 'nine',
  'nods', 'none', 'noon', 'norm', 'nose', 'note', 'noun', 'nova', 'nude', 'null',
  'numb', 'nuts', 'oaks', 'oars', 'oath', 'oats', 'obey', 'odds', 'oils', 'okay',
  'olds', 'omen', 'omit', 'once', 'ones', 'only', 'onto', 'open', 'oral', 'ours',
  'oval', 'oven', 'over', 'owed', 'owls', 'owns', 'pace', 'pack', 'pact', 'pads',
  'page', 'paid', 'pail', 'pain', 'pair', 'pale', 'palm', 'pane', 'pang', 'pans',
  'papa', 'park', 'part', 'pass', 'past', 'path', 'pats', 'paws', 'peak', 'pear',
  'peas', 'peck', 'peek', 'peel', 'peep', 'peer', 'pegs', 'pens', 'peps', 'perk',
  'perm', 'pest', 'pets', 'pick', 'pics', 'pies', 'pigs', 'pile', 'pill', 'pine',
  'ping', 'pink', 'pins', 'pint', 'pipe', 'pits', 'pity', 'plan', 'play', 'plea',
  'plot', 'plug', 'plum', 'plus', 'pods', 'poem', 'poet', 'poke', 'pole', 'poll',
  'pond', 'pool', 'poor', 'pope', 'pops', 'pore', 'pork', 'port', 'pose', 'posh',
  'post', 'pots', 'pout', 'pram', 'prey', 'prim', 'prop', 'psst', 'puff', 'pull',
  'pulp', 'pump', 'punk', 'puns', 'pure', 'purr', 'push', 'puts', 'putt', 'quiz',
  'race', 'rack', 'rage', 'rags', 'raid', 'rail', 'rain', 'rake', 'ramp', 'rang',
  'rank', 'rant', 'rare', 'rash', 'rate', 'rats', 'rave', 'rays', 'read', 'real',
  'ream', 'reap', 'rear', 'redo', 'reed', 'reef', 'reel', 'rein', 'rely', 'rent',
  'rest', 'ribs', 'rice', 'rich', 'ride', 'rile', 'ring', 'riot', 'ripe', 'rise',
  'risk', 'rite', 'road', 'roam', 'roar', 'robe', 'rock', 'rode', 'role', 'roll',
  'roof', 'room', 'root', 'rope', 'rose', 'rosy', 'rude', 'rugs', 'ruin', 'rule',
  'rump', 'runs', 'runt', 'rush', 'rust', 'sack', 'safe', 'saga', 'sage', 'said',
  'sail', 'sale', 'salt', 'same', 'sand', 'sane', 'sang', 'sank', 'sari', 'sash',
  'save', 'says', 'scab', 'scan', 'scar', 'scat', 'scow', 'seal', 'seam', 'sear',
  'seas', 'seat', 'sect', 'seed', 'seek', 'seem', 'seen', 'seep', 'seer', 'sees',
  'self', 'sell', 'send', 'sent', 'sets', 'sewn', 'sews', 'shed', 'ship', 'shoe',
  'shot', 'show', 'shut', 'sick', 'side', 'sigh', 'sign', 'silk', 'sill', 'silo',
  'sing', 'sink', 'sire', 'site', 'sits', 'size', 'skew', 'skid', 'skin', 'skip',
  'slab', 'slam', 'slap', 'slat', 'sled', 'slid', 'slim', 'slip', 'slit', 'slog',
  'slot', 'slow', 'slug', 'slum', 'slur', 'snap', 'snip', 'snow', 'snug', 'soak',
  'soap', 'soar', 'sock', 'soda', 'sofa', 'soft', 'soil', 'sold', 'sole', 'solo',
  'some', 'song', 'sons', 'soon', 'soot', 'sore', 'sort', 'soul', 'soup', 'sour',
  'span', 'spec', 'spin', 'spot', 'spur', 'star', 'stay', 'stem', 'step', 'stir',
  'stop', 'stow', 'stud', 'stun', 'such', 'suck', 'suit', 'sung', 'sunk', 'sure',
  'surf', 'swab', 'swag', 'swam', 'swap', 'sway', 'swim', 'tack', 'taco', 'tact',
  'tail', 'take', 'tale', 'talk', 'tall', 'tame', 'tang', 'tank', 'tape', 'task',
  'team', 'tear', 'tech', 'tell', 'tend', 'tent', 'term', 'test', 'text', 'than',
  'that', 'them', 'then', 'they', 'thin', 'thus', 'tide', 'tidy', 'tile', 'till',
  'time', 'tiny', 'tire', 'toad', 'toes', 'toil', 'told', 'toll', 'tomb', 'tone',
  'took', 'tool', 'torn', 'tour', 'town', 'trap', 'tray', 'tree', 'trim', 'trio',
  'trip', 'true', 'tube', 'tuck', 'tuna', 'tune', 'turf', 'turn', 'twin', 'type',
  'ugly', 'unit', 'upon', 'urge', 'used', 'user', 'uses', 'vain', 'vary', 'vast',
  'veil', 'vein', 'vent', 'verb', 'very', 'vest', 'veto', 'vice', 'view', 'vine',
  'visa', 'vote', 'wage', 'wait', 'wake', 'walk', 'wall', 'want', 'ward', 'warm',
  'warn', 'wash', 'wave', 'ways', 'weak', 'wear', 'week', 'weep', 'well', 'west',
  'what', 'when', 'whip', 'whom', 'wide', 'wild', 'will', 'wind', 'wine', 'wing',
  'wipe', 'wire', 'wise', 'wish', 'with', 'wolf', 'wood', 'wool', 'word', 'work',
  'wrap', 'yard', 'year', 'your', 'zero', 'zone',
  // 5 letters
  'alert', 'alike', 'alive', 'eager', 'eagle', 'fence', 'jeans', 'jewel', 'night', 'pride',
  'print', 'prose', 'proud', 'prune', 'pulse', 'punch', 'ridge', 'rifle', 'right', 'rough',
  'round', 'route', 'rural', 'shack', 'shade', 'shaft', 'shake', 'shale', 'shame', 'shank',
  'shape', 'share', 'shark', 'sharp', 'shawl', 'shear', 'sheep', 'sheet', 'shelf', 'shell',
  'shift', 'shine', 'shirt', 'shock', 'shook', 'shore', 'short', 'shout', 'shown', 'sight',
  'skull', 'slave', 'sleek', 'sleep', 'sleet', 'slept', 'slice', 'slick', 'slope', 'smack',
  'small', 'smart', 'smash', 'smell', 'smelt', 'smile', 'smirk', 'smoke', 'snack', 'snail',
  'snake', 'snare', 'snarl', 'sneak', 'sneer', 'sniff', 'snipe', 'snore', 'snort', 'solar',
  'solve', 'space', 'spade', 'spare', 'spark', 'spasm', 'spawn', 'speak', 'spear', 'speed',
  'spell', 'spend', 'spent', 'spice', 'spill', 'spine', 'spire', 'spite', 'split', 'spoil',
  'spoke', 'spoof', 'spool', 'spoon', 'sport', 'spout', 'spray', 'spree', 'sprig', 'squad',
  'squat', 'squid', 'stack', 'staff', 'stage', 'stain', 'stair', 'stake', 'stale', 'stall',
  'stamp', 'stand', 'stare', 'stark', 'start', 'stash', 'state', 'steak', 'steal', 'steam',
  'steel', 'steep', 'steer', 'stern', 'stick', 'stiff', 'still', 'sting', 'stock', 'stole',
  'stomp', 'stone', 'stood', 'stool', 'stoop', 'store', 'storm', 'story', 'stout', 'stove',
  'strap', 'straw', 'stray', 'strip', 'strut', 'stuck', 'study', 'stuff', 'stump', 'stunt',
  'style', 'suede', 'sugar', 'suite', 'sulky', 'sunny', 'super', 'surge', 'swamp', 'swarm',
  'sweat', 'sweep', 'sweet', 'swell', 'swept', 'swift', 'swing', 'swipe', 'swirl', 'swoop',
  'sword', 'swore', 'sworn', 'swung', 'synod', 'syrup', 'table', 'taste', 'tasty', 'teach',
  'tease', 'teeth', 'tempt', 'tense', 'terms', 'thank', 'their', 'theme', 'there', 'these',
  'thick', 'thief', 'thing', 'think', 'third', 'thorn', 'those', 'three', 'threw', 'throw',
  'thumb', 'tight', 'tired', 'title', 'toast', 'today', 'tooth', 'topic', 'torch', 'total',
  'touch', 'tough', 'towel', 'tower', 'trace', 'track', 'trade', 'trail', 'train', 'trait',
  'tread', 'treat', 'trend', 'trial', 'tribe', 'trick', 'tried', 'tries', 'troop', 'trout',
  'truck', 'truly', 'trunk', 'trust', 'truth', 'tutor', 'tweed', 'twice', 'twist', 'uncle',
  'under', 'union', 'unite', 'unity', 'until', 'upper', 'upset', 'urban', 'usual', 'vague',
  'valid', 'value', 'valve', 'verse', 'video', 'villa', 'virus', 'visit', 'vivid', 'vocal',
  'voice', 'voter', 'waist', 'waste', 'watch', 'water', 'weave', 'weigh', 'weird', 'whale',
  'wheat', 'wheel', 'where', 'which', 'while', 'white', 'whole', 'whose', 'width', 'woman',
  'women', 'world', 'worry', 'worth', 'would', 'wound', 'write', 'wrong', 'yeast', 'yield',
  'young', 'youth',
  // 6 letters
  'smooth', 'spread', 'spring', 'sprint', 'staple', 'stream', 'street', 'stress', 'strict', 'stride',
  'strike', 'string', 'stroke', 'stroll', 'strong', 'sudden', 'supper', 'survey', 'switch', 'symbol',
  'system', 'tackle', 'target', 'tattoo', 'taught', 'temper', 'temple', 'though', 'thread', 'threat',
  'throat', 'throne', 'ticket', 'tomato', 'tongue', 'toward', 'travel', 'tunnel', 'turtle', 'twelve',
  'twenty', 'unless', 'valley', 'victim', 'violin', 'vision', 'visual', 'volume', 'wealth', 'weapon',
  'window', 'winner', 'winter', 'within', 'wonder', 'wooden', 'worker', 'writer', 'yellow',
  // 7 letters
  'stretch', 'stumble', 'swallow', 'swollen', 'thought', 'through', 'thunder', 'tonight', 'virtual', 'volcano',
  'whisper', 'without', 'witness',
  // 8 letters
  'syllable',
];

const WORD_SET = new Set(WORDS);
export function isWord(word) { return word.length >= 3 && word.length <= 8 && WORD_SET.has(word); }

// True when every letter of word can be taken from the given tiles (each tile once).
// A wild tile (letter "*") stands for any one letter.
export function canForm(word, tiles) {
  const have = {};
  let wilds = 0;
  for (const tile of tiles) { if (tile.letter === "*") wilds += 1; else have[tile.letter] = (have[tile.letter] || 0) + 1; }
  for (const ch of word.toUpperCase()) {
    if (have[ch] > 0) have[ch] -= 1;
    else if (wilds > 0) wilds -= 1;
    else return false;
  }
  return true;
}

// Pick one tile per letter of word from the tiles, preferring the lowest tile of each
// letter (the bottom of the well clears first). Returns the tiles in word order, or null.
export function tilesForWord(word, tiles) {
  const picked = [];
  const used = new Set();
  const sorted = [...tiles].sort((a, b) => b.row - a.row || a.col - b.col);
  for (const ch of word.toUpperCase()) {
    let found = sorted.find((t) => !used.has(t) && t.letter === ch);
    if (!found) found = sorted.find((t) => !used.has(t) && t.letter === "*");
    if (!found) return null;
    used.add(found);
    picked.push(found);
  }
  return picked;
}

// A pattern with '?' wildcards (one per wild tile) matches the first dictionary
// word of the same length whose known letters all line up, or null.
export function matchPattern(pattern) {
  for (const word of WORDS) {
    if (word.length !== pattern.length) continue;
    let ok = true;
    for (let i = 0; i < word.length; i += 1) {
      if (pattern[i] !== '?' && pattern[i] !== word[i]) { ok = false; break; }
    }
    if (ok) return word;
  }
  return null;
}
