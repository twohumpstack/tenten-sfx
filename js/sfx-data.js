/*
 * Tenten SFX — dictionary data
 * ------------------------------------------------------------
 * One entry per line:
 *   [katakana, romaji, meaning, note, tags]
 *
 * - katakana: the SFX as it appears in manga (ドキドキ)
 * - romaji:   Hepburn romanization. An apostrophe (') marks a
 *             final small ッ — the clipped, sudden stop (doki').
 * - meaning:  short English gloss; separate senses with " ; "
 * - note:     optional usage note ("" for none)
 * - tags:     any of: emotion, laugh, cry, body, action, impact,
 *             sound, nature, light, voice, state, strained
 *
 * Dakuten on letters that don't normally take one (ォ゛, ア゛):
 * type the kana, then ゛. Either the separate ゛ or the combining
 * mark works; the site draws it in the right place.
 *
 * Hiragana, the index letter and the page URL are worked out
 * automatically, so adding a new SFX is just one new line.
 *
 * Typing tricky kana (macOS Japanese input, katakana mode):
 *   vu → ヴ    vo → ヴォ    xo / lo → ォ (small)
 *   ltu / xtu → ッ (small)    - → ー
 *   tenten, then convert → ゛ (put it after any kana: ォ゛)
 */
window.SFX_DATA = [
  // ア row ---------------------------------------------------
  ["アハハ", "ahaha", "Open, cheerful laughter", "The everyday \"haha\" of manga.", ["laugh", "voice"]],
  ["ア゛ア゛ア゛", "a a a", "A strangled scream ; a raw, desperate yell", "The dakuten makes the scream hoarse and ragged, torn from the throat.", ["voice", "strained"]],
  ["アワアワ", "awa awa", "Panicking ; flustered and flapping about", "Often drawn next to a character whose hands are waving in a panic.", ["emotion", "state"]],
  ["イライラ", "ira ira", "Irritation ; getting annoyed or impatient", "Frequently paired with a throbbing vein mark.", ["emotion"]],
  ["ウキウキ", "uki uki", "Cheerful ; buoyant, in high spirits", "", ["emotion"]],
  ["ウトウト", "uto uto", "Dozing off ; nodding off", "", ["state", "body"]],
  ["ウルウル", "uru uru", "Teary-eyed ; eyes welling up", "Used for both sad tears and touched, grateful tears.", ["cry", "emotion"]],
  ["ウロウロ", "uro uro", "Wandering around ; pacing or loitering aimlessly", "", ["action"]],
  ["ヴヴヴ", "vu vu vu", "Buzzing ; a phone vibrating", "ヴ is ウ with dakuten, used to write a \"v\" sound.", ["sound"]],
  ["ヴォン", "von", "A low hum or whoosh ; an engine revving ; an energy blade switching on", "", ["sound"]],
  ["ヴッ", "vu'", "A pained grunt ; being winded ; nausea rising", "", ["voice", "body", "strained"]],
  ["ヴォエッ", "voe'", "Retching ; vomiting", "Also used as slang for \"gross!\"", ["body", "sound", "strained"]],
  ["ヴォオオ", "vooo", "A deep roar or rumble (engine, monster, strong wind)", "The extra small and large オ stretch the sound out.", ["sound", "voice"]],
  ["エッ", "e'", "Huh?! ; startled surprise", "", ["voice", "emotion"]],
  ["エヘヘ", "ehehe", "Sheepish, embarrassed giggle", "", ["laugh", "voice"]],
  ["ォ゛ェ", "oe", "Gagging ; retching ; about to throw up", "A dakuten on a small vowel isn't standard spelling: it makes the sound rough and strained.", ["body", "sound", "strained"]],
  ["オドオド", "odo odo", "Timid ; nervous and hesitant", "", ["emotion", "state"]],
  ["オロオロ", "oro oro", "Flustered ; at a loss for what to do", "", ["emotion", "state"]],

  // カ row ---------------------------------------------------
  ["カチッ", "kachi'", "Click (switch, lock, latch)", "", ["sound"]],
  ["カッ", "ka'", "Sudden flash ; flaring up (glaring eyes, anger)", "Often drawn behind a character whose eyes snap open.", ["light", "emotion"]],
  ["カリカリ", "kari kari", "Crunchy, crisp ; scratching of a pen ; irritable", "", ["sound", "emotion"]],
  ["ガーン", "gaan", "Shock ; being stunned as if struck", "The classic \"I can't believe it\" reaction.", ["emotion", "impact"]],
  ["ガサガサ", "gasa gasa", "Rustling (leaves, paper, plastic bags)", "", ["sound"]],
  ["ガタガタ", "gata gata", "Rattling ; shaking or shivering (fear, cold)", "", ["sound", "body"]],
  ["ガチャ", "gacha", "Clunk of a door handle or latch ; opening a door", "", ["sound", "action"]],
  ["キャー", "kyaa", "Scream ; excited squeal", "Can be fear or delight depending on the panel.", ["voice"]],
  ["キュン", "kyun", "Heart squeezing (love, cuteness)", "", ["emotion"]],
  ["キラキラ", "kira kira", "Sparkle ; glitter ; twinkle", "", ["light"]],
  ["ギュッ", "gyu'", "Squeezing tight ; a tight hug or grip", "", ["action"]],
  ["ギラギラ", "gira gira", "Glaring ; harsh, intense glare (sun, eyes)", "", ["light"]],
  ["グー", "guu", "Stomach growling", "", ["body", "sound"]],
  ["グーグー", "guu guu", "Snoring ; sleeping deeply", "", ["body", "sound"]],
  ["クスクス", "kusu kusu", "Stifled giggling ; snickering", "", ["laugh"]],
  ["ケラケラ", "kera kera", "Cackling ; carefree, high-pitched laughter", "", ["laugh"]],
  ["ケロッ", "kero'", "Acting as if nothing happened ; bouncing right back", "", ["state"]],
  ["ゲラゲラ", "gera gera", "Guffawing ; loud belly laugh", "", ["laugh"]],
  ["ゲホッ", "geho'", "A single hard cough ; choking on something", "", ["body", "sound"]],
  ["ゲホゲホ", "geho geho", "Coughing fit ; hacking cough", "Often drawn when a character chokes on food, smoke or a drink.", ["body", "sound"]],
  ["コソコソ", "koso koso", "Sneaking around ; doing something secretly", "", ["action"]],
  ["コンコン", "kon kon", "Knock knock ; a light cough", "", ["sound"]],
  ["ゴクッ", "goku'", "Gulp ; swallowing (often nervously)", "", ["body", "sound"]],
  ["ゴゴゴゴ", "go go go go", "Ominous rumbling ; a menacing aura", "Drawn huge around a character who is about to get serious.", ["sound", "emotion"]],
  ["ゴロゴロ", "goro goro", "Rolling ; thunder rumbling ; lazing around ; a cat purring", "", ["sound", "nature", "state"]],

  // サ row ---------------------------------------------------
  ["サラサラ", "sara sara", "Silky, smooth (hair) ; a gentle flow ; writing smoothly", "", ["state", "nature"]],
  ["ザーザー", "zaa zaa", "Pouring rain", "", ["nature", "sound"]],
  ["ザワザワ", "zawa zawa", "Murmuring crowd ; a stir of unease", "", ["sound", "emotion"]],
  ["シーン", "shiin", "Dead silence", "The \"sound\" of nothing happening — a beat of awkward quiet.", ["sound", "state"]],
  ["シクシク", "shiku shiku", "Quiet sobbing ; a dull, nagging ache", "", ["cry", "body"]],
  ["シュッ", "shu'", "Swish ; whoosh (a quick motion)", "", ["action", "sound"]],
  ["ジーッ", "jii'", "Staring intently ; a steady buzz (cicada, machine)", "", ["action", "sound"]],
  ["ジャーン", "jaan", "Ta-da! ; a dramatic reveal", "", ["sound"]],
  ["ジュー", "juu", "Sizzling (cooking)", "", ["sound"]],
  ["スッ", "su'", "A swift, smooth movement ; quietly, without a sound", "", ["action"]],
  ["スタスタ", "suta suta", "Walking briskly", "", ["action"]],
  ["スヤスヤ", "suya suya", "Sleeping peacefully", "", ["body", "state"]],
  ["ズキズキ", "zuki zuki", "Throbbing pain", "", ["body"]],
  ["ズドーン", "zudoon", "A huge, heavy boom ; explosion", "", ["impact"]],
  ["セカセカ", "seka seka", "Hurried ; restless bustling", "", ["action", "state"]],
  ["ソーッ", "soo'", "Tiptoeing ; softly, carefully", "", ["action"]],
  ["ソワソワ", "sowa sowa", "Restless ; fidgety with nerves", "", ["emotion", "state"]],
  ["ゾクゾク", "zoku zoku", "Shivers ; chills (fear or thrill)", "", ["body", "emotion"]],
  ["ゾロゾロ", "zoro zoro", "Moving in a stream ; a crowd trailing along", "", ["action"]],

  // タ row ---------------------------------------------------
  ["タタタ", "ta ta ta", "Light, quick footsteps", "", ["action", "sound"]],
  ["ダダダ", "da da da", "Running footsteps ; rapid gunfire", "", ["action", "sound"]],
  ["チクチク", "chiku chiku", "Prickling ; stinging", "", ["body"]],
  ["チュッ", "chu'", "A kiss ; smooch", "", ["action", "sound"]],
  ["チラッ", "chira'", "A quick glance", "", ["action"]],
  ["ツルツル", "tsuru tsuru", "Slippery ; smooth and shiny", "", ["state"]],
  ["ツンツン", "tsun tsun", "Poking ; an aloof, prickly attitude", "The \"tsun\" in tsundere.", ["action", "emotion"]],
  ["テクテク", "teku teku", "Walking along steadily ; trudging", "", ["action"]],
  ["トントン", "ton ton", "Tapping ; light knocking ; chopping", "", ["sound"]],
  ["ドカーン", "dokaan", "Explosion ; a big crash", "", ["impact"]],
  ["ドキドキ", "doki doki", "Heart pounding (nerves, excitement, love)", "", ["emotion", "body"]],
  ["ドスン", "dosun", "A heavy thud (falling, landing)", "", ["impact"]],
  ["ドヤ", "doya", "Smug look ; showing off", "From ドヤ顔 (doya-gao), a smug face.", ["emotion"]],
  ["ドン", "don", "Thud ; bang ; a heavy, dramatic beat", "Also used just to make an entrance or statement feel weighty.", ["impact"]],
  ["ドンドン", "don don", "Pounding (on a door, drums) ; more and more, steadily", "", ["sound"]],

  // ナ row ---------------------------------------------------
  ["ナデナデ", "nade nade", "Patting ; stroking (someone's head)", "", ["action"]],
  ["ニコッ", "niko'", "A quick smile", "", ["emotion"]],
  ["ニヤニヤ", "niya niya", "Smirking ; a sly grin", "", ["emotion"]],
  ["ニャー", "nyaa", "Meow", "", ["voice"]],
  ["ヌッ", "nu'", "Looming up ; appearing suddenly", "", ["action"]],
  ["ヌルヌル", "nuru nuru", "Slimy ; slippery", "", ["state"]],
  ["ネバネバ", "neba neba", "Sticky ; gooey", "", ["state"]],
  ["ノロノロ", "noro noro", "Sluggishly ; dragging along slowly", "", ["action"]],

  // ハ row ---------------------------------------------------
  ["ハッ", "ha'", "A sudden realization ; a gasp", "", ["emotion", "voice"]],
  ["バキッ", "baki'", "Crack ; snap ; the impact of a punch", "", ["impact"]],
  ["バシャ", "basha", "Splash", "", ["sound", "nature"]],
  ["バタバタ", "bata bata", "Flapping ; rushing about busily", "", ["action", "sound"]],
  ["バタン", "batan", "A door slamming ; falling flat", "", ["impact", "sound"]],
  ["パチパチ", "pachi pachi", "Clapping ; a crackling fire ; blinking", "", ["sound"]],
  ["ヒソヒソ", "hiso hiso", "Whispering", "", ["voice"]],
  ["ヒュー", "hyuu", "Whistling wind ; a whoosh through the air", "", ["nature", "sound"]],
  ["ヒラヒラ", "hira hira", "Fluttering (petals, paper, cloth)", "The sound of sakura petals drifting down.", ["nature"]],
  ["ビクッ", "biku'", "A startled flinch", "", ["body", "emotion"]],
  ["ビリビリ", "biri biri", "Ripping, tearing ; an electric tingle", "", ["sound", "body"]],
  ["ピカッ", "pika'", "A flash (lightning, light)", "", ["light"]],
  ["ピカピカ", "pika pika", "Shiny ; gleaming clean ; twinkling", "", ["light"]],
  ["ピョン", "pyon", "A hop ; a bounce", "", ["action"]],
  ["ピンポーン", "pinpoon", "Doorbell ; the \"ding\" of a correct answer", "", ["sound"]],
  ["フラフラ", "fura fura", "Dizzy ; unsteady on one's feet ; wandering", "", ["body", "state"]],
  ["フワフワ", "fuwa fuwa", "Fluffy ; floating lightly", "", ["state"]],
  ["ブチッ", "buchi'", "Snapping (losing your temper) ; something tearing off", "", ["emotion", "sound"]],
  ["ブルブル", "buru buru", "Trembling ; shivering", "", ["body"]],
  ["プンプン", "pun pun", "Huffy, pouting anger", "", ["emotion"]],
  ["ヘトヘト", "heto heto", "Utterly exhausted", "", ["state", "body"]],
  ["ペコペコ", "peko peko", "Starving (empty stomach) ; bowing repeatedly", "", ["body", "action"]],
  ["ペコリ", "pekori", "A quick little bow", "", ["action"]],
  ["ペラペラ", "pera pera", "Fluent chatter ; flipping pages ; paper-thin", "", ["voice", "action"]],
  ["ホッ", "ho'", "A sigh of relief", "", ["emotion"]],
  ["ホカホカ", "hoka hoka", "Steaming hot ; nice and warm", "", ["state"]],
  ["ボーッ", "boo'", "Spacing out ; absent-minded", "", ["state"]],
  ["ボキッ", "boki'", "Snap (a bone, a stick)", "", ["impact"]],
  ["ポカポカ", "poka poka", "Pleasantly warm ; light, repeated hitting", "", ["state", "action"]],
  ["ポロポロ", "poro poro", "Tears falling drop by drop ; crumbling", "", ["cry"]],
  ["ポン", "pon", "A pat ; a pop", "", ["sound", "action"]],

  // マ row ---------------------------------------------------
  ["ミーンミーン", "miin miin", "Cicadas chirping (summer)", "", ["nature", "sound"]],
  ["ミシミシ", "mishi mishi", "Creaking", "", ["sound"]],
  ["ムカッ", "muka'", "A flash of annoyance", "", ["emotion"]],
  ["ムッ", "mu'", "Offended ; sulking", "", ["emotion"]],
  ["メソメソ", "meso meso", "Whimpering ; weepy", "", ["cry"]],
  ["メラメラ", "mera mera", "Blazing flames ; burning with passion or jealousy", "", ["nature", "emotion"]],
  ["モグモグ", "mogu mogu", "Munching ; chewing", "", ["body", "action"]],
  ["モジモジ", "moji moji", "Fidgeting shyly", "", ["emotion", "state"]],
  ["モフモフ", "mofu mofu", "Soft, fluffy fur ; petting something fluffy", "", ["state", "action"]],

  // ヤ row ---------------------------------------------------
  ["ヤッター", "yattaa", "Yay! ; I did it!", "", ["voice", "emotion"]],
  ["ユサユサ", "yusa yusa", "Swaying ; shaking heavily", "", ["action"]],
  ["ユラユラ", "yura yura", "Swaying gently ; flickering", "", ["nature"]],
  ["ヨシヨシ", "yoshi yoshi", "There, there (comforting someone)", "", ["voice", "action"]],
  ["ヨロヨロ", "yoro yoro", "Staggering ; tottering", "", ["body"]],

  // ラ row ---------------------------------------------------
  ["リン", "rin", "The ring of a small bell", "", ["sound"]],
  ["ルンルン", "run run", "Humming happily ; in a great mood", "", ["emotion"]],

  // ワ row ---------------------------------------------------
  ["ワイワイ", "wai wai", "Noisy, lively chatter", "", ["voice"]],
  ["ワクワク", "waku waku", "Excited anticipation", "", ["emotion"]],
  ["ワンワン", "wan wan", "Woof woof ; loud wailing", "", ["voice", "cry"]],
];
