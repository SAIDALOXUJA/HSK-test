const HSK3_WORDS = [
  {
    "id": 1,
    "chinese": "阿姨",
    "pinyin": "āyí",
    "english": "maternal aunt; step-mother; childcare worker",
    "pos": "n"
  },
  {
    "id": 2,
    "chinese": "矮",
    "pinyin": "ǎi",
    "english": "(of a person) short; (of a wall etc) low; (of rank) inferior (to)",
    "pos": "adj"
  },
  {
    "id": 3,
    "chinese": "爱人",
    "pinyin": "àiren",
    "english": "spouse (PRC); lover (non-PRC)",
    "pos": "n"
  },
  {
    "id": 4,
    "chinese": "安静",
    "pinyin": "ānjìng",
    "english": "quiet; peaceful; calm",
    "pos": "adj"
  },
  {
    "id": 5,
    "chinese": "安全",
    "pinyin": "ānquán",
    "english": "safe; secure; safety",
    "pos": "adj"
  },
  {
    "id": 6,
    "chinese": "把",
    "pinyin": "bǎ",
    "english": "to hold; to grasp; to hold a baby in position to help it urinate or defecate",
    "pos": "mw"
  },
  {
    "id": 7,
    "chinese": "搬",
    "pinyin": "bān",
    "english": "to move (i.e. relocate oneself); to move (sth relatively heavy or bulky); to shift",
    "pos": "v"
  },
  {
    "id": 8,
    "chinese": "班级",
    "pinyin": "bānjí",
    "english": "class (group of students); grade (in school)",
    "pos": "n"
  },
  {
    "id": 9,
    "chinese": "搬家",
    "pinyin": "bānjiā",
    "english": "to move house; to relocate; to remove (sth)",
    "pos": "v"
  },
  {
    "id": 10,
    "chinese": "办",
    "pinyin": "bàn",
    "english": "to take care of (a matter); to deal with (a task, procedure etc); to organize (an event)",
    "pos": "v"
  },
  {
    "id": 11,
    "chinese": "办法",
    "pinyin": "bànfǎ",
    "english": "way of handling sth; means; measure",
    "pos": "n"
  },
  {
    "id": 12,
    "chinese": "办公室",
    "pinyin": "bàngōngshì",
    "english": "office; business premises",
    "pos": "n"
  },
  {
    "id": 13,
    "chinese": "半天",
    "pinyin": "bàntiān",
    "english": "half of the day; a long time; quite a while",
    "pos": "num"
  },
  {
    "id": 14,
    "chinese": "帮助",
    "pinyin": "bāngzhù",
    "english": "assistance; aid; to help",
    "pos": "v"
  },
  {
    "id": 15,
    "chinese": "饱",
    "pinyin": "bǎo",
    "english": "to eat till full; satisfied",
    "pos": "adj"
  },
  {
    "id": 16,
    "chinese": "报纸",
    "pinyin": "bàozhǐ",
    "english": "newspaper; newsprint",
    "pos": "n"
  },
  {
    "id": 17,
    "chinese": "北",
    "pinyin": "běi",
    "english": "north; (classical) to be defeated",
    "pos": "n"
  },
  {
    "id": 18,
    "chinese": "北方",
    "pinyin": "běifāng",
    "english": "north; the northern part a country; China north of the Yellow River",
    "pos": "n"
  },
  {
    "id": 19,
    "chinese": "被",
    "pinyin": "bèi",
    "english": "quilt; to cover (with); (literary) to suffer (a misfortune)",
    "pos": "prep"
  },
  {
    "id": 20,
    "chinese": "笔记",
    "pinyin": "bǐjì",
    "english": "to take down (in writing); notes; a type of literature consisting mainly of short sketches",
    "pos": "n"
  },
  {
    "id": 21,
    "chinese": "比较",
    "pinyin": "bǐjiào",
    "english": "to compare; to contrast; comparatively",
    "pos": "v"
  },
  {
    "id": 22,
    "chinese": "笔记本",
    "pinyin": "bǐjìběn",
    "english": "notebook (stationery) (CL:本); (computing) laptop; notebook (abbr. for 笔记本电脑[bi3 ji4 ben3 dian4 nao3])",
    "pos": "n"
  },
  {
    "id": 23,
    "chinese": "比如",
    "pinyin": "bǐrú",
    "english": "for example; for instance; such as",
    "pos": "v"
  },
  {
    "id": 24,
    "chinese": "比赛",
    "pinyin": "bǐsài",
    "english": "competition (sports etc); match",
    "pos": "v"
  },
  {
    "id": 25,
    "chinese": "必须",
    "pinyin": "bìxū",
    "english": "to have to; must; compulsory",
    "pos": "adv"
  },
  {
    "id": 26,
    "chinese": "变",
    "pinyin": "biàn",
    "english": "to change; to become different; to transform",
    "pos": "v"
  },
  {
    "id": 27,
    "chinese": "遍",
    "pinyin": "biàn",
    "english": "all over; everywhere; time (measure word for complete action)",
    "pos": "mw"
  },
  {
    "id": 28,
    "chinese": "变成",
    "pinyin": "biànchéng",
    "english": "to change into; to turn into; to become",
    "pos": "v"
  },
  {
    "id": 29,
    "chinese": "变化",
    "pinyin": "biànhuà",
    "english": "(intransitive) to change; to vary; change",
    "pos": "v"
  },
  {
    "id": 30,
    "chinese": "表演",
    "pinyin": "biǎoyǎn",
    "english": "play; show; performance",
    "pos": "v"
  },
  {
    "id": 31,
    "chinese": "别的",
    "pinyin": "biéde",
    "english": "else; other",
    "pos": "pron"
  },
  {
    "id": 32,
    "chinese": "别人",
    "pinyin": "biérén",
    "english": "other people; others; other person",
    "pos": "pron"
  },
  {
    "id": 33,
    "chinese": "宾馆",
    "pinyin": "bīnguǎn",
    "english": "guesthouse; lodge; hotel",
    "pos": "n"
  },
  {
    "id": 34,
    "chinese": "冰",
    "pinyin": "bīng",
    "english": "ice; to chill sth",
    "pos": "n"
  },
  {
    "id": 35,
    "chinese": "冰激凌",
    "pinyin": "bīngjīlíng",
    "english": "ice cream",
    "pos": "n"
  },
  {
    "id": 36,
    "chinese": "冰箱",
    "pinyin": "bīngxiāng",
    "english": "refrigerator; (old) icebox",
    "pos": "n"
  },
  {
    "id": 37,
    "chinese": "病人",
    "pinyin": "bìngrén",
    "english": "sick person; patient; invalid",
    "pos": "n"
  },
  {
    "id": 38,
    "chinese": "不但",
    "pinyin": "búdàn",
    "english": "not only (... but also ...)",
    "pos": "conj"
  },
  {
    "id": 39,
    "chinese": "不见",
    "pinyin": "bújiàn",
    "english": "not to see; not to meet; to have disappeared",
    "pos": "v"
  },
  {
    "id": 40,
    "chinese": "不用",
    "pinyin": "búyòng",
    "english": "need not",
    "pos": "adv"
  },
  {
    "id": 41,
    "chinese": "不同",
    "pinyin": "bù tóng",
    "english": "different; distinct; not the same",
    "pos": "n"
  },
  {
    "id": 42,
    "chinese": "不久",
    "pinyin": "bùjiǔ",
    "english": "not long (after); before too long; soon",
    "pos": "adj"
  },
  {
    "id": 43,
    "chinese": "不行",
    "pinyin": "bùxíng",
    "english": "won't do; be out of the question; be no good",
    "pos": "v"
  },
  {
    "id": 44,
    "chinese": "才",
    "pinyin": "cái",
    "english": "ability; talent; sb of a certain type",
    "pos": "adv"
  },
  {
    "id": 45,
    "chinese": "菜单",
    "pinyin": "càidān",
    "english": "menu",
    "pos": "n"
  },
  {
    "id": 46,
    "chinese": "参加",
    "pinyin": "cānjiā",
    "english": "to participate; to take part; to join",
    "pos": "v"
  },
  {
    "id": 47,
    "chinese": "草",
    "pinyin": "cǎo",
    "english": "grass; straw; herb",
    "pos": "n"
  },
  {
    "id": 48,
    "chinese": "草地",
    "pinyin": "cǎodì",
    "english": "lawn; meadow; sod",
    "pos": "n"
  },
  {
    "id": 49,
    "chinese": "层",
    "pinyin": "céng",
    "english": "to pile on top of one another; layer; stratum",
    "pos": "mw"
  },
  {
    "id": 50,
    "chinese": "查",
    "pinyin": "chá",
    "english": "to research; to check; to investigate",
    "pos": "v"
  },
  {
    "id": 51,
    "chinese": "差",
    "pinyin": "chà",
    "english": "difference; discrepancy; (math.) difference (amount remaining after a subtraction)",
    "pos": "adj"
  },
  {
    "id": 52,
    "chinese": "差不多",
    "pinyin": "chàbuduō",
    "english": "almost; nearly; more or less",
    "pos": "adj"
  },
  {
    "id": 53,
    "chinese": "尝",
    "pinyin": "cháng",
    "english": "to taste; to try (food); to experience",
    "pos": "v"
  },
  {
    "id": 54,
    "chinese": "常",
    "pinyin": "cháng",
    "english": "always; ever; often",
    "pos": "adv"
  },
  {
    "id": 55,
    "chinese": "常见",
    "pinyin": "cháng jiàn",
    "english": "commonly seen; common; to see sth frequently",
    "pos": "n"
  },
  {
    "id": 56,
    "chinese": "常用",
    "pinyin": "cháng yòng",
    "english": "in common usage",
    "pos": "n"
  },
  {
    "id": 57,
    "chinese": "常常",
    "pinyin": "chángcháng",
    "english": "frequently; often",
    "pos": "adv"
  },
  {
    "id": 58,
    "chinese": "衬衫",
    "pinyin": "chènshān",
    "english": "shirt; blouse",
    "pos": "n"
  },
  {
    "id": 59,
    "chinese": "成绩",
    "pinyin": "chéngjì",
    "english": "achievement; performance records; grades",
    "pos": "n"
  },
  {
    "id": 60,
    "chinese": "城市",
    "pinyin": "chéngshì",
    "english": "city; town",
    "pos": "n"
  },
  {
    "id": 61,
    "chinese": "迟到",
    "pinyin": "chídào",
    "english": "to arrive late",
    "pos": "v"
  },
  {
    "id": 62,
    "chinese": "出发",
    "pinyin": "chūfā",
    "english": "to set off; to start (on a journey)",
    "pos": "v"
  },
  {
    "id": 63,
    "chinese": "出生",
    "pinyin": "chūshēng",
    "english": "to be born",
    "pos": "v"
  },
  {
    "id": 64,
    "chinese": "出院",
    "pinyin": "chūyuàn",
    "english": "to leave hospital; to be discharged from hospital",
    "pos": "v"
  },
  {
    "id": 65,
    "chinese": "初中",
    "pinyin": "chūzhōng",
    "english": "junior high school (abbr. for 初级中学[chu1 ji2 zhong1 xue2])",
    "pos": "n"
  },
  {
    "id": 66,
    "chinese": "除了",
    "pinyin": "chúle",
    "english": "apart from; besides; in addition to (used to exclude, as in 除了他，除了他，谁也没来[chu2 le5 ta1 , shei2 ye3 mei2 lai2] \"apart from him, nobody came\", or to include, as in 除了英語，除了英语，他也会法语[chu2 le5 Ying1 yu3 , ta1 ye3 hui4 Fa3 yu3] \"in addition to English, he also knows French\")",
    "pos": "prep"
  },
  {
    "id": 67,
    "chinese": "船",
    "pinyin": "chuán",
    "english": "boat; ship; vessel",
    "pos": "n"
  },
  {
    "id": 68,
    "chinese": "春天",
    "pinyin": "chūntiān",
    "english": "spring (season)",
    "pos": "n"
  },
  {
    "id": 69,
    "chinese": "词典",
    "pinyin": "cídiǎn",
    "english": "dictionary",
    "pos": "n"
  },
  {
    "id": 70,
    "chinese": "聪明",
    "pinyin": "cōngmíng",
    "english": "intelligent; clever; bright",
    "pos": "adj"
  },
  {
    "id": 71,
    "chinese": "打扫",
    "pinyin": "dǎsǎo",
    "english": "to clean; to sweep",
    "pos": "v"
  },
  {
    "id": 72,
    "chinese": "打算",
    "pinyin": "dǎsuàn",
    "english": "to plan; to intend; to calculate",
    "pos": "v"
  },
  {
    "id": 73,
    "chinese": "大概",
    "pinyin": "dàgài",
    "english": "roughly; probably; rough",
    "pos": "adj"
  },
  {
    "id": 74,
    "chinese": "大人",
    "pinyin": "dàren",
    "english": "adult; grownup; title of respect toward superiors",
    "pos": "n"
  },
  {
    "id": 75,
    "chinese": "大小",
    "pinyin": "dàxiǎo",
    "english": "large and small; size; adults and children",
    "pos": "n"
  },
  {
    "id": 76,
    "chinese": "大熊猫",
    "pinyin": "dàxióngmāo",
    "english": "giant panda (Ailuropoda melanoleuca)",
    "pos": "n"
  },
  {
    "id": 77,
    "chinese": "大衣",
    "pinyin": "dàyī",
    "english": "overcoat; topcoat; cloak",
    "pos": "n"
  },
  {
    "id": 78,
    "chinese": "带",
    "pinyin": "dài",
    "english": "band; belt; girdle",
    "pos": "v"
  },
  {
    "id": 79,
    "chinese": "担心",
    "pinyin": "dānxīn",
    "english": "anxious; worried; uneasy",
    "pos": "v"
  },
  {
    "id": 80,
    "chinese": "蛋糕",
    "pinyin": "dàngāo",
    "english": "cake",
    "pos": "n"
  },
  {
    "id": 81,
    "chinese": "当然",
    "pinyin": "dāngrán",
    "english": "only natural; as it should be; certainly",
    "pos": "adv"
  },
  {
    "id": 82,
    "chinese": "到处",
    "pinyin": "dàochù",
    "english": "everywhere",
    "pos": "adv"
  },
  {
    "id": 83,
    "chinese": "得",
    "pinyin": "de",
    "english": "(complement particle after verb/adj to describe manner or degree)",
    "pos": "part"
  },
  {
    "id": 84,
    "chinese": "得到",
    "pinyin": "dédào",
    "english": "to get; to obtain; to receive",
    "pos": "v"
  },
  {
    "id": 85,
    "chinese": "得分",
    "pinyin": "défēn",
    "english": "to score a point (in a competition, test etc); score; rating",
    "pos": "v"
  },
  {
    "id": 86,
    "chinese": "的话",
    "pinyin": "dehuà",
    "english": "if (coming after a conditional clause)",
    "pos": "part"
  },
  {
    "id": 87,
    "chinese": "得",
    "pinyin": "de",
    "english": "(complement particle after verb/adj to describe manner or degree)",
    "pos": "part"
  },
  {
    "id": 88,
    "chinese": "灯",
    "pinyin": "dēng",
    "english": "lamp; light; lantern",
    "pos": "n"
  },
  {
    "id": 89,
    "chinese": "地",
    "pinyin": "de",
    "english": "-ly (structural particle creating adverbs); earth; ground",
    "pos": "part"
  },
  {
    "id": 90,
    "chinese": "地点",
    "pinyin": "dìdiǎn",
    "english": "place; site; location",
    "pos": "n"
  },
  {
    "id": 91,
    "chinese": "地方",
    "pinyin": "dìfang",
    "english": "region; regional (away from the central administration); local",
    "pos": "n"
  },
  {
    "id": 92,
    "chinese": "地图",
    "pinyin": "dìtú",
    "english": "map",
    "pos": "n"
  },
  {
    "id": 93,
    "chinese": "电",
    "pinyin": "diàn",
    "english": "lightning; electricity; electric (bound form)",
    "pos": "n"
  },
  {
    "id": 94,
    "chinese": "电梯",
    "pinyin": "diàntī",
    "english": "elevator; escalator",
    "pos": "n"
  },
  {
    "id": 95,
    "chinese": "电子书",
    "pinyin": "diànzǐshū",
    "english": "electronic book; e-book; e-book reader",
    "pos": "n"
  },
  {
    "id": 96,
    "chinese": "丢",
    "pinyin": "diū",
    "english": "to lose; to put aside; to throw",
    "pos": "v"
  },
  {
    "id": 97,
    "chinese": "东",
    "pinyin": "dōng",
    "english": "east; host (i.e. sitting on east side of guest); landlord",
    "pos": "n"
  },
  {
    "id": 98,
    "chinese": "东北",
    "pinyin": "dōngběi",
    "english": "northeast",
    "pos": "n"
  },
  {
    "id": 99,
    "chinese": "东方",
    "pinyin": "dōngfāng",
    "english": "east",
    "pos": "n"
  },
  {
    "id": 100,
    "chinese": "东南",
    "pinyin": "dōngnán",
    "english": "southeast",
    "pos": "n"
  },
  {
    "id": 101,
    "chinese": "冬天",
    "pinyin": "dōngtiān",
    "english": "winter",
    "pos": "n"
  },
  {
    "id": 102,
    "chinese": "懂得",
    "pinyin": "dǒngde",
    "english": "to understand; to know; to comprehend",
    "pos": "v"
  },
  {
    "id": 103,
    "chinese": "动物",
    "pinyin": "dòngwù",
    "english": "animal",
    "pos": "n"
  },
  {
    "id": 104,
    "chinese": "动物园",
    "pinyin": "dòngwùyuán",
    "english": "zoo",
    "pos": "n"
  },
  {
    "id": 105,
    "chinese": "短",
    "pinyin": "duǎn",
    "english": "short; brief; to lack",
    "pos": "adj"
  },
  {
    "id": 106,
    "chinese": "短裤",
    "pinyin": "duǎnkù",
    "english": "short pants; shorts",
    "pos": "n"
  },
  {
    "id": 107,
    "chinese": "段",
    "pinyin": "duàn",
    "english": "paragraph; section; segment",
    "pos": "mw"
  },
  {
    "id": 108,
    "chinese": "锻炼",
    "pinyin": "duànliàn",
    "english": "to toughen; to temper; to engage in physical exercise",
    "pos": "v"
  },
  {
    "id": 109,
    "chinese": "对话",
    "pinyin": "duìhuà",
    "english": "to talk (with sb); dialogue; conversation",
    "pos": "v"
  },
  {
    "id": 110,
    "chinese": "饿",
    "pinyin": "è",
    "english": "hungry; to starve (sb)",
    "pos": "adj"
  },
  {
    "id": 111,
    "chinese": "而且",
    "pinyin": "érqiě",
    "english": "(not only ...) but also; moreover; in addition",
    "pos": "conj"
  },
  {
    "id": 112,
    "chinese": "耳朵",
    "pinyin": "ěrduo",
    "english": "ear; handle (on a cup)",
    "pos": "n"
  },
  {
    "id": 113,
    "chinese": "耳机",
    "pinyin": "ěrjī",
    "english": "headphones; earphones; telephone receiver",
    "pos": "n"
  },
  {
    "id": 114,
    "chinese": "发",
    "pinyin": "fā",
    "english": "to send out; to show (one's feeling); to issue",
    "pos": "v"
  },
  {
    "id": 115,
    "chinese": "发烧",
    "pinyin": "fāshāo",
    "english": "to have a high temperature (from illness); to have a fever; (fig.) to be fascinated with",
    "pos": "v"
  },
  {
    "id": 116,
    "chinese": "发生",
    "pinyin": "fāshēng",
    "english": "to happen; to occur; to take place",
    "pos": "v"
  },
  {
    "id": 117,
    "chinese": "发现",
    "pinyin": "fāxiàn",
    "english": "to notice; to become aware of; to discover",
    "pos": "v"
  },
  {
    "id": 118,
    "chinese": "发展",
    "pinyin": "fāzhǎn",
    "english": "development; growth; to develop",
    "pos": "v"
  },
  {
    "id": 119,
    "chinese": "方便",
    "pinyin": "fāngbiàn",
    "english": "convenient; suitable; to facilitate",
    "pos": "adj"
  },
  {
    "id": 120,
    "chinese": "方便面",
    "pinyin": "fāngbiànmiàn",
    "english": "instant noodles",
    "pos": "n"
  },
  {
    "id": 121,
    "chinese": "方法",
    "pinyin": "fāngfǎ",
    "english": "method; way; technique",
    "pos": "n"
  },
  {
    "id": 122,
    "chinese": "方向",
    "pinyin": "fāngxiàng",
    "english": "direction; orientation",
    "pos": "n"
  },
  {
    "id": 123,
    "chinese": "房子",
    "pinyin": "fángzi",
    "english": "house; building (single- or two-story); apartment",
    "pos": "n"
  },
  {
    "id": 124,
    "chinese": "放",
    "pinyin": "fàng",
    "english": "to put; to place; to release",
    "pos": "v"
  },
  {
    "id": 125,
    "chinese": "放假",
    "pinyin": "fàngjià",
    "english": "to have a holiday or vacation",
    "pos": "v"
  },
  {
    "id": 126,
    "chinese": "放心",
    "pinyin": "fàngxīn",
    "english": "to feel relieved; to feel reassured; to be at ease",
    "pos": "v"
  },
  {
    "id": 127,
    "chinese": "放学",
    "pinyin": "fàngxué",
    "english": "to dismiss students at the end of the school day",
    "pos": "v"
  },
  {
    "id": 128,
    "chinese": "分开",
    "pinyin": "fēnkāi",
    "english": "to separate; to part",
    "pos": "v"
  },
  {
    "id": 129,
    "chinese": "风",
    "pinyin": "fēng",
    "english": "wind; news; style",
    "pos": "n"
  },
  {
    "id": 130,
    "chinese": "封",
    "pinyin": "fēng",
    "english": "to confer; to grant; to bestow a title",
    "pos": "mw"
  },
  {
    "id": 131,
    "chinese": "夫妻",
    "pinyin": "fūqī",
    "english": "husband and wife; married couple",
    "pos": "n"
  },
  {
    "id": 132,
    "chinese": "服务",
    "pinyin": "fúwù",
    "english": "to serve; service",
    "pos": "v"
  },
  {
    "id": 133,
    "chinese": "附近",
    "pinyin": "fùjìn",
    "english": "nearby; neighboring; (in the) vicinity (of)",
    "pos": "n"
  },
  {
    "id": 134,
    "chinese": "复习",
    "pinyin": "fùxí",
    "english": "to review; revision",
    "pos": "v"
  },
  {
    "id": 135,
    "chinese": "该",
    "pinyin": "gāi",
    "english": "should; ought to; probably",
    "pos": "v"
  },
  {
    "id": 136,
    "chinese": "干净",
    "pinyin": "gānjìng",
    "english": "clean; neat",
    "pos": "adj"
  },
  {
    "id": 137,
    "chinese": "感兴趣",
    "pinyin": "gǎn xìngqù",
    "english": "to be interested",
    "pos": "n"
  },
  {
    "id": 138,
    "chinese": "感到",
    "pinyin": "gǎndào",
    "english": "to feel; to sense; to perceive",
    "pos": "v"
  },
  {
    "id": 139,
    "chinese": "感冒",
    "pinyin": "gǎnmào",
    "english": "to catch cold; (common) cold",
    "pos": "n"
  },
  {
    "id": 140,
    "chinese": "干",
    "pinyin": "gàn",
    "english": "to do; to work; to act",
    "pos": "v"
  },
  {
    "id": 141,
    "chinese": "刚",
    "pinyin": "gāng",
    "english": "hard; firm; strong",
    "pos": "adv"
  },
  {
    "id": 142,
    "chinese": "刚才",
    "pinyin": "gāngcái",
    "english": "just now; a moment ago",
    "pos": "n"
  },
  {
    "id": 143,
    "chinese": "刚刚",
    "pinyin": "gānggāng",
    "english": "just recently; just a moment ago",
    "pos": "adv"
  },
  {
    "id": 144,
    "chinese": "高铁",
    "pinyin": "gāotiě",
    "english": "high speed rail",
    "pos": "n"
  },
  {
    "id": 145,
    "chinese": "根据",
    "pinyin": "gēnjù",
    "english": "according to; based on; basis",
    "pos": "v"
  },
  {
    "id": 146,
    "chinese": "更",
    "pinyin": "gèng",
    "english": "to change or replace; to experience; one of the five two-hour periods into which the night was formerly divided",
    "pos": "adv"
  },
  {
    "id": 147,
    "chinese": "公斤",
    "pinyin": "gōngjīn",
    "english": "kilogram (kg)",
    "pos": "mw"
  },
  {
    "id": 148,
    "chinese": "公园",
    "pinyin": "gōngyuán",
    "english": "park (for public recreation)",
    "pos": "n"
  },
  {
    "id": 149,
    "chinese": "工作日",
    "pinyin": "gōngzuòrì",
    "english": "workday; working day; weekday",
    "pos": "n"
  },
  {
    "id": 150,
    "chinese": "故事",
    "pinyin": "gùshi",
    "english": "old practice",
    "pos": "n"
  },
  {
    "id": 151,
    "chinese": "刮",
    "pinyin": "guā",
    "english": "to scrape; to blow; to shave",
    "pos": "v"
  },
  {
    "id": 152,
    "chinese": "关",
    "pinyin": "guān",
    "english": "mountain pass; to close; to shut",
    "pos": "v"
  },
  {
    "id": 153,
    "chinese": "关机",
    "pinyin": "guānjī",
    "english": "to turn off (a machine or device); to finish shooting a film",
    "pos": "v"
  },
  {
    "id": 154,
    "chinese": "关系",
    "pinyin": "guānxì",
    "english": "relation; relationship; to concern",
    "pos": "n"
  },
  {
    "id": 155,
    "chinese": "关心",
    "pinyin": "guānxīn",
    "english": "to be concerned about; to care about",
    "pos": "v"
  },
  {
    "id": 156,
    "chinese": "关于",
    "pinyin": "guānyú",
    "english": "pertaining to; concerning; with regard to",
    "pos": "prep"
  },
  {
    "id": 157,
    "chinese": "关注",
    "pinyin": "guānzhù",
    "english": "to pay attention to; to follow sth closely; to follow (on social media)",
    "pos": "v"
  },
  {
    "id": 158,
    "chinese": "国家",
    "pinyin": "guójiā",
    "english": "country; nation; state",
    "pos": "n"
  },
  {
    "id": 159,
    "chinese": "过节",
    "pinyin": "guòjié",
    "english": "to celebrate a festival; after the celebrations (i.e. once the festival is over)",
    "pos": "v"
  },
  {
    "id": 160,
    "chinese": "过去",
    "pinyin": "guòqù",
    "english": "(in the) past; former; previous",
    "pos": "n"
  },
  {
    "id": 161,
    "chinese": "海",
    "pinyin": "hǎi",
    "english": "ocean; sea",
    "pos": "n"
  },
  {
    "id": 162,
    "chinese": "害怕",
    "pinyin": "hàipà",
    "english": "to be afraid; to be scared",
    "pos": "v"
  },
  {
    "id": 163,
    "chinese": "好多",
    "pinyin": "hǎoduō",
    "english": "many; quite a lot; much better",
    "pos": "num"
  },
  {
    "id": 164,
    "chinese": "好久",
    "pinyin": "hǎojiǔ",
    "english": "quite a while",
    "pos": "adj"
  },
  {
    "id": 165,
    "chinese": "好像",
    "pinyin": "hǎoxiàng",
    "english": "as if; to seem like",
    "pos": "v"
  },
  {
    "id": 166,
    "chinese": "号码",
    "pinyin": "hàomǎ",
    "english": "number",
    "pos": "n"
  },
  {
    "id": 167,
    "chinese": "河",
    "pinyin": "hé",
    "english": "river (CL:条,道); (bound form) the Yellow River; (bound form) the Milky Way",
    "pos": "n"
  },
  {
    "id": 168,
    "chinese": "合适",
    "pinyin": "héshì",
    "english": "suitable; fitting; appropriate",
    "pos": "adj"
  },
  {
    "id": 169,
    "chinese": "黑板",
    "pinyin": "hēibǎn",
    "english": "blackboard",
    "pos": "n"
  },
  {
    "id": 170,
    "chinese": "红绿灯",
    "pinyin": "hóng-lǜdēng",
    "english": "traffic light; traffic signal",
    "pos": "n"
  },
  {
    "id": 171,
    "chinese": "后来",
    "pinyin": "hòulái",
    "english": "afterwards; later; newly arrived",
    "pos": "n"
  },
  {
    "id": 172,
    "chinese": "后年",
    "pinyin": "hòunián",
    "english": "the year after next",
    "pos": "n"
  },
  {
    "id": 173,
    "chinese": "后天",
    "pinyin": "hòutiān",
    "english": "the day after tomorrow; life after birth (the period in which one develops through experiences, contrasted with 先天[xian1 tian1]); acquired (not innate or congenital)",
    "pos": "n"
  },
  {
    "id": 174,
    "chinese": "护照",
    "pinyin": "hùzhào",
    "english": "passport",
    "pos": "n"
  },
  {
    "id": 175,
    "chinese": "花园",
    "pinyin": "huāyuán",
    "english": "garden (for flowers, ornamental plants etc); (landscaped) park; yard with decorative plants",
    "pos": "n"
  },
  {
    "id": 176,
    "chinese": "画家",
    "pinyin": "huàjiā",
    "english": "painter",
    "pos": "n"
  },
  {
    "id": 177,
    "chinese": "欢迎",
    "pinyin": "huānyíng",
    "english": "to welcome; welcome",
    "pos": "v"
  },
  {
    "id": 178,
    "chinese": "还",
    "pinyin": "huán",
    "english": "still; still in progress; still more",
    "pos": "v"
  },
  {
    "id": 179,
    "chinese": "环境",
    "pinyin": "huánjìng",
    "english": "environment; circumstances; surroundings",
    "pos": "n"
  },
  {
    "id": 180,
    "chinese": "换",
    "pinyin": "huàn",
    "english": "to exchange; to change (clothes etc); to substitute",
    "pos": "v"
  },
  {
    "id": 181,
    "chinese": "黄色",
    "pinyin": "huángsè",
    "english": "yellow; vulgar; lewd",
    "pos": "n"
  },
  {
    "id": 182,
    "chinese": "回答",
    "pinyin": "huídá",
    "english": "to reply; to answer; reply",
    "pos": "v"
  },
  {
    "id": 183,
    "chinese": "会",
    "pinyin": "huì",
    "english": "can; to have the skill; to know how to",
    "pos": "n"
  },
  {
    "id": 184,
    "chinese": "会议",
    "pinyin": "huìyì",
    "english": "meeting; conference",
    "pos": "n"
  },
  {
    "id": 185,
    "chinese": "或",
    "pinyin": "huò",
    "english": "maybe; perhaps; might",
    "pos": "conj"
  },
  {
    "id": 186,
    "chinese": "或者",
    "pinyin": "huòzhě",
    "english": "or; possibly; maybe",
    "pos": "conj"
  },
  {
    "id": 187,
    "chinese": "鸡",
    "pinyin": "jī",
    "english": "fowl; chicken",
    "pos": "n"
  },
  {
    "id": 188,
    "chinese": "几乎",
    "pinyin": "jīhū",
    "english": "almost; nearly; practically",
    "pos": "adv"
  },
  {
    "id": 189,
    "chinese": "机会",
    "pinyin": "jīhuì",
    "english": "opportunity; chance; occasion",
    "pos": "n"
  },
  {
    "id": 190,
    "chinese": "极",
    "pinyin": "jí",
    "english": "extremely; pole (geography, physics); utmost",
    "pos": "adv"
  },
  {
    "id": 191,
    "chinese": "急",
    "pinyin": "jí",
    "english": "urgent; pressing; rapid",
    "pos": "adj"
  },
  {
    "id": 192,
    "chinese": "记",
    "pinyin": "jì",
    "english": "to record; to note; to memorize",
    "pos": "v"
  },
  {
    "id": 193,
    "chinese": "季",
    "pinyin": "jì",
    "english": "season; the last month of a season; fourth or youngest amongst brothers",
    "pos": "n"
  },
  {
    "id": 194,
    "chinese": "季节",
    "pinyin": "jìjié",
    "english": "time; season; period",
    "pos": "n"
  },
  {
    "id": 195,
    "chinese": "加",
    "pinyin": "jiā",
    "english": "to add; (math.) plus; to increase",
    "pos": "v"
  },
  {
    "id": 196,
    "chinese": "假期",
    "pinyin": "jiàqī",
    "english": "vacation",
    "pos": "n"
  },
  {
    "id": 197,
    "chinese": "坚持",
    "pinyin": "jiānchí",
    "english": "to persevere with; to persist in; to insist on",
    "pos": "v"
  },
  {
    "id": 198,
    "chinese": "检查",
    "pinyin": "jiǎnchá",
    "english": "inspection; to examine; to inspect",
    "pos": "v"
  },
  {
    "id": 199,
    "chinese": "简单",
    "pinyin": "jiǎndān",
    "english": "simple; not complicated",
    "pos": "adj"
  },
  {
    "id": 200,
    "chinese": "检票",
    "pinyin": "jiǎnpiào",
    "english": "to inspect a ticket; to examine a ballot",
    "pos": "v"
  },
  {
    "id": 201,
    "chinese": "健康",
    "pinyin": "jiànkāng",
    "english": "health; healthy",
    "pos": "adj"
  },
  {
    "id": 202,
    "chinese": "见面",
    "pinyin": "jiànmiàn",
    "english": "to meet; to see each other",
    "pos": "v"
  },
  {
    "id": 203,
    "chinese": "讲",
    "pinyin": "jiǎng",
    "english": "to speak; to explain; to negotiate",
    "pos": "v"
  },
  {
    "id": 204,
    "chinese": "角",
    "pinyin": "jiǎo",
    "english": "angle; corner; horn",
    "pos": "mw"
  },
  {
    "id": 205,
    "chinese": "脚",
    "pinyin": "jiǎo",
    "english": "foot; leg (of an animal or an object); base (of an object)",
    "pos": "n"
  },
  {
    "id": 206,
    "chinese": "接",
    "pinyin": "jiē",
    "english": "to receive; to answer (the phone); to meet or welcome sb",
    "pos": "v"
  },
  {
    "id": 207,
    "chinese": "街",
    "pinyin": "jiē",
    "english": "street",
    "pos": "n"
  },
  {
    "id": 208,
    "chinese": "节",
    "pinyin": "jié",
    "english": "festival; holiday; node; joint; section; measure word for class periods",
    "pos": "n"
  },
  {
    "id": 209,
    "chinese": "结婚",
    "pinyin": "jiéhūn",
    "english": "to marry; to get married",
    "pos": "v"
  },
  {
    "id": 210,
    "chinese": "节目",
    "pinyin": "jiémù",
    "english": "(TV or radio) program; show; item",
    "pos": "n"
  },
  {
    "id": 211,
    "chinese": "节日",
    "pinyin": "jiérì",
    "english": "holiday; festival",
    "pos": "n"
  },
  {
    "id": 212,
    "chinese": "结束",
    "pinyin": "jiéshù",
    "english": "termination; to finish; to end",
    "pos": "v"
  },
  {
    "id": 213,
    "chinese": "解决",
    "pinyin": "jiějué",
    "english": "to solve; to resolve; to settle (a problem)",
    "pos": "v"
  },
  {
    "id": 214,
    "chinese": "姐妹",
    "pinyin": "jiěmèi",
    "english": "sisters; siblings; sister (school, city etc)",
    "pos": "n"
  },
  {
    "id": 215,
    "chinese": "借",
    "pinyin": "jiè",
    "english": "to borrow; (used in combination with 给 or 出 etc) to lend; to make use of",
    "pos": "v"
  },
  {
    "id": 216,
    "chinese": "斤",
    "pinyin": "jīn",
    "english": "catty; (PRC) weight equal to 500 g; (Tw) weight equal to 600 g",
    "pos": "mw"
  },
  {
    "id": 217,
    "chinese": "经过",
    "pinyin": "jīngguò",
    "english": "to pass; to go through; process",
    "pos": "v"
  },
  {
    "id": 218,
    "chinese": "经理",
    "pinyin": "jīnglǐ",
    "english": "manager; director",
    "pos": "n"
  },
  {
    "id": 219,
    "chinese": "久",
    "pinyin": "jiǔ",
    "english": "(of a period of time) long",
    "pos": "adj"
  },
  {
    "id": 220,
    "chinese": "酒",
    "pinyin": "jiǔ",
    "english": "wine (esp. rice wine); liquor; spirits",
    "pos": "n"
  },
  {
    "id": 221,
    "chinese": "旧",
    "pinyin": "jiù",
    "english": "old; opposite: new 新; former",
    "pos": "adj"
  },
  {
    "id": 222,
    "chinese": "句",
    "pinyin": "jù",
    "english": "sentence; clause; phrase",
    "pos": "mw"
  },
  {
    "id": 223,
    "chinese": "句子",
    "pinyin": "jùzi",
    "english": "sentence",
    "pos": "n"
  },
  {
    "id": 224,
    "chinese": "决定",
    "pinyin": "juédìng",
    "english": "to decide; to determine; to make up one's mind",
    "pos": "v"
  },
  {
    "id": 225,
    "chinese": "卡",
    "pinyin": "kǎ",
    "english": "to stop; to block; (computing) (coll.) slow",
    "pos": "n"
  },
  {
    "id": 226,
    "chinese": "开花",
    "pinyin": "kāihuā",
    "english": "to bloom; to blossom; to flower",
    "pos": "v"
  },
  {
    "id": 227,
    "chinese": "开会",
    "pinyin": "kāihuì",
    "english": "to hold a meeting; to attend a meeting",
    "pos": "v"
  },
  {
    "id": 228,
    "chinese": "开机",
    "pinyin": "kāijī",
    "english": "to start an engine; to boot up (a computer); to press Ctrl-Alt-Delete",
    "pos": "v"
  },
  {
    "id": 229,
    "chinese": "开心",
    "pinyin": "kāixīn",
    "english": "to feel happy; to rejoice; to have a great time",
    "pos": "adj"
  },
  {
    "id": 230,
    "chinese": "看来",
    "pinyin": "kànlái",
    "english": "apparently; it seems that",
    "pos": "v"
  },
  {
    "id": 231,
    "chinese": "可",
    "pinyin": "kě",
    "english": "(prefix) can; may; able to",
    "pos": "conj"
  },
  {
    "id": 232,
    "chinese": "渴",
    "pinyin": "kě",
    "english": "thirsty",
    "pos": "adj"
  },
  {
    "id": 233,
    "chinese": "可爱",
    "pinyin": "kě’ài",
    "english": "adorable; cute; lovely",
    "pos": "adj"
  },
  {
    "id": 234,
    "chinese": "可是",
    "pinyin": "kěshì",
    "english": "but; however; (used for emphasis) indeed",
    "pos": "conj"
  },
  {
    "id": 235,
    "chinese": "刻",
    "pinyin": "kè",
    "english": "quarter (hour); moment; to carve",
    "pos": "mw"
  },
  {
    "id": 236,
    "chinese": "课本",
    "pinyin": "kèběn",
    "english": "textbook",
    "pos": "n"
  },
  {
    "id": 237,
    "chinese": "客人",
    "pinyin": "kèrén",
    "english": "visitor; guest; customer",
    "pos": "n"
  },
  {
    "id": 238,
    "chinese": "课文",
    "pinyin": "kèwén",
    "english": "text",
    "pos": "n"
  },
  {
    "id": 239,
    "chinese": "空调",
    "pinyin": "kōngtiáo",
    "english": "air conditioning; air conditioner (including units that have a heating mode)",
    "pos": "n"
  },
  {
    "id": 240,
    "chinese": "哭",
    "pinyin": "kū",
    "english": "to cry; to weep",
    "pos": "v"
  },
  {
    "id": 241,
    "chinese": "筷子",
    "pinyin": "kuàizi",
    "english": "chopsticks",
    "pos": "n"
  },
  {
    "id": 242,
    "chinese": "矿泉水",
    "pinyin": "kuàngquánshuǐ",
    "english": "mineral water",
    "pos": "n"
  },
  {
    "id": 243,
    "chinese": "来自",
    "pinyin": "láizì",
    "english": "to come from (a place); From: (in email header)",
    "pos": "v"
  },
  {
    "id": 244,
    "chinese": "蓝",
    "pinyin": "lán",
    "english": "blue; indigo plant",
    "pos": "adj"
  },
  {
    "id": 245,
    "chinese": "老",
    "pinyin": "lǎo",
    "english": "old; aged; experienced; always",
    "pos": "adj"
  },
  {
    "id": 246,
    "chinese": "老人",
    "pinyin": "lǎorén",
    "english": "old man or woman; the elderly; one's aged parents or grandparents",
    "pos": "n"
  },
  {
    "id": 247,
    "chinese": "离开",
    "pinyin": "líkāi",
    "english": "to depart; to leave",
    "pos": "v"
  },
  {
    "id": 248,
    "chinese": "礼物",
    "pinyin": "lǐwù",
    "english": "gift; present",
    "pos": "n"
  },
  {
    "id": 249,
    "chinese": "历史",
    "pinyin": "lìshǐ",
    "english": "history",
    "pos": "n"
  },
  {
    "id": 250,
    "chinese": "脸",
    "pinyin": "liǎn",
    "english": "face",
    "pos": "n"
  },
  {
    "id": 251,
    "chinese": "练",
    "pinyin": "liàn",
    "english": "to practice; to train; to drill",
    "pos": "v"
  },
  {
    "id": 252,
    "chinese": "练习",
    "pinyin": "liànxí",
    "english": "to practice; exercise; drill",
    "pos": "v"
  },
  {
    "id": 253,
    "chinese": "凉快",
    "pinyin": "liángkuai",
    "english": "pleasantly cool (weather etc); to cool oneself; to cool off",
    "pos": "adj"
  },
  {
    "id": 254,
    "chinese": "辆",
    "pinyin": "liàng",
    "english": "measure word for vehicles (cars, buses, bicycles)",
    "pos": "mw"
  },
  {
    "id": 255,
    "chinese": "聊",
    "pinyin": "liáo",
    "english": "(coll.) to chat; (literary) temporarily; for a while",
    "pos": "v"
  },
  {
    "id": 256,
    "chinese": "聊天儿",
    "pinyin": "liáotiānr",
    "english": "to chat; to gossip",
    "pos": "v"
  },
  {
    "id": 257,
    "chinese": "了解",
    "pinyin": "liǎojiě",
    "english": "to understand; to realize; to find out",
    "pos": "v"
  },
  {
    "id": 258,
    "chinese": "邻居",
    "pinyin": "línjū",
    "english": "neighbor",
    "pos": "n"
  },
  {
    "id": 259,
    "chinese": "留学",
    "pinyin": "liúxué",
    "english": "to study abroad",
    "pos": "v"
  },
  {
    "id": 260,
    "chinese": "留学生",
    "pinyin": "liúxuéshēng",
    "english": "student studying abroad; returned student; foreign student",
    "pos": "n"
  },
  {
    "id": 261,
    "chinese": "楼梯",
    "pinyin": "lóutī",
    "english": "stair; staircase",
    "pos": "n"
  },
  {
    "id": 262,
    "chinese": "路边",
    "pinyin": "lùbiān",
    "english": "curb; roadside; wayside",
    "pos": "n"
  },
  {
    "id": 263,
    "chinese": "路口",
    "pinyin": "lùkǒu",
    "english": "crossing; intersection (of roads)",
    "pos": "n"
  },
  {
    "id": 264,
    "chinese": "马",
    "pinyin": "mǎ",
    "english": "horse; horse or cavalry piece in Chinese chess",
    "pos": "n"
  },
  {
    "id": 265,
    "chinese": "马路",
    "pinyin": "mǎlù",
    "english": "street; road",
    "pos": "n"
  },
  {
    "id": 266,
    "chinese": "马上",
    "pinyin": "mǎshàng",
    "english": "at once; right away; immediately",
    "pos": "adv"
  },
  {
    "id": 267,
    "chinese": "满意",
    "pinyin": "mǎnyì",
    "english": "satisfied; pleased; to one's satisfaction",
    "pos": "v"
  },
  {
    "id": 268,
    "chinese": "毛",
    "pinyin": "máo",
    "english": "hair; feather; down",
    "pos": "mw"
  },
  {
    "id": 269,
    "chinese": "米",
    "pinyin": "mǐ",
    "english": "uncooked rice; meter (unit of length); (slang) Chinese yuan",
    "pos": "mw"
  },
  {
    "id": 270,
    "chinese": "面前",
    "pinyin": "miànqián",
    "english": "in front of; facing; (in the) presence (of)",
    "pos": "n"
  },
  {
    "id": 271,
    "chinese": "明白",
    "pinyin": "míngbai",
    "english": "clear; obvious; unequivocal",
    "pos": "adj"
  },
  {
    "id": 272,
    "chinese": "名单",
    "pinyin": "míngdān",
    "english": "list of names",
    "pos": "n"
  },
  {
    "id": 273,
    "chinese": "名人",
    "pinyin": "míngrén",
    "english": "personage; celebrity",
    "pos": "n"
  },
  {
    "id": 274,
    "chinese": "南",
    "pinyin": "nán",
    "english": "used in 南无[na1 mo2]; Taiwan pr.",
    "pos": "n"
  },
  {
    "id": 275,
    "chinese": "难",
    "pinyin": "nán",
    "english": "difficult (to...); problem; difficulty",
    "pos": "adj"
  },
  {
    "id": 276,
    "chinese": "南方",
    "pinyin": "nánfāng",
    "english": "south; southern direction; (in China) southern regions, often referring to areas south of the Yangtze River",
    "pos": "n"
  },
  {
    "id": 277,
    "chinese": "难过",
    "pinyin": "nánguò",
    "english": "to feel sad; to feel unwell; (of life) to be difficult",
    "pos": "adj"
  },
  {
    "id": 278,
    "chinese": "难看",
    "pinyin": "nánkàn",
    "english": "ugly; unsightly",
    "pos": "adj"
  },
  {
    "id": 279,
    "chinese": "男人",
    "pinyin": "nánrén",
    "english": "a man; a male; men",
    "pos": "n"
  },
  {
    "id": 280,
    "chinese": "男生",
    "pinyin": "nánshēng",
    "english": "schoolboy; male student; boy",
    "pos": "n"
  },
  {
    "id": 281,
    "chinese": "难题",
    "pinyin": "nántí",
    "english": "difficult problem",
    "pos": "n"
  },
  {
    "id": 282,
    "chinese": "难听",
    "pinyin": "nántīng",
    "english": "unpleasant to hear; coarse; vulgar",
    "pos": "adj"
  },
  {
    "id": 283,
    "chinese": "年级",
    "pinyin": "niánjí",
    "english": "grade; year (in school, college etc)",
    "pos": "n"
  },
  {
    "id": 284,
    "chinese": "年轻",
    "pinyin": "niánqīng",
    "english": "young",
    "pos": "adj"
  },
  {
    "id": 285,
    "chinese": "牛",
    "pinyin": "niú",
    "english": "ox; cow; bull",
    "pos": "n"
  },
  {
    "id": 286,
    "chinese": "努力",
    "pinyin": "nǔlì",
    "english": "to make an effort; to try hard; to strive",
    "pos": "v"
  },
  {
    "id": 287,
    "chinese": "女人",
    "pinyin": "nǚrén",
    "english": "woman",
    "pos": "n"
  },
  {
    "id": 288,
    "chinese": "女生",
    "pinyin": "nǚshēng",
    "english": "schoolgirl; female student; girl",
    "pos": "n"
  },
  {
    "id": 289,
    "chinese": "爬",
    "pinyin": "pá",
    "english": "to crawl; to climb; to get up or sit up",
    "pos": "v"
  },
  {
    "id": 290,
    "chinese": "怕",
    "pinyin": "pà",
    "english": "to be afraid; to fear; to dread",
    "pos": "v"
  },
  {
    "id": 291,
    "chinese": "拍照",
    "pinyin": "pāizhào",
    "english": "to take a picture",
    "pos": "v"
  },
  {
    "id": 292,
    "chinese": "盘子",
    "pinyin": "pánzi",
    "english": "tray; plate; dish",
    "pos": "n"
  },
  {
    "id": 293,
    "chinese": "胖",
    "pinyin": "pàng",
    "english": "healthy; at ease",
    "pos": "adj"
  },
  {
    "id": 294,
    "chinese": "啤酒",
    "pinyin": "píjiǔ",
    "english": "beer (loanword)",
    "pos": "n"
  },
  {
    "id": 295,
    "chinese": "平时",
    "pinyin": "píngshí",
    "english": "ordinarily; in normal times; in peacetime",
    "pos": "n"
  },
  {
    "id": 296,
    "chinese": "瓶子",
    "pinyin": "píngzi",
    "english": "bottle",
    "pos": "n"
  },
  {
    "id": 297,
    "chinese": "骑",
    "pinyin": "qí",
    "english": "(Tw) saddle horse; mounted soldier",
    "pos": "v"
  },
  {
    "id": 298,
    "chinese": "奇怪",
    "pinyin": "qíguài",
    "english": "strange; odd; to marvel",
    "pos": "adj"
  },
  {
    "id": 299,
    "chinese": "其实",
    "pinyin": "qíshí",
    "english": "actually; in fact; really",
    "pos": "adv"
  },
  {
    "id": 300,
    "chinese": "其他",
    "pinyin": "qítā",
    "english": "other; (sth or sb) else; the rest",
    "pos": "pron"
  },
  {
    "id": 301,
    "chinese": "起",
    "pinyin": "qǐ",
    "english": "to rise; to raise; to get up",
    "pos": "v"
  },
  {
    "id": 302,
    "chinese": "起飞",
    "pinyin": "qǐfēi",
    "english": "(of an aircraft or rocket) to take off; to lift off; (fig.) (of an enterprise etc) to start to develop rapidly",
    "pos": "v"
  },
  {
    "id": 303,
    "chinese": "汽车",
    "pinyin": "qìchē",
    "english": "car; automobile; bus",
    "pos": "n"
  },
  {
    "id": 304,
    "chinese": "铅笔",
    "pinyin": "qiānbǐ",
    "english": "(lead) pencil",
    "pos": "n"
  },
  {
    "id": 305,
    "chinese": "前年",
    "pinyin": "qiánnián",
    "english": "the year before last",
    "pos": "n"
  },
  {
    "id": 306,
    "chinese": "前天",
    "pinyin": "qiántiān",
    "english": "the day before yesterday",
    "pos": "n"
  },
  {
    "id": 307,
    "chinese": "清楚",
    "pinyin": "qīngchu",
    "english": "clear; distinct; to understand thoroughly",
    "pos": "adj"
  },
  {
    "id": 308,
    "chinese": "请假",
    "pinyin": "qǐngjià",
    "english": "to request leave of absence",
    "pos": "v"
  },
  {
    "id": 309,
    "chinese": "请客",
    "pinyin": "qǐngkè",
    "english": "to give a dinner party; to entertain guests; to invite to dinner",
    "pos": "v"
  },
  {
    "id": 310,
    "chinese": "秋天",
    "pinyin": "qiūtiān",
    "english": "autumn",
    "pos": "n"
  },
  {
    "id": 311,
    "chinese": "球场",
    "pinyin": "qiúchǎng",
    "english": "stadium; sports ground; court",
    "pos": "n"
  },
  {
    "id": 312,
    "chinese": "裙子",
    "pinyin": "qúnzi",
    "english": "skirt",
    "pos": "n"
  },
  {
    "id": 313,
    "chinese": "然后",
    "pinyin": "ránhòu",
    "english": "then; after that; afterwards",
    "pos": "conj"
  },
  {
    "id": 314,
    "chinese": "热情",
    "pinyin": "rèqíng",
    "english": "cordial; enthusiastic; passion",
    "pos": "adj"
  },
  {
    "id": 315,
    "chinese": "认得",
    "pinyin": "rènde",
    "english": "to recognize; to remember sth (or sb) on seeing it; to know",
    "pos": "v"
  },
  {
    "id": 316,
    "chinese": "认为",
    "pinyin": "rènwéi",
    "english": "to believe; to think; to consider",
    "pos": "v"
  },
  {
    "id": 317,
    "chinese": "认真",
    "pinyin": "rènzhēn",
    "english": "conscientious; earnest; serious",
    "pos": "adj"
  },
  {
    "id": 318,
    "chinese": "容易",
    "pinyin": "róngyì",
    "english": "easy; straightforward; likely",
    "pos": "adj"
  },
  {
    "id": 319,
    "chinese": "如果",
    "pinyin": "rúguǒ",
    "english": "if; in case; in the event that",
    "pos": "conj"
  },
  {
    "id": 320,
    "chinese": "伞",
    "pinyin": "sǎn",
    "english": "umbrella; parasol",
    "pos": "n"
  },
  {
    "id": 321,
    "chinese": "扫",
    "pinyin": "sǎo",
    "english": "to sweep (with a brush or broom); to sweep away; to wipe out",
    "pos": "v"
  },
  {
    "id": 322,
    "chinese": "沙发",
    "pinyin": "shāfā",
    "english": "(loanword) sofa (CL:条,张); (Internet slang) first reply to a forum post",
    "pos": "n"
  },
  {
    "id": 323,
    "chinese": "山",
    "pinyin": "shān",
    "english": "mountain; hill (CL:座); (coll.) small bundle of straw for silkworms to spin cocoons on",
    "pos": "n"
  },
  {
    "id": 324,
    "chinese": "上衣",
    "pinyin": "shàngyī",
    "english": "jacket; upper outer garment",
    "pos": "n"
  },
  {
    "id": 325,
    "chinese": "勺子",
    "pinyin": "sháozi",
    "english": "spoon; ladle",
    "pos": "n"
  },
  {
    "id": 326,
    "chinese": "身边",
    "pinyin": "shēnbiān",
    "english": "at one's side; on hand",
    "pos": "n"
  },
  {
    "id": 327,
    "chinese": "身高",
    "pinyin": "shēngāo",
    "english": "(a person's) height",
    "pos": "n"
  },
  {
    "id": 328,
    "chinese": "声",
    "pinyin": "shēng",
    "english": "sound; voice; tone",
    "pos": "n"
  },
  {
    "id": 329,
    "chinese": "生活",
    "pinyin": "shēnghuó",
    "english": "to live; life; livelihood",
    "pos": "n"
  },
  {
    "id": 330,
    "chinese": "生气",
    "pinyin": "shēngqì",
    "english": "to get angry; to be furious; vitality",
    "pos": "v"
  },
  {
    "id": 331,
    "chinese": "声音",
    "pinyin": "shēngyīn",
    "english": "voice; sound",
    "pos": "n"
  },
  {
    "id": 332,
    "chinese": "市",
    "pinyin": "shì",
    "english": "market; city; municipality (administrative unit)",
    "pos": "n"
  },
  {
    "id": 333,
    "chinese": "试",
    "pinyin": "shì",
    "english": "to test; to try; experiment",
    "pos": "v"
  },
  {
    "id": 334,
    "chinese": "室",
    "pinyin": "shì",
    "english": "room; work unit; grave",
    "pos": "n"
  },
  {
    "id": 335,
    "chinese": "世界",
    "pinyin": "shìjiè",
    "english": "world",
    "pos": "n"
  },
  {
    "id": 336,
    "chinese": "收",
    "pinyin": "shōu",
    "english": "to receive; to accept; to collect",
    "pos": "v"
  },
  {
    "id": 337,
    "chinese": "收到",
    "pinyin": "shōudào",
    "english": "to receive",
    "pos": "v"
  },
  {
    "id": 338,
    "chinese": "受",
    "pinyin": "shòu",
    "english": "to receive; to accept; to suffer",
    "pos": "v"
  },
  {
    "id": 339,
    "chinese": "瘦",
    "pinyin": "shòu",
    "english": "thin; to lose weight; (of clothing) tight",
    "pos": "adj"
  },
  {
    "id": 340,
    "chinese": "受到",
    "pinyin": "shòudào",
    "english": "to receive (praise, an education, punishment etc); to be ...ed (praised, educated, punished etc)",
    "pos": "v"
  },
  {
    "id": 341,
    "chinese": "叔叔",
    "pinyin": "shūshu",
    "english": "father's younger brother; paternal uncle; form of address used by children for a male one generation older",
    "pos": "n"
  },
  {
    "id": 342,
    "chinese": "树",
    "pinyin": "shù",
    "english": "tree; to cultivate",
    "pos": "n"
  },
  {
    "id": 343,
    "chinese": "数学",
    "pinyin": "shùxué",
    "english": "mathematics",
    "pos": "n"
  },
  {
    "id": 344,
    "chinese": "刷",
    "pinyin": "shuā",
    "english": "a brush; to paint; to daub",
    "pos": "v"
  },
  {
    "id": 345,
    "chinese": "双",
    "pinyin": "shuāng",
    "english": "two; double; pair",
    "pos": "mw"
  },
  {
    "id": 346,
    "chinese": "水平",
    "pinyin": "shuǐpíng",
    "english": "horizontal; level; a standard",
    "pos": "n"
  },
  {
    "id": 347,
    "chinese": "司机",
    "pinyin": "sījī",
    "english": "chauffeur; driver",
    "pos": "n"
  },
  {
    "id": 348,
    "chinese": "四季",
    "pinyin": "sìjì",
    "english": "four seasons, namely: spring 春, summer 夏, autumn 秋 and winter 冬",
    "pos": "n"
  },
  {
    "id": 349,
    "chinese": "太阳",
    "pinyin": "tàiyáng",
    "english": "sun; sunlight; sunshine",
    "pos": "n"
  },
  {
    "id": 350,
    "chinese": "糖",
    "pinyin": "táng",
    "english": "sugar; sweets; candy",
    "pos": "n"
  },
  {
    "id": 351,
    "chinese": "特别",
    "pinyin": "tèbié",
    "english": "unusual; special; very",
    "pos": "adj"
  },
  {
    "id": 352,
    "chinese": "提高",
    "pinyin": "tígāo",
    "english": "to raise; to increase; to improve",
    "pos": "v"
  },
  {
    "id": 353,
    "chinese": "体育",
    "pinyin": "tǐyù",
    "english": "sports; physical education",
    "pos": "n"
  },
  {
    "id": 354,
    "chinese": "体育馆",
    "pinyin": "tǐyùguǎn",
    "english": "gym; gymnasium; stadium",
    "pos": "n"
  },
  {
    "id": 355,
    "chinese": "甜",
    "pinyin": "tián",
    "english": "sweet",
    "pos": "adj"
  },
  {
    "id": 356,
    "chinese": "跳",
    "pinyin": "tiào",
    "english": "to jump; to hop; to skip over",
    "pos": "v"
  },
  {
    "id": 357,
    "chinese": "听说",
    "pinyin": "tīngshuō",
    "english": "to hear (sth said); one hears (that); hearsay",
    "pos": "v"
  },
  {
    "id": 358,
    "chinese": "挺",
    "pinyin": "tǐng",
    "english": "straight; erect; to stick out (a part of the body)",
    "pos": "adv"
  },
  {
    "id": 359,
    "chinese": "同事",
    "pinyin": "tóngshì",
    "english": "colleague; co-worker",
    "pos": "n"
  },
  {
    "id": 360,
    "chinese": "同意",
    "pinyin": "tóngyì",
    "english": "to agree; to consent; to approve",
    "pos": "v"
  },
  {
    "id": 361,
    "chinese": "头发",
    "pinyin": "tóufa",
    "english": "hair (on the head)",
    "pos": "n"
  },
  {
    "id": 362,
    "chinese": "突然",
    "pinyin": "tūrán",
    "english": "sudden; abrupt; unexpected",
    "pos": "adj"
  },
  {
    "id": 363,
    "chinese": "图书馆",
    "pinyin": "túshūguǎn",
    "english": "library",
    "pos": "n"
  },
  {
    "id": 364,
    "chinese": "腿",
    "pinyin": "tuǐ",
    "english": "leg",
    "pos": "n"
  },
  {
    "id": 365,
    "chinese": "外地",
    "pinyin": "wàidì",
    "english": "parts of the country other than where one is",
    "pos": "n"
  },
  {
    "id": 366,
    "chinese": "外卖",
    "pinyin": "wàimài",
    "english": "(of a restaurant) to provide a takeout or home delivery meal; takeout (business); takeout (meal)",
    "pos": "v"
  },
  {
    "id": 367,
    "chinese": "外语",
    "pinyin": "wàiyǔ",
    "english": "foreign language",
    "pos": "n"
  },
  {
    "id": 368,
    "chinese": "完成",
    "pinyin": "wánchéng",
    "english": "to complete; to accomplish",
    "pos": "v"
  },
  {
    "id": 369,
    "chinese": "碗",
    "pinyin": "wǎn",
    "english": "bowl; cup",
    "pos": "n"
  },
  {
    "id": 370,
    "chinese": "晚点",
    "pinyin": "wǎndiǎn",
    "english": "(of trains etc) late; delayed; behind schedule",
    "pos": "v"
  },
  {
    "id": 371,
    "chinese": "晚会",
    "pinyin": "wǎnhuì",
    "english": "evening party",
    "pos": "n"
  },
  {
    "id": 372,
    "chinese": "网球",
    "pinyin": "wǎngqiú",
    "english": "tennis; tennis ball",
    "pos": "n"
  },
  {
    "id": 373,
    "chinese": "网站",
    "pinyin": "wǎngzhàn",
    "english": "website",
    "pos": "n"
  },
  {
    "id": 374,
    "chinese": "忘记",
    "pinyin": "wàngjì",
    "english": "to forget",
    "pos": "v"
  },
  {
    "id": 375,
    "chinese": "为",
    "pinyin": "wèi",
    "english": "as (in the capacity of); to take sth as; to act as",
    "pos": "prep"
  },
  {
    "id": 376,
    "chinese": "为了",
    "pinyin": "wèile",
    "english": "for; for the purpose of; in order to",
    "pos": "prep"
  },
  {
    "id": 377,
    "chinese": "卫生间",
    "pinyin": "wèishēngjiān",
    "english": "bathroom; toilet; WC",
    "pos": "n"
  },
  {
    "id": 378,
    "chinese": "文化",
    "pinyin": "wénhuà",
    "english": "culture; civilization; cultural",
    "pos": "n"
  },
  {
    "id": 379,
    "chinese": "屋子",
    "pinyin": "wūzi",
    "english": "house; room",
    "pos": "n"
  },
  {
    "id": 380,
    "chinese": "西",
    "pinyin": "xī",
    "english": "west",
    "pos": "n"
  },
  {
    "id": 381,
    "chinese": "西北",
    "pinyin": "xīběi",
    "english": "northwest",
    "pos": "n"
  },
  {
    "id": 382,
    "chinese": "西方",
    "pinyin": "xīfāng",
    "english": "the West; Western countries",
    "pos": "n"
  },
  {
    "id": 383,
    "chinese": "西瓜",
    "pinyin": "xīguā",
    "english": "watermelon",
    "pos": "n"
  },
  {
    "id": 384,
    "chinese": "西南",
    "pinyin": "xīnán",
    "english": "southwest",
    "pos": "n"
  },
  {
    "id": 385,
    "chinese": "习惯",
    "pinyin": "xíguàn",
    "english": "habit; custom; usual practice",
    "pos": "v"
  },
  {
    "id": 386,
    "chinese": "喜爱",
    "pinyin": "xǐ’ài",
    "english": "to like; to love; to be fond of",
    "pos": "v"
  },
  {
    "id": 387,
    "chinese": "洗衣机",
    "pinyin": "xǐyījī",
    "english": "washing machine; washer",
    "pos": "n"
  },
  {
    "id": 388,
    "chinese": "洗澡",
    "pinyin": "xǐzǎo",
    "english": "to bathe; to take a shower",
    "pos": "v"
  },
  {
    "id": 389,
    "chinese": "夏天",
    "pinyin": "xiàtiān",
    "english": "summer",
    "pos": "n"
  },
  {
    "id": 390,
    "chinese": "先",
    "pinyin": "xiān",
    "english": "beforehand; first; earlier",
    "pos": "adv"
  },
  {
    "id": 391,
    "chinese": "香蕉",
    "pinyin": "xiāngjiāo",
    "english": "banana",
    "pos": "n"
  },
  {
    "id": 392,
    "chinese": "相信",
    "pinyin": "xiāngxìn",
    "english": "to believe; to be convinced; to accept as true",
    "pos": "v"
  },
  {
    "id": 393,
    "chinese": "箱子",
    "pinyin": "xiāngzi",
    "english": "suitcase; chest; box",
    "pos": "n"
  },
  {
    "id": 394,
    "chinese": "向",
    "pinyin": "xiàng",
    "english": "towards; to face; to turn towards",
    "pos": "v"
  },
  {
    "id": 395,
    "chinese": "像",
    "pinyin": "xiàng",
    "english": "to resemble; to be like; to look as if",
    "pos": "v"
  },
  {
    "id": 396,
    "chinese": "相机",
    "pinyin": "xiàngjī",
    "english": "camera (abbr. for 照相机[zhao4 xiang4 ji1]); at the opportune moment; as the circumstances allow",
    "pos": "n"
  },
  {
    "id": 397,
    "chinese": "小区",
    "pinyin": "xiǎoqū",
    "english": "housing estate; community; neighborhood",
    "pos": "n"
  },
  {
    "id": 398,
    "chinese": "小心",
    "pinyin": "xiǎoxīn",
    "english": "to be careful; to take care",
    "pos": "v"
  },
  {
    "id": 399,
    "chinese": "校园",
    "pinyin": "xiàoyuán",
    "english": "campus",
    "pos": "n"
  },
  {
    "id": 400,
    "chinese": "校长",
    "pinyin": "xiàozhǎng",
    "english": "(college, university) president; headmaster",
    "pos": "n"
  },
  {
    "id": 401,
    "chinese": "鞋",
    "pinyin": "xié",
    "english": "shoe",
    "pos": "n"
  },
  {
    "id": 402,
    "chinese": "心里",
    "pinyin": "xīnlǐ",
    "english": "chest; heart; mind",
    "pos": "n"
  },
  {
    "id": 403,
    "chinese": "新年",
    "pinyin": "xīnnián",
    "english": "New Year",
    "pos": "n"
  },
  {
    "id": 404,
    "chinese": "新闻",
    "pinyin": "xīnwén",
    "english": "news",
    "pos": "n"
  },
  {
    "id": 405,
    "chinese": "新鲜",
    "pinyin": "xīnxiān",
    "english": "fresh (experience, food etc); freshness; novel",
    "pos": "adj"
  },
  {
    "id": 406,
    "chinese": "信",
    "pinyin": "xìn",
    "english": "letter; mail",
    "pos": "v"
  },
  {
    "id": 407,
    "chinese": "信用卡",
    "pinyin": "xìnyòngkǎ",
    "english": "credit card",
    "pos": "n"
  },
  {
    "id": 408,
    "chinese": "行",
    "pinyin": "xíng",
    "english": "(bound form) row; line; (bound form) line of business",
    "pos": "v"
  },
  {
    "id": 409,
    "chinese": "行李",
    "pinyin": "xíngli",
    "english": "luggage",
    "pos": "n"
  },
  {
    "id": 410,
    "chinese": "兴趣",
    "pinyin": "xìngqù",
    "english": "interest (desire to know about sth); interest (thing in which one is interested); hobby",
    "pos": "n"
  },
  {
    "id": 411,
    "chinese": "休假",
    "pinyin": "xiūjià",
    "english": "to go on vacation; to have a holiday; to take leave",
    "pos": "v"
  },
  {
    "id": 412,
    "chinese": "需要",
    "pinyin": "xūyào",
    "english": "to need; to want; to demand",
    "pos": "v"
  },
  {
    "id": 413,
    "chinese": "选",
    "pinyin": "xuǎn",
    "english": "to choose; to pick; to select",
    "pos": "v"
  },
  {
    "id": 414,
    "chinese": "选择",
    "pinyin": "xuǎnzé",
    "english": "to select; to pick; choice",
    "pos": "v"
  },
  {
    "id": 415,
    "chinese": "学期",
    "pinyin": "xuéqī",
    "english": "term; semester",
    "pos": "n"
  },
  {
    "id": 416,
    "chinese": "牙",
    "pinyin": "yá",
    "english": "tooth; ivory",
    "pos": "n"
  },
  {
    "id": 417,
    "chinese": "牙刷",
    "pinyin": "yáshuā",
    "english": "toothbrush",
    "pos": "n"
  },
  {
    "id": 418,
    "chinese": "羊",
    "pinyin": "yáng",
    "english": "sheep; goat",
    "pos": "n"
  },
  {
    "id": 419,
    "chinese": "养",
    "pinyin": "yǎng",
    "english": "to raise (animals); to bring up (children); to keep (pets)",
    "pos": "v"
  },
  {
    "id": 420,
    "chinese": "要求",
    "pinyin": "yāoqiú",
    "english": "to request; to require; requirement",
    "pos": "v"
  },
  {
    "id": 421,
    "chinese": "页",
    "pinyin": "yè",
    "english": "head",
    "pos": "mw"
  },
  {
    "id": 422,
    "chinese": "一定",
    "pinyin": "yídìng",
    "english": "surely; certainly; definitely",
    "pos": "adj"
  },
  {
    "id": 423,
    "chinese": "一共",
    "pinyin": "yígòng",
    "english": "in total; altogether",
    "pos": "adv"
  },
  {
    "id": 424,
    "chinese": "一块儿",
    "pinyin": "yíkuàir",
    "english": "together; in the same place",
    "pos": "adv"
  },
  {
    "id": 425,
    "chinese": "一样",
    "pinyin": "yíyàng",
    "english": "same; like; equal to",
    "pos": "adj"
  },
  {
    "id": 426,
    "chinese": "以后",
    "pinyin": "yǐhòu",
    "english": "after; later; afterwards",
    "pos": "n"
  },
  {
    "id": 427,
    "chinese": "以前",
    "pinyin": "yǐqián",
    "english": "before; formerly; previous",
    "pos": "n"
  },
  {
    "id": 428,
    "chinese": "以上",
    "pinyin": "yǐshàng",
    "english": "that level or higher; that amount or more; the above-mentioned",
    "pos": "n"
  },
  {
    "id": 429,
    "chinese": "以外",
    "pinyin": "yǐwài",
    "english": "apart from; other than; except for",
    "pos": "n"
  },
  {
    "id": 430,
    "chinese": "以为",
    "pinyin": "yǐwéi",
    "english": "to think; to believe (often with the implication that the belief is mistaken – unless referring to one's own current belief)",
    "pos": "v"
  },
  {
    "id": 431,
    "chinese": "以下",
    "pinyin": "yǐxià",
    "english": "that level or lower; that amount or less; the following",
    "pos": "n"
  },
  {
    "id": 432,
    "chinese": "一般",
    "pinyin": "yìbān",
    "english": "same; ordinary; so-so",
    "pos": "adj"
  },
  {
    "id": 433,
    "chinese": "一边",
    "pinyin": "yìbiān",
    "english": "one side; either side; on the one hand",
    "pos": "adv"
  },
  {
    "id": 434,
    "chinese": "一直",
    "pinyin": "yìzhí",
    "english": "straight (in a straight line); continuously; always",
    "pos": "adv"
  },
  {
    "id": 435,
    "chinese": "音乐",
    "pinyin": "yīnyuè",
    "english": "music",
    "pos": "n"
  },
  {
    "id": 436,
    "chinese": "银行",
    "pinyin": "yínháng",
    "english": "bank",
    "pos": "n"
  },
  {
    "id": 437,
    "chinese": "银行卡",
    "pinyin": "yínhángkǎ",
    "english": "bank card",
    "pos": "n"
  },
  {
    "id": 438,
    "chinese": "饮料",
    "pinyin": "yǐnliào",
    "english": "drink; beverage",
    "pos": "n"
  },
  {
    "id": 439,
    "chinese": "应该",
    "pinyin": "yīnggāi",
    "english": "ought to; should; must",
    "pos": "v"
  },
  {
    "id": 440,
    "chinese": "影响",
    "pinyin": "yǐngxiǎng",
    "english": "influence; effect; to influence",
    "pos": "v"
  },
  {
    "id": 441,
    "chinese": "用",
    "pinyin": "yòng",
    "english": "to use; to make use of; to employ",
    "pos": "v"
  },
  {
    "id": 442,
    "chinese": "邮件",
    "pinyin": "yóujiàn",
    "english": "mail; post; email",
    "pos": "n"
  },
  {
    "id": 443,
    "chinese": "游客",
    "pinyin": "yóukè",
    "english": "traveler; tourist; (online gaming) guest player",
    "pos": "n"
  },
  {
    "id": 444,
    "chinese": "游戏",
    "pinyin": "yóuxì",
    "english": "game (CL:场); to play",
    "pos": "n"
  },
  {
    "id": 445,
    "chinese": "邮箱",
    "pinyin": "yóuxiāng",
    "english": "mailbox; post office box; email",
    "pos": "n"
  },
  {
    "id": 446,
    "chinese": "有关",
    "pinyin": "yǒuguān",
    "english": "to have sth to do with; to relate to; related to",
    "pos": "v"
  },
  {
    "id": 447,
    "chinese": "有名",
    "pinyin": "yǒumíng",
    "english": "famous; well-known",
    "pos": "adj"
  },
  {
    "id": 448,
    "chinese": "有用",
    "pinyin": "yǒuyòng",
    "english": "useful",
    "pos": "adj"
  },
  {
    "id": 449,
    "chinese": "又",
    "pinyin": "yòu",
    "english": "(once) again; also; both... and...",
    "pos": "adv"
  },
  {
    "id": 450,
    "chinese": "羽毛球",
    "pinyin": "yǔmáoqiú",
    "english": "badminton; shuttlecock",
    "pos": "n"
  },
  {
    "id": 451,
    "chinese": "语言",
    "pinyin": "yǔyán",
    "english": "language",
    "pos": "n"
  },
  {
    "id": 452,
    "chinese": "雨衣",
    "pinyin": "yǔyī",
    "english": "raincoat",
    "pos": "n"
  },
  {
    "id": 453,
    "chinese": "遇到",
    "pinyin": "yùdào",
    "english": "to meet; to run into; to come across",
    "pos": "v"
  },
  {
    "id": 454,
    "chinese": "遇见",
    "pinyin": "yùjiàn",
    "english": "to meet",
    "pos": "v"
  },
  {
    "id": 455,
    "chinese": "园",
    "pinyin": "yuán",
    "english": "land used for growing plants; site used for public recreation; abbr. for a place ending in 园, such as a botanical garden 植物园, kindergarten 幼儿园 etc",
    "pos": "n"
  },
  {
    "id": 456,
    "chinese": "员",
    "pinyin": "yuán",
    "english": "(bound form) person engaged in a certain field of activity; (bound form) member; classifier for military generals",
    "pos": "suffix"
  },
  {
    "id": 457,
    "chinese": "愿意",
    "pinyin": "yuànyì",
    "english": "to wish; to want; ready",
    "pos": "v"
  },
  {
    "id": 458,
    "chinese": "越",
    "pinyin": "yuè",
    "english": "to exceed; to climb over; to surpass",
    "pos": "adv"
  },
  {
    "id": 459,
    "chinese": "月亮",
    "pinyin": "yuèliang",
    "english": "the moon",
    "pos": "n"
  },
  {
    "id": 460,
    "chinese": "运动会",
    "pinyin": "yùndònghuì",
    "english": "sports competition",
    "pos": "n"
  },
  {
    "id": 461,
    "chinese": "运动员",
    "pinyin": "yùndòngyuán",
    "english": "athlete",
    "pos": "n"
  },
  {
    "id": 462,
    "chinese": "咱们",
    "pinyin": "zánmen",
    "english": "we or us (including both the speaker and the person(s) spoken to); (dialect) I or me; (dialect) (in a coaxing or familiar way) you",
    "pos": "pron"
  },
  {
    "id": 463,
    "chinese": "脏",
    "pinyin": "zāng",
    "english": "viscera; (anatomy) organ",
    "pos": "adj"
  },
  {
    "id": 464,
    "chinese": "怎么办",
    "pinyin": "zěnme bàn",
    "english": "what's to be done",
    "pos": "n"
  },
  {
    "id": 465,
    "chinese": "怎样",
    "pinyin": "zěnyàng",
    "english": "how; what kind",
    "pos": "pron"
  },
  {
    "id": 466,
    "chinese": "站",
    "pinyin": "zhàn",
    "english": "station; to stand; to halt",
    "pos": "v"
  },
  {
    "id": 467,
    "chinese": "张",
    "pinyin": "zhāng",
    "english": "to open up; to spread; sheet of paper",
    "pos": "v"
  },
  {
    "id": 468,
    "chinese": "长",
    "pinyin": "zhǎng",
    "english": "long; (bound form) length; (bound form) strong point",
    "pos": "v"
  },
  {
    "id": 469,
    "chinese": "着急",
    "pinyin": "zháojí",
    "english": "to worry; to feel anxious; to feel a sense of urgency",
    "pos": "adj"
  },
  {
    "id": 470,
    "chinese": "照",
    "pinyin": "zhào",
    "english": "according to; to shine; to take photo; photograph",
    "pos": "v"
  },
  {
    "id": 471,
    "chinese": "照顾",
    "pinyin": "zhàogù",
    "english": "to take care of; to show consideration; to attend to",
    "pos": "v"
  },
  {
    "id": 472,
    "chinese": "照片",
    "pinyin": "zhàopiàn",
    "english": "photograph; picture",
    "pos": "n"
  },
  {
    "id": 473,
    "chinese": "照相",
    "pinyin": "zhàoxiàng",
    "english": "to take a photograph",
    "pos": "v"
  },
  {
    "id": 474,
    "chinese": "直到",
    "pinyin": "zhídào",
    "english": "until",
    "pos": "v"
  },
  {
    "id": 475,
    "chinese": "只",
    "pinyin": "zhǐ",
    "english": "only; merely; just",
    "pos": "adv"
  },
  {
    "id": 476,
    "chinese": "纸",
    "pinyin": "zhǐ",
    "english": "paper",
    "pos": "n"
  },
  {
    "id": 477,
    "chinese": "只能",
    "pinyin": "zhǐ néng",
    "english": "can only; obliged to do sth; to have no other choice",
    "pos": "n"
  },
  {
    "id": 478,
    "chinese": "只是",
    "pinyin": "zhǐshì",
    "english": "merely; only; just",
    "pos": "adv"
  },
  {
    "id": 479,
    "chinese": "只要",
    "pinyin": "zhǐyào",
    "english": "so long as; provided; if",
    "pos": "conj"
  },
  {
    "id": 480,
    "chinese": "只有",
    "pinyin": "zhǐyǒu",
    "english": "only have ...; there is only ...; (used in combination with 才) it is only if ... (that one can ...) (as in 只有通过治疗才能痊愈[zhi3 you3 tong1 guo4 zhi4 liao2 cai2 neng2 quan2 yu4] \"the only way to cure it is with therapy\")",
    "pos": "conj"
  },
  {
    "id": 481,
    "chinese": "中",
    "pinyin": "zhōng",
    "english": "within; among; in",
    "pos": "n"
  },
  {
    "id": 482,
    "chinese": "中间",
    "pinyin": "zhōngjiān",
    "english": "the middle; the inside; in the middle",
    "pos": "n"
  },
  {
    "id": 483,
    "chinese": "终于",
    "pinyin": "zhōngyú",
    "english": "at last; in the end; finally",
    "pos": "adv"
  },
  {
    "id": 484,
    "chinese": "种",
    "pinyin": "zhǒng",
    "english": "seed; species; kind",
    "pos": "mw"
  },
  {
    "id": 485,
    "chinese": "重要",
    "pinyin": "zhòngyào",
    "english": "important; significant; major",
    "pos": "adj"
  },
  {
    "id": 486,
    "chinese": "周末",
    "pinyin": "zhōumò",
    "english": "weekend",
    "pos": "n"
  },
  {
    "id": 487,
    "chinese": "主要",
    "pinyin": "zhǔyào",
    "english": "main; principal; major",
    "pos": "adj"
  },
  {
    "id": 488,
    "chinese": "注意",
    "pinyin": "zhùyì",
    "english": "to take note of; to pay attention to",
    "pos": "v"
  },
  {
    "id": 489,
    "chinese": "住院",
    "pinyin": "zhùyuàn",
    "english": "to stay in hospital; to be hospitalized",
    "pos": "v"
  },
  {
    "id": 490,
    "chinese": "字典",
    "pinyin": "zìdiǎn",
    "english": "Chinese character dictionary (containing entries for single characters, contrasted with a 词典[ci2 dian3], which has entries for words of one or more characters); (coll.) dictionary",
    "pos": "n"
  },
  {
    "id": 491,
    "chinese": "自行车",
    "pinyin": "zìxíngchē",
    "english": "bicycle; bike",
    "pos": "n"
  },
  {
    "id": 492,
    "chinese": "子",
    "pinyin": "zi",
    "english": "son; child; seed",
    "pos": "suffix"
  },
  {
    "id": 493,
    "chinese": "总",
    "pinyin": "zǒng",
    "english": "(bound form) general; overall; to sum up",
    "pos": "adv"
  },
  {
    "id": 494,
    "chinese": "总是",
    "pinyin": "zǒngshì",
    "english": "always",
    "pos": "adv"
  },
  {
    "id": 495,
    "chinese": "嘴",
    "pinyin": "zuǐ",
    "english": "mouth; beak; nozzle",
    "pos": "n"
  },
  {
    "id": 496,
    "chinese": "最好",
    "pinyin": "zuìhǎo",
    "english": "best; had better ...; it would be best to ...",
    "pos": "adv"
  },
  {
    "id": 497,
    "chinese": "最后",
    "pinyin": "zuìhòu",
    "english": "final; last; ultimate",
    "pos": "n"
  },
  {
    "id": 498,
    "chinese": "最近",
    "pinyin": "zuìjìn",
    "english": "recently; soon; nearest",
    "pos": "n"
  },
  {
    "id": 499,
    "chinese": "做客",
    "pinyin": "zuòkè",
    "english": "to be a guest or visitor",
    "pos": "v"
  },
  {
    "id": 500,
    "chinese": "作业",
    "pinyin": "zuòyè",
    "english": "school assignment; homework; work",
    "pos": "n"
  }
];
