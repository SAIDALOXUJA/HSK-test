const HSK1_WORDS = [
  {
    "id": 1,
    "chinese": "爱",
    "pinyin": "ài",
    "english": "to love; to be fond of; to like",
    "pos": "v"
  },
  {
    "id": 2,
    "chinese": "八",
    "pinyin": "bā",
    "english": "eight",
    "pos": "num"
  },
  {
    "id": 3,
    "chinese": "爸爸",
    "pinyin": "bàba",
    "english": "(coll.) father; dad",
    "pos": "n"
  },
  {
    "id": 4,
    "chinese": "吧",
    "pinyin": "ba",
    "english": "(modal particle for suggestion, presumption, or polite request)",
    "pos": "part"
  },
  {
    "id": 5,
    "chinese": "白天",
    "pinyin": "báitiān",
    "english": "daytime; during the day; day",
    "pos": "n"
  },
  {
    "id": 6,
    "chinese": "百",
    "pinyin": "bǎi",
    "english": "hundred; numerous; all kinds of",
    "pos": "num"
  },
  {
    "id": 7,
    "chinese": "半",
    "pinyin": "bàn",
    "english": "half; semi-; incomplete",
    "pos": "num"
  },
  {
    "id": 8,
    "chinese": "包子",
    "pinyin": "bāozi",
    "english": "baozi; bao (steamed stuffed bun)",
    "pos": "n"
  },
  {
    "id": 9,
    "chinese": "杯子",
    "pinyin": "bēizi",
    "english": "cup; glass",
    "pos": "n"
  },
  {
    "id": 10,
    "chinese": "本",
    "pinyin": "běn",
    "english": "(bound form) root; stem; (bound form) origin",
    "pos": "mw"
  },
  {
    "id": 11,
    "chinese": "边",
    "pinyin": "biān",
    "english": "side; edge; margin",
    "pos": "n"
  },
  {
    "id": 12,
    "chinese": "病",
    "pinyin": "bìng",
    "english": "illness; disease",
    "pos": "n"
  },
  {
    "id": 13,
    "chinese": "不",
    "pinyin": "bù",
    "english": "no; not so; (bound form) not",
    "pos": "adv"
  },
  {
    "id": 14,
    "chinese": "不客气",
    "pinyin": "bú kèqi",
    "english": "you're welcome; don't mention it; impolite",
    "pos": "n"
  },
  {
    "id": 15,
    "chinese": "不要",
    "pinyin": "búyào",
    "english": "don't!; must not",
    "pos": "adv"
  },
  {
    "id": 16,
    "chinese": "菜",
    "pinyin": "cài",
    "english": "vegetable; greens (CL:棵); dish (of food) (CL:样,道,盘)",
    "pos": "n"
  },
  {
    "id": 17,
    "chinese": "茶",
    "pinyin": "chá",
    "english": "tea; tea plant",
    "pos": "n"
  },
  {
    "id": 18,
    "chinese": "唱",
    "pinyin": "chàng",
    "english": "to sing; to call loudly; to chant",
    "pos": "v"
  },
  {
    "id": 19,
    "chinese": "超市",
    "pinyin": "chāoshì",
    "english": "supermarket (abbr. for 超级市场[chao1 ji2 shi4 chang3])",
    "pos": "n"
  },
  {
    "id": 20,
    "chinese": "车",
    "pinyin": "chē",
    "english": "car; vehicle",
    "pos": "n"
  },
  {
    "id": 21,
    "chinese": "吃",
    "pinyin": "chī",
    "english": "to eat; to consume; to eat at (a cafeteria etc)",
    "pos": "v"
  },
  {
    "id": 22,
    "chinese": "出租车",
    "pinyin": "chūzūchē",
    "english": "taxi; (Tw) rental car",
    "pos": "n"
  },
  {
    "id": 23,
    "chinese": "穿",
    "pinyin": "chuān",
    "english": "to wear; to put on; to dress",
    "pos": "v"
  },
  {
    "id": 24,
    "chinese": "打电话",
    "pinyin": "dǎ diànhuà",
    "english": "to make a telephone call",
    "pos": "n"
  },
  {
    "id": 25,
    "chinese": "大",
    "pinyin": "dà",
    "english": "big; large; great",
    "pos": "adj"
  },
  {
    "id": 26,
    "chinese": "大家",
    "pinyin": "dàjiā",
    "english": "everyone; influential family; great expert",
    "pos": "pron"
  },
  {
    "id": 27,
    "chinese": "大学",
    "pinyin": "dàxué",
    "english": "university; college",
    "pos": "n"
  },
  {
    "id": 28,
    "chinese": "大学生",
    "pinyin": "dàxuéshēng",
    "english": "university student; college student",
    "pos": "n"
  },
  {
    "id": 29,
    "chinese": "到",
    "pinyin": "dào",
    "english": "to reach; to arrive; to leave for",
    "pos": "v"
  },
  {
    "id": 30,
    "chinese": "的",
    "pinyin": "de",
    "english": "of; (possessive particle); -'s",
    "pos": "part"
  },
  {
    "id": 31,
    "chinese": "第",
    "pinyin": "dì",
    "english": "(prefix indicating ordinal number, as in 第六[di4 liu4] \"sixth\"); (literary) grades in which successful candidates in the imperial examinations were placed; (old) residence of a high official",
    "pos": "prefix"
  },
  {
    "id": 32,
    "chinese": "弟弟",
    "pinyin": "dìdi",
    "english": "younger brother",
    "pos": "n"
  },
  {
    "id": 33,
    "chinese": "点",
    "pinyin": "diǎn",
    "english": "to touch briefly; to tap; to mark with a dot",
    "pos": "mw"
  },
  {
    "id": 34,
    "chinese": "店",
    "pinyin": "diàn",
    "english": "inn; old-style hotel (CL:家); (bound form) shop",
    "pos": "n"
  },
  {
    "id": 35,
    "chinese": "电话",
    "pinyin": "diànhuà",
    "english": "telephone; phone call",
    "pos": "n"
  },
  {
    "id": 36,
    "chinese": "电脑",
    "pinyin": "diànnǎo",
    "english": "computer",
    "pos": "n"
  },
  {
    "id": 37,
    "chinese": "电视",
    "pinyin": "diànshì",
    "english": "television; TV",
    "pos": "n"
  },
  {
    "id": 38,
    "chinese": "电影",
    "pinyin": "diànyǐng",
    "english": "movie; film",
    "pos": "n"
  },
  {
    "id": 39,
    "chinese": "电影院",
    "pinyin": "diànyǐngyuàn",
    "english": "cinema; movie theater",
    "pos": "n"
  },
  {
    "id": 40,
    "chinese": "东西",
    "pinyin": "dōngxi",
    "english": "east and west",
    "pos": "n"
  },
  {
    "id": 41,
    "chinese": "都",
    "pinyin": "dōu",
    "english": "all; both; entirely",
    "pos": "adv"
  },
  {
    "id": 42,
    "chinese": "读",
    "pinyin": "dú",
    "english": "comma; phrase marked by pause",
    "pos": "v"
  },
  {
    "id": 43,
    "chinese": "读书",
    "pinyin": "dúshū",
    "english": "to read a book; to study; to attend school",
    "pos": "v"
  },
  {
    "id": 44,
    "chinese": "对",
    "pinyin": "duì",
    "english": "right; correct; towards",
    "pos": "adj"
  },
  {
    "id": 45,
    "chinese": "对不起",
    "pinyin": "duìbuqǐ",
    "english": "I'm sorry; excuse me; I beg your pardon",
    "pos": "v"
  },
  {
    "id": 46,
    "chinese": "多",
    "pinyin": "duō",
    "english": "many; much; more",
    "pos": "adj"
  },
  {
    "id": 47,
    "chinese": "多少",
    "pinyin": "duōshao",
    "english": "number; amount; somewhat",
    "pos": "pron"
  },
  {
    "id": 48,
    "chinese": "儿子",
    "pinyin": "érzi",
    "english": "son",
    "pos": "n"
  },
  {
    "id": 49,
    "chinese": "二",
    "pinyin": "èr",
    "english": "two; 2; (Beijing dialect) stupid",
    "pos": "num"
  },
  {
    "id": 50,
    "chinese": "饭",
    "pinyin": "fàn",
    "english": "cooked rice; meal",
    "pos": "n"
  },
  {
    "id": 51,
    "chinese": "饭店",
    "pinyin": "fàndiàn",
    "english": "restaurant; hotel",
    "pos": "n"
  },
  {
    "id": 52,
    "chinese": "房间",
    "pinyin": "fángjiān",
    "english": "room",
    "pos": "n"
  },
  {
    "id": 53,
    "chinese": "非常",
    "pinyin": "fēicháng",
    "english": "very; really; unusual",
    "pos": "adv"
  },
  {
    "id": 54,
    "chinese": "飞机",
    "pinyin": "fēijī",
    "english": "airplane",
    "pos": "n"
  },
  {
    "id": 55,
    "chinese": "分",
    "pinyin": "fēn",
    "english": "to divide; to separate; to distribute",
    "pos": "mw"
  },
  {
    "id": 56,
    "chinese": "分钟",
    "pinyin": "fēnzhōng",
    "english": "minute",
    "pos": "mw"
  },
  {
    "id": 57,
    "chinese": "高兴",
    "pinyin": "gāoxìng",
    "english": "happy; glad; willing (to do sth)",
    "pos": "adj"
  },
  {
    "id": 58,
    "chinese": "歌",
    "pinyin": "gē",
    "english": "song (CL:首,支); (bound form) to sing",
    "pos": "n"
  },
  {
    "id": 59,
    "chinese": "哥哥",
    "pinyin": "gēge",
    "english": "older brother",
    "pos": "n"
  },
  {
    "id": 60,
    "chinese": "个",
    "pinyin": "gè",
    "english": "used in 自个儿[zi4 ge3 r5]",
    "pos": "mw"
  },
  {
    "id": 61,
    "chinese": "给",
    "pinyin": "gěi",
    "english": "to; for; for the benefit of",
    "pos": "v"
  },
  {
    "id": 62,
    "chinese": "公司",
    "pinyin": "gōngsī",
    "english": "company; firm; corporation",
    "pos": "n"
  },
  {
    "id": 63,
    "chinese": "工作",
    "pinyin": "gōngzuò",
    "english": "to work; (of a machine) to operate; job",
    "pos": "v"
  },
  {
    "id": 64,
    "chinese": "狗",
    "pinyin": "gǒu",
    "english": "dog",
    "pos": "n"
  },
  {
    "id": 65,
    "chinese": "贵",
    "pinyin": "guì",
    "english": "expensive; (bound form) highly valued; precious",
    "pos": "adj"
  },
  {
    "id": 66,
    "chinese": "国",
    "pinyin": "guó",
    "english": "country; nation; state",
    "pos": "n"
  },
  {
    "id": 67,
    "chinese": "还",
    "pinyin": "hái",
    "english": "still; still in progress; still more",
    "pos": "adv"
  },
  {
    "id": 68,
    "chinese": "孩子",
    "pinyin": "háizi",
    "english": "child",
    "pos": "n"
  },
  {
    "id": 69,
    "chinese": "汉语",
    "pinyin": "Hànyǔ",
    "english": "Chinese language; Mandarin",
    "pos": "n"
  },
  {
    "id": 70,
    "chinese": "汉字",
    "pinyin": "Hànzì",
    "english": "Chinese character(s)",
    "pos": "n"
  },
  {
    "id": 71,
    "chinese": "好",
    "pinyin": "hǎo",
    "english": "good; appropriate; proper",
    "pos": "adj"
  },
  {
    "id": 72,
    "chinese": "好吃",
    "pinyin": "hǎochī",
    "english": "tasty; delicious",
    "pos": "adj"
  },
  {
    "id": 73,
    "chinese": "好看",
    "pinyin": "hǎokàn",
    "english": "good-looking; nice-looking; (of a movie, book, TV show etc) good",
    "pos": "adj"
  },
  {
    "id": 74,
    "chinese": "好听",
    "pinyin": "hǎotīng",
    "english": "pleasant to hear",
    "pos": "adj"
  },
  {
    "id": 75,
    "chinese": "好玩儿",
    "pinyin": "hǎowánr",
    "english": "fun; interesting; amusing",
    "pos": "adj"
  },
  {
    "id": 76,
    "chinese": "号",
    "pinyin": "hào",
    "english": "roar; cry",
    "pos": "n"
  },
  {
    "id": 77,
    "chinese": "喝",
    "pinyin": "hē",
    "english": "to drink",
    "pos": "v"
  },
  {
    "id": 78,
    "chinese": "和",
    "pinyin": "hé",
    "english": "and; with; harmonious; peaceful",
    "pos": "conj"
  },
  {
    "id": 79,
    "chinese": "很",
    "pinyin": "hěn",
    "english": "very; quite; (also, often used before an adjective without intensifying its meaning, i.e. as a meaningless syntactic element)",
    "pos": "adv"
  },
  {
    "id": 80,
    "chinese": "后",
    "pinyin": "hòu",
    "english": "empress; queen; (archaic) monarch",
    "pos": "n"
  },
  {
    "id": 81,
    "chinese": "回",
    "pinyin": "huí",
    "english": "to circle; to go back; to turn around",
    "pos": "v"
  },
  {
    "id": 82,
    "chinese": "会",
    "pinyin": "huì",
    "english": "can; to have the skill; to know how to",
    "pos": "v"
  },
  {
    "id": 83,
    "chinese": "火车",
    "pinyin": "huǒchē",
    "english": "train",
    "pos": "n"
  },
  {
    "id": 84,
    "chinese": "鸡蛋",
    "pinyin": "jīdàn",
    "english": "(chicken) egg; hen's egg",
    "pos": "n"
  },
  {
    "id": 85,
    "chinese": "几",
    "pinyin": "jǐ",
    "english": "small table",
    "pos": "pron"
  },
  {
    "id": 86,
    "chinese": "家",
    "pinyin": "jiā",
    "english": "used in 家伙[jia1 huo5] and 家俱[jia1 ju4]",
    "pos": "n"
  },
  {
    "id": 87,
    "chinese": "家人",
    "pinyin": "jiārén",
    "english": "family member; (old) servant",
    "pos": "n"
  },
  {
    "id": 88,
    "chinese": "见",
    "pinyin": "jiàn",
    "english": "to see; to meet; to appear (to be sth)",
    "pos": "v"
  },
  {
    "id": 89,
    "chinese": "件",
    "pinyin": "jiàn",
    "english": "item; component; classifier for events, things, clothes etc",
    "pos": "mw"
  },
  {
    "id": 90,
    "chinese": "饺子",
    "pinyin": "jiǎozi",
    "english": "dumpling; pot-sticker",
    "pos": "n"
  },
  {
    "id": 91,
    "chinese": "叫",
    "pinyin": "jiào",
    "english": "to shout; to call; to order",
    "pos": "v"
  },
  {
    "id": 92,
    "chinese": "姐姐",
    "pinyin": "jiějie",
    "english": "older sister",
    "pos": "n"
  },
  {
    "id": 93,
    "chinese": "今年",
    "pinyin": "jīnnián",
    "english": "this year",
    "pos": "n"
  },
  {
    "id": 94,
    "chinese": "今天",
    "pinyin": "jīntiān",
    "english": "today; the present time; now",
    "pos": "n"
  },
  {
    "id": 95,
    "chinese": "九",
    "pinyin": "jiǔ",
    "english": "nine; 9",
    "pos": "num"
  },
  {
    "id": 96,
    "chinese": "觉得",
    "pinyin": "juéde",
    "english": "to think that ...; to feel that ...; to feel (uncomfortable etc)",
    "pos": "v"
  },
  {
    "id": 97,
    "chinese": "开",
    "pinyin": "kāi",
    "english": "to open (transitive or intransitive); (of ships, vehicles, troops etc) to start; to turn on",
    "pos": "v"
  },
  {
    "id": 98,
    "chinese": "开车",
    "pinyin": "kāichē",
    "english": "to drive a car (or train etc); (slang) to post sexual content online; to make a sexual joke",
    "pos": "v"
  },
  {
    "id": 99,
    "chinese": "看",
    "pinyin": "kàn",
    "english": "to look after; to take care of; to watch",
    "pos": "v"
  },
  {
    "id": 100,
    "chinese": "看病",
    "pinyin": "kànbìng",
    "english": "to visit a doctor; to see a patient",
    "pos": "v"
  },
  {
    "id": 101,
    "chinese": "看见",
    "pinyin": "kànjiàn",
    "english": "to see; to catch sight of",
    "pos": "v"
  },
  {
    "id": 102,
    "chinese": "可以",
    "pinyin": "kěyǐ",
    "english": "can; may; possible",
    "pos": "v"
  },
  {
    "id": 103,
    "chinese": "课",
    "pinyin": "kè",
    "english": "subject; course",
    "pos": "n"
  },
  {
    "id": 104,
    "chinese": "口",
    "pinyin": "kǒu",
    "english": "mouth; classifier for things with mouths (people, domestic animals, cannons, wells etc); classifier for bites or mouthfuls",
    "pos": "n"
  },
  {
    "id": 105,
    "chinese": "块",
    "pinyin": "kuài",
    "english": "lump; chunk; piece",
    "pos": "mw"
  },
  {
    "id": 106,
    "chinese": "来",
    "pinyin": "lái",
    "english": "to come; (used as a substitute for a more specific verb); hither (directional complement for motion toward the speaker, as in 回来[hui2 lai5])",
    "pos": "v"
  },
  {
    "id": 107,
    "chinese": "老师",
    "pinyin": "lǎoshī",
    "english": "teacher",
    "pos": "n"
  },
  {
    "id": 108,
    "chinese": "了",
    "pinyin": "le",
    "english": "(completed action marker; change of state particle)",
    "pos": "part"
  },
  {
    "id": 109,
    "chinese": "冷",
    "pinyin": "lěng",
    "english": "cold",
    "pos": "adj"
  },
  {
    "id": 110,
    "chinese": "里",
    "pinyin": "lǐ",
    "english": "inside; in; internal; neighborhood",
    "pos": "n"
  },
  {
    "id": 111,
    "chinese": "两",
    "pinyin": "liǎng",
    "english": "two; both; some",
    "pos": "num"
  },
  {
    "id": 112,
    "chinese": "零",
    "pinyin": "líng",
    "english": "zero; nought; zero sign",
    "pos": "num"
  },
  {
    "id": 113,
    "chinese": "六",
    "pinyin": "liù",
    "english": "six; 6",
    "pos": "num"
  },
  {
    "id": 114,
    "chinese": "妈妈",
    "pinyin": "māma",
    "english": "mama; mommy; mother",
    "pos": "n"
  },
  {
    "id": 115,
    "chinese": "吗",
    "pinyin": "ma",
    "english": "(question particle for yes-no questions)",
    "pos": "part"
  },
  {
    "id": 116,
    "chinese": "买",
    "pinyin": "mǎi",
    "english": "to buy; to purchase",
    "pos": "v"
  },
  {
    "id": 117,
    "chinese": "卖",
    "pinyin": "mài",
    "english": "to sell; to betray; to spare no effort",
    "pos": "v"
  },
  {
    "id": 118,
    "chinese": "忙",
    "pinyin": "máng",
    "english": "busy; hurriedly; to hurry",
    "pos": "adj"
  },
  {
    "id": 119,
    "chinese": "猫",
    "pinyin": "māo",
    "english": "cat (CL:只); (dialect) to hide oneself; (loanword) (coll.) modem",
    "pos": "n"
  },
  {
    "id": 120,
    "chinese": "没关系",
    "pinyin": "méi guānxi",
    "english": "it doesn't matter",
    "pos": "n"
  },
  {
    "id": 121,
    "chinese": "没事",
    "pinyin": "méishì",
    "english": "it's not important; it's nothing; never mind",
    "pos": "v"
  },
  {
    "id": 122,
    "chinese": "没有",
    "pinyin": "méiyǒu",
    "english": "haven't; hasn't; doesn't exist",
    "pos": "v"
  },
  {
    "id": 123,
    "chinese": "妹妹",
    "pinyin": "mèimei",
    "english": "younger sister; young woman",
    "pos": "n"
  },
  {
    "id": 124,
    "chinese": "们",
    "pinyin": "men",
    "english": "plural marker for pronouns, and nouns referring to individuals",
    "pos": "suffix"
  },
  {
    "id": 125,
    "chinese": "米饭",
    "pinyin": "mǐfàn",
    "english": "(cooked) rice",
    "pos": "n"
  },
  {
    "id": 126,
    "chinese": "面包",
    "pinyin": "miànbāo",
    "english": "bread",
    "pos": "n"
  },
  {
    "id": 127,
    "chinese": "面条儿",
    "pinyin": "miàntiáor",
    "english": "noodles",
    "pos": "n"
  },
  {
    "id": 128,
    "chinese": "明年",
    "pinyin": "míngnián",
    "english": "next year",
    "pos": "n"
  },
  {
    "id": 129,
    "chinese": "明天",
    "pinyin": "míngtiān",
    "english": "tomorrow",
    "pos": "n"
  },
  {
    "id": 130,
    "chinese": "名字",
    "pinyin": "míngzi",
    "english": "name (of a person or thing)",
    "pos": "n"
  },
  {
    "id": 131,
    "chinese": "哪",
    "pinyin": "nǎ",
    "english": "how; which",
    "pos": "pron"
  },
  {
    "id": 132,
    "chinese": "哪个",
    "pinyin": "nǎge",
    "english": "which; who",
    "pos": "pron"
  },
  {
    "id": 133,
    "chinese": "哪里",
    "pinyin": "nǎlǐ",
    "english": "where?; somewhere; anywhere",
    "pos": "pron"
  },
  {
    "id": 134,
    "chinese": "哪儿",
    "pinyin": "nǎr",
    "english": "where?; wherever; anywhere",
    "pos": "pron"
  },
  {
    "id": 135,
    "chinese": "哪些",
    "pinyin": "nǎxiē",
    "english": "which ones?; who?; what?",
    "pos": "pron"
  },
  {
    "id": 136,
    "chinese": "那",
    "pinyin": "nà",
    "english": "(specifier) that; the; those (colloquial pr. )",
    "pos": "pron"
  },
  {
    "id": 137,
    "chinese": "那边",
    "pinyin": "nàbiān",
    "english": "over there; yonder",
    "pos": "pron"
  },
  {
    "id": 138,
    "chinese": "那个",
    "pinyin": "nàge",
    "english": "that one; that thing; that (as opposed to this)",
    "pos": "pron"
  },
  {
    "id": 139,
    "chinese": "那里",
    "pinyin": "nàlǐ",
    "english": "there; that place",
    "pos": "pron"
  },
  {
    "id": 140,
    "chinese": "那儿",
    "pinyin": "nàr",
    "english": "there",
    "pos": "pron"
  },
  {
    "id": 141,
    "chinese": "那些",
    "pinyin": "nàxiē",
    "english": "those",
    "pos": "pron"
  },
  {
    "id": 142,
    "chinese": "男",
    "pinyin": "nán",
    "english": "(bound form) male; baron, the lowest of the five ranks of nobility 五等爵位[wu3 deng3 jue2 wei4]",
    "pos": "adj"
  },
  {
    "id": 143,
    "chinese": "男朋友",
    "pinyin": "nánpéngyou",
    "english": "boyfriend",
    "pos": "n"
  },
  {
    "id": 144,
    "chinese": "呢",
    "pinyin": "ne",
    "english": "(question particle: how about...?; ongoing action marker)",
    "pos": "part"
  },
  {
    "id": 145,
    "chinese": "能",
    "pinyin": "néng",
    "english": "can; to be able to; might possibly",
    "pos": "v"
  },
  {
    "id": 146,
    "chinese": "你",
    "pinyin": "nǐ",
    "english": "you (informal, as opposed to courteous 您)",
    "pos": "pron"
  },
  {
    "id": 147,
    "chinese": "你好",
    "pinyin": "nǐ hǎo",
    "english": "hello; hi",
    "pos": "n"
  },
  {
    "id": 148,
    "chinese": "你们",
    "pinyin": "nǐmen",
    "english": "you (plural)",
    "pos": "pron"
  },
  {
    "id": 149,
    "chinese": "年",
    "pinyin": "nián",
    "english": "year",
    "pos": "n"
  },
  {
    "id": 150,
    "chinese": "您",
    "pinyin": "nín",
    "english": "you (courteous, as opposed to informal 你)",
    "pos": "pron"
  },
  {
    "id": 151,
    "chinese": "牛奶",
    "pinyin": "niúnǎi",
    "english": "cow's milk",
    "pos": "n"
  },
  {
    "id": 152,
    "chinese": "女",
    "pinyin": "nǚ",
    "english": "female; woman; daughter",
    "pos": "adj"
  },
  {
    "id": 153,
    "chinese": "女儿",
    "pinyin": "nǚ’ér",
    "english": "daughter",
    "pos": "n"
  },
  {
    "id": 154,
    "chinese": "女朋友",
    "pinyin": "nǚpéngyou",
    "english": "girlfriend",
    "pos": "n"
  },
  {
    "id": 155,
    "chinese": "女士",
    "pinyin": "nǚshì",
    "english": "lady; madam",
    "pos": "n"
  },
  {
    "id": 156,
    "chinese": "朋友",
    "pinyin": "péngyou",
    "english": "friend",
    "pos": "n"
  },
  {
    "id": 157,
    "chinese": "便宜",
    "pinyin": "piányi",
    "english": "convenient",
    "pos": "adj"
  },
  {
    "id": 158,
    "chinese": "漂亮",
    "pinyin": "piàoliang",
    "english": "pretty; beautiful",
    "pos": "adj"
  },
  {
    "id": 159,
    "chinese": "苹果",
    "pinyin": "píngguǒ",
    "english": "apple",
    "pos": "n"
  },
  {
    "id": 160,
    "chinese": "七",
    "pinyin": "qī",
    "english": "seven; 7",
    "pos": "num"
  },
  {
    "id": 161,
    "chinese": "起床",
    "pinyin": "qǐchuáng",
    "english": "to get out of bed; to get up",
    "pos": "v"
  },
  {
    "id": 162,
    "chinese": "千",
    "pinyin": "qiān",
    "english": "thousand",
    "pos": "num"
  },
  {
    "id": 163,
    "chinese": "前",
    "pinyin": "qián",
    "english": "front; forward; ahead",
    "pos": "n"
  },
  {
    "id": 164,
    "chinese": "钱",
    "pinyin": "qián",
    "english": "coin; money",
    "pos": "n"
  },
  {
    "id": 165,
    "chinese": "请",
    "pinyin": "qǐng",
    "english": "to ask; to invite; please (do sth)",
    "pos": "v"
  },
  {
    "id": 166,
    "chinese": "请问",
    "pinyin": "qǐngwèn",
    "english": "Excuse me, may I ask...?",
    "pos": "v"
  },
  {
    "id": 167,
    "chinese": "去",
    "pinyin": "qù",
    "english": "to go; to go to (a place); (of a time etc) last",
    "pos": "v"
  },
  {
    "id": 168,
    "chinese": "去年",
    "pinyin": "qùnián",
    "english": "last year",
    "pos": "n"
  },
  {
    "id": 169,
    "chinese": "热",
    "pinyin": "rè",
    "english": "to warm up; to heat up; hot (of weather)",
    "pos": "adj"
  },
  {
    "id": 170,
    "chinese": "人",
    "pinyin": "rén",
    "english": "person; people",
    "pos": "n"
  },
  {
    "id": 171,
    "chinese": "认识",
    "pinyin": "rènshi",
    "english": "to know; to recognize; to be familiar with",
    "pos": "v"
  },
  {
    "id": 172,
    "chinese": "日",
    "pinyin": "rì",
    "english": "sun; day; date, day of the month",
    "pos": "mw"
  },
  {
    "id": 173,
    "chinese": "三",
    "pinyin": "sān",
    "english": "three; 3",
    "pos": "num"
  },
  {
    "id": 174,
    "chinese": "商店",
    "pinyin": "shāngdiàn",
    "english": "store; shop",
    "pos": "n"
  },
  {
    "id": 175,
    "chinese": "上",
    "pinyin": "shàng",
    "english": "used in 上声[shang3 sheng1]",
    "pos": "n"
  },
  {
    "id": 176,
    "chinese": "上班",
    "pinyin": "shàngbān",
    "english": "to go to work; to be on duty; to start work",
    "pos": "v"
  },
  {
    "id": 177,
    "chinese": "上课",
    "pinyin": "shàngkè",
    "english": "to go to class; to attend class; to go to teach a class",
    "pos": "v"
  },
  {
    "id": 178,
    "chinese": "上午",
    "pinyin": "shàngwǔ",
    "english": "morning",
    "pos": "n"
  },
  {
    "id": 179,
    "chinese": "上学",
    "pinyin": "shàngxué",
    "english": "to go to school; to attend school",
    "pos": "v"
  },
  {
    "id": 180,
    "chinese": "少",
    "pinyin": "shǎo",
    "english": "few; less; to lack",
    "pos": "adj"
  },
  {
    "id": 181,
    "chinese": "谁",
    "pinyin": "shéi/shuí",
    "english": "who",
    "pos": "pron"
  },
  {
    "id": 182,
    "chinese": "什么",
    "pinyin": "shénme",
    "english": "what?; something; anything",
    "pos": "pron"
  },
  {
    "id": 183,
    "chinese": "生病",
    "pinyin": "shēngbìng",
    "english": "to fall ill",
    "pos": "v"
  },
  {
    "id": 184,
    "chinese": "十",
    "pinyin": "shí",
    "english": "ten; 10",
    "pos": "num"
  },
  {
    "id": 185,
    "chinese": "时候",
    "pinyin": "shíhou",
    "english": "time; length of time; moment",
    "pos": "n"
  },
  {
    "id": 186,
    "chinese": "时间",
    "pinyin": "shíjiān",
    "english": "(concept of) time; (duration of) time; (point in) time",
    "pos": "n"
  },
  {
    "id": 187,
    "chinese": "事",
    "pinyin": "shì",
    "english": "matter; thing; item",
    "pos": "n"
  },
  {
    "id": 188,
    "chinese": "是",
    "pinyin": "shì",
    "english": "to be (followed by substantives only); correct; right",
    "pos": "v"
  },
  {
    "id": 189,
    "chinese": "手机",
    "pinyin": "shǒujī",
    "english": "cell phone; mobile phone",
    "pos": "n"
  },
  {
    "id": 190,
    "chinese": "书",
    "pinyin": "shū",
    "english": "book; letter; document",
    "pos": "n"
  },
  {
    "id": 191,
    "chinese": "书店",
    "pinyin": "shūdiàn",
    "english": "bookstore",
    "pos": "n"
  },
  {
    "id": 192,
    "chinese": "水",
    "pinyin": "shuǐ",
    "english": "water; (after a name) ... River; to swim (used mostly in 会水[hui4 shui3] and 水性[shui3 xing4])",
    "pos": "n"
  },
  {
    "id": 193,
    "chinese": "水果",
    "pinyin": "shuǐguǒ",
    "english": "fruit",
    "pos": "n"
  },
  {
    "id": 194,
    "chinese": "睡",
    "pinyin": "shuì",
    "english": "to sleep; to lie down",
    "pos": "v"
  },
  {
    "id": 195,
    "chinese": "睡觉",
    "pinyin": "shuìjiào",
    "english": "to go to bed; to sleep",
    "pos": "v"
  },
  {
    "id": 196,
    "chinese": "说",
    "pinyin": "shuō",
    "english": "to persuade",
    "pos": "v"
  },
  {
    "id": 197,
    "chinese": "说话",
    "pinyin": "shuōhuà",
    "english": "to speak; to say; to talk",
    "pos": "v"
  },
  {
    "id": 198,
    "chinese": "四",
    "pinyin": "sì",
    "english": "four; 4",
    "pos": "num"
  },
  {
    "id": 199,
    "chinese": "岁",
    "pinyin": "suì",
    "english": "years old; age; year (of harvest)",
    "pos": "mw"
  },
  {
    "id": 200,
    "chinese": "他",
    "pinyin": "tā",
    "english": "(third-person singular) (since the early 20th century, usu. male) he; him; his",
    "pos": "pron"
  },
  {
    "id": 201,
    "chinese": "它",
    "pinyin": "tā",
    "english": "it",
    "pos": "pron"
  },
  {
    "id": 202,
    "chinese": "她",
    "pinyin": "tā",
    "english": "she",
    "pos": "pron"
  },
  {
    "id": 203,
    "chinese": "他们",
    "pinyin": "tāmen",
    "english": "they; them",
    "pos": "pron"
  },
  {
    "id": 204,
    "chinese": "它们",
    "pinyin": "tāmen",
    "english": "they; them",
    "pos": "pron"
  },
  {
    "id": 205,
    "chinese": "她们",
    "pinyin": "tāmen",
    "english": "they; them (females)",
    "pos": "pron"
  },
  {
    "id": 206,
    "chinese": "太",
    "pinyin": "tài",
    "english": "highest; greatest; too (much)",
    "pos": "adv"
  },
  {
    "id": 207,
    "chinese": "天",
    "pinyin": "tiān",
    "english": "day; sky; heaven",
    "pos": "n"
  },
  {
    "id": 208,
    "chinese": "天气",
    "pinyin": "tiānqì",
    "english": "weather",
    "pos": "n"
  },
  {
    "id": 209,
    "chinese": "听",
    "pinyin": "tīng",
    "english": "smile (archaic)",
    "pos": "v"
  },
  {
    "id": 210,
    "chinese": "听见",
    "pinyin": "tīngjiàn",
    "english": "to hear",
    "pos": "v"
  },
  {
    "id": 211,
    "chinese": "同学",
    "pinyin": "tóngxué",
    "english": "to study at the same school; fellow student; classmate",
    "pos": "n"
  },
  {
    "id": 212,
    "chinese": "外",
    "pinyin": "wài",
    "english": "outside; in addition; foreign",
    "pos": "n"
  },
  {
    "id": 213,
    "chinese": "外边",
    "pinyin": "wàibian",
    "english": "outside; outer surface; abroad",
    "pos": "n"
  },
  {
    "id": 214,
    "chinese": "玩",
    "pinyin": "wán",
    "english": "to play; to have fun; to trifle with",
    "pos": "v"
  },
  {
    "id": 215,
    "chinese": "晚",
    "pinyin": "wǎn",
    "english": "evening; night; late",
    "pos": "adj"
  },
  {
    "id": 216,
    "chinese": "晚饭",
    "pinyin": "wǎnfàn",
    "english": "evening meal; dinner; supper",
    "pos": "n"
  },
  {
    "id": 217,
    "chinese": "晚上",
    "pinyin": "wǎnshang",
    "english": "evening; night",
    "pos": "n"
  },
  {
    "id": 218,
    "chinese": "喂",
    "pinyin": "wèi",
    "english": "hello (when answering the phone)",
    "pos": "interj"
  },
  {
    "id": 219,
    "chinese": "问",
    "pinyin": "wèn",
    "english": "to ask; to inquire",
    "pos": "v"
  },
  {
    "id": 220,
    "chinese": "问题",
    "pinyin": "wèntí",
    "english": "question; problem; issue",
    "pos": "n"
  },
  {
    "id": 221,
    "chinese": "我",
    "pinyin": "wǒ",
    "english": "I; me; my",
    "pos": "pron"
  },
  {
    "id": 222,
    "chinese": "我们",
    "pinyin": "wǒmen",
    "english": "we; us; ourselves",
    "pos": "pron"
  },
  {
    "id": 223,
    "chinese": "五",
    "pinyin": "wǔ",
    "english": "five; 5",
    "pos": "num"
  },
  {
    "id": 224,
    "chinese": "午饭",
    "pinyin": "wǔfàn",
    "english": "lunch",
    "pos": "n"
  },
  {
    "id": 225,
    "chinese": "喜欢",
    "pinyin": "xǐhuan",
    "english": "to like; to be fond of",
    "pos": "v"
  },
  {
    "id": 226,
    "chinese": "下",
    "pinyin": "xià",
    "english": "down; downwards; below",
    "pos": "n"
  },
  {
    "id": 227,
    "chinese": "下雨",
    "pinyin": "xià yǔ",
    "english": "to rain",
    "pos": "n"
  },
  {
    "id": 228,
    "chinese": "下班",
    "pinyin": "xiàbān",
    "english": "to finish work; to get off work; next service (train, bus etc)",
    "pos": "v"
  },
  {
    "id": 229,
    "chinese": "下课",
    "pinyin": "xiàkè",
    "english": "to finish class; to get out of class; (fig.) (esp. of a sports coach) to be dismissed",
    "pos": "v"
  },
  {
    "id": 230,
    "chinese": "下午",
    "pinyin": "xiàwǔ",
    "english": "afternoon; p.m.",
    "pos": "n"
  },
  {
    "id": 231,
    "chinese": "先生",
    "pinyin": "xiānsheng",
    "english": "teacher; gentleman; sir",
    "pos": "n"
  },
  {
    "id": 232,
    "chinese": "现在",
    "pinyin": "xiànzài",
    "english": "now; at present; currently",
    "pos": "n"
  },
  {
    "id": 233,
    "chinese": "想",
    "pinyin": "xiǎng",
    "english": "to think (about); to think of; to devise",
    "pos": "v"
  },
  {
    "id": 234,
    "chinese": "小",
    "pinyin": "xiǎo",
    "english": "small; tiny; few",
    "pos": "adj"
  },
  {
    "id": 235,
    "chinese": "小朋友",
    "pinyin": "xiǎopéngyǒu",
    "english": "child; kid (used to refer to a child, or by an adult to address a child, or, in Taiwan, to refer to sb's own child)",
    "pos": "n"
  },
  {
    "id": 236,
    "chinese": "小时",
    "pinyin": "xiǎoshí",
    "english": "hour",
    "pos": "n"
  },
  {
    "id": 237,
    "chinese": "小学",
    "pinyin": "xiǎoxué",
    "english": "elementary school; primary school",
    "pos": "n"
  },
  {
    "id": 238,
    "chinese": "小学生",
    "pinyin": "xiǎoxuéshēng",
    "english": "primary school student; schoolchild",
    "pos": "n"
  },
  {
    "id": 239,
    "chinese": "些",
    "pinyin": "xiē",
    "english": "some; few; several; a little",
    "pos": "mw"
  },
  {
    "id": 240,
    "chinese": "写",
    "pinyin": "xiě",
    "english": "to write",
    "pos": "v"
  },
  {
    "id": 241,
    "chinese": "谢谢",
    "pinyin": "xièxie",
    "english": "to thank; thanks; thank you",
    "pos": "v"
  },
  {
    "id": 242,
    "chinese": "新",
    "pinyin": "xīn",
    "english": "new; newly; meso- (chemistry)",
    "pos": "adj"
  },
  {
    "id": 243,
    "chinese": "星期",
    "pinyin": "xīngqī",
    "english": "week; day of the week",
    "pos": "n"
  },
  {
    "id": 244,
    "chinese": "星期日",
    "pinyin": "xīngqīrì",
    "english": "Sunday",
    "pos": "n"
  },
  {
    "id": 245,
    "chinese": "星期天",
    "pinyin": "xīngqītiān",
    "english": "Sunday",
    "pos": "n"
  },
  {
    "id": 246,
    "chinese": "休息",
    "pinyin": "xiūxi",
    "english": "rest; to rest",
    "pos": "v"
  },
  {
    "id": 247,
    "chinese": "学",
    "pinyin": "xué",
    "english": "to learn; to study; to imitate",
    "pos": "v"
  },
  {
    "id": 248,
    "chinese": "学生",
    "pinyin": "xuéshēng",
    "english": "student; schoolchild",
    "pos": "n"
  },
  {
    "id": 249,
    "chinese": "学习",
    "pinyin": "xuéxí",
    "english": "to learn; to study",
    "pos": "v"
  },
  {
    "id": 250,
    "chinese": "学校",
    "pinyin": "xuéxiào",
    "english": "school",
    "pos": "n"
  },
  {
    "id": 251,
    "chinese": "雪",
    "pinyin": "xuě",
    "english": "snow; (literary) to wipe away (a humiliation etc)",
    "pos": "n"
  },
  {
    "id": 252,
    "chinese": "要",
    "pinyin": "yào",
    "english": "(bound form) to demand; to coerce",
    "pos": "v"
  },
  {
    "id": 253,
    "chinese": "也",
    "pinyin": "yě",
    "english": "also; too; as well",
    "pos": "adv"
  },
  {
    "id": 254,
    "chinese": "一",
    "pinyin": "yī",
    "english": "one; single; a (article)",
    "pos": "num"
  },
  {
    "id": 255,
    "chinese": "衣服",
    "pinyin": "yīfu",
    "english": "clothes",
    "pos": "n"
  },
  {
    "id": 256,
    "chinese": "医生",
    "pinyin": "yīshēng",
    "english": "doctor",
    "pos": "n"
  },
  {
    "id": 257,
    "chinese": "医院",
    "pinyin": "yīyuàn",
    "english": "hospital",
    "pos": "n"
  },
  {
    "id": 258,
    "chinese": "一半",
    "pinyin": "yíbàn",
    "english": "half",
    "pos": "num"
  },
  {
    "id": 259,
    "chinese": "一下",
    "pinyin": "yíxià",
    "english": "(after a verb) a bit; a little (indicating brief duration, or softening the tone, or suggesting giving sth a try); all at once",
    "pos": "num"
  },
  {
    "id": 260,
    "chinese": "椅子",
    "pinyin": "yǐzi",
    "english": "chair",
    "pos": "n"
  },
  {
    "id": 261,
    "chinese": "一点儿",
    "pinyin": "yìdiǎnr",
    "english": "a little bit; a small amount",
    "pos": "num"
  },
  {
    "id": 262,
    "chinese": "一些",
    "pinyin": "yìxiē",
    "english": "some; a few; a little",
    "pos": "num"
  },
  {
    "id": 263,
    "chinese": "有",
    "pinyin": "yǒu",
    "english": "to have; there is; (bound form) having",
    "pos": "v"
  },
  {
    "id": 264,
    "chinese": "有的",
    "pinyin": "yǒude",
    "english": "(there are) some (who are...); some (exist)",
    "pos": "pron"
  },
  {
    "id": 265,
    "chinese": "有点儿",
    "pinyin": "yǒudiǎnr",
    "english": "slightly; a little; somewhat",
    "pos": "adv"
  },
  {
    "id": 266,
    "chinese": "有些",
    "pinyin": "yǒuxiē",
    "english": "some; somewhat; rather",
    "pos": "pron"
  },
  {
    "id": 267,
    "chinese": "雨",
    "pinyin": "yǔ",
    "english": "rain",
    "pos": "n"
  },
  {
    "id": 268,
    "chinese": "元",
    "pinyin": "yuán",
    "english": "currency unit (esp. Chinese yuan); (bound form) first; original",
    "pos": "mw"
  },
  {
    "id": 269,
    "chinese": "月",
    "pinyin": "yuè",
    "english": "moon; month; monthly",
    "pos": "n"
  },
  {
    "id": 270,
    "chinese": "再",
    "pinyin": "zài",
    "english": "again; once more; re-",
    "pos": "adv"
  },
  {
    "id": 271,
    "chinese": "在",
    "pinyin": "zài",
    "english": "to exist; to be alive; (of sb or sth) to be (located) at",
    "pos": "v"
  },
  {
    "id": 272,
    "chinese": "再见",
    "pinyin": "zàijiàn",
    "english": "goodbye; see you again later",
    "pos": "v"
  },
  {
    "id": 273,
    "chinese": "早",
    "pinyin": "zǎo",
    "english": "early; morning; Good morning!",
    "pos": "adj"
  },
  {
    "id": 274,
    "chinese": "早饭",
    "pinyin": "zǎofàn",
    "english": "breakfast",
    "pos": "n"
  },
  {
    "id": 275,
    "chinese": "早上",
    "pinyin": "zǎoshang",
    "english": "early morning",
    "pos": "n"
  },
  {
    "id": 276,
    "chinese": "怎么",
    "pinyin": "zěnme",
    "english": "how?; what?; why?",
    "pos": "pron"
  },
  {
    "id": 277,
    "chinese": "怎么样",
    "pinyin": "zěnmeyàng",
    "english": "how?; how about?; how was it?",
    "pos": "pron"
  },
  {
    "id": 278,
    "chinese": "找",
    "pinyin": "zhǎo",
    "english": "to try to find; to look for; to call on sb",
    "pos": "v"
  },
  {
    "id": 279,
    "chinese": "这",
    "pinyin": "zhè",
    "english": "(pronoun) this; these; (bound form) this",
    "pos": "pron"
  },
  {
    "id": 280,
    "chinese": "这边",
    "pinyin": "zhèbiān",
    "english": "this side; here",
    "pos": "pron"
  },
  {
    "id": 281,
    "chinese": "这个",
    "pinyin": "zhège",
    "english": "(pronoun) this; (adjective) this",
    "pos": "pron"
  },
  {
    "id": 282,
    "chinese": "这里",
    "pinyin": "zhèlǐ",
    "english": "here; this place",
    "pos": "pron"
  },
  {
    "id": 283,
    "chinese": "这儿",
    "pinyin": "zhèr",
    "english": "here",
    "pos": "pron"
  },
  {
    "id": 284,
    "chinese": "这些",
    "pinyin": "zhèxiē",
    "english": "these",
    "pos": "pron"
  },
  {
    "id": 285,
    "chinese": "真",
    "pinyin": "zhēn",
    "english": "really; truly; indeed",
    "pos": "adv"
  },
  {
    "id": 286,
    "chinese": "正在",
    "pinyin": "zhèngzài",
    "english": "to be in the process of (doing sth); to be currently ...-ing",
    "pos": "adv"
  },
  {
    "id": 287,
    "chinese": "只",
    "pinyin": "zhī",
    "english": "only; merely; just",
    "pos": "mw"
  },
  {
    "id": 288,
    "chinese": "知道",
    "pinyin": "zhīdào",
    "english": "to know; to become aware of",
    "pos": "v"
  },
  {
    "id": 289,
    "chinese": "中国",
    "pinyin": "Zhōngguó",
    "english": "China",
    "pos": "n"
  },
  {
    "id": 290,
    "chinese": "中文",
    "pinyin": "Zhōngwén",
    "english": "Chinese language",
    "pos": "n"
  },
  {
    "id": 291,
    "chinese": "中午",
    "pinyin": "zhōngwǔ",
    "english": "noon; midday",
    "pos": "n"
  },
  {
    "id": 292,
    "chinese": "中学",
    "pinyin": "zhōngxué",
    "english": "middle school",
    "pos": "n"
  },
  {
    "id": 293,
    "chinese": "中学生",
    "pinyin": "zhōngxuéshēng",
    "english": "middle-school student; high school student",
    "pos": "n"
  },
  {
    "id": 294,
    "chinese": "住",
    "pinyin": "zhù",
    "english": "to live; to reside; to stay",
    "pos": "v"
  },
  {
    "id": 295,
    "chinese": "桌子",
    "pinyin": "zhuōzi",
    "english": "table; desk",
    "pos": "n"
  },
  {
    "id": 296,
    "chinese": "字",
    "pinyin": "zì",
    "english": "letter; symbol; character",
    "pos": "n"
  },
  {
    "id": 297,
    "chinese": "昨天",
    "pinyin": "zuótiān",
    "english": "yesterday",
    "pos": "n"
  },
  {
    "id": 298,
    "chinese": "坐",
    "pinyin": "zuò",
    "english": "to sit; to take a seat; to take (a bus, airplane etc)",
    "pos": "v"
  },
  {
    "id": 299,
    "chinese": "做",
    "pinyin": "zuò",
    "english": "to make; to produce; to write",
    "pos": "v"
  },
  {
    "id": 300,
    "chinese": "做饭",
    "pinyin": "zuò fàn",
    "english": "to prepare a meal; to cook",
    "pos": "n"
  }
];
