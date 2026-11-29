const HSK4_WORDS = [
  {
    "id": 1,
    "chinese": "啊",
    "pinyin": "ā",
    "english": "interjection of surprise; Ah!; Oh!",
    "pos": "interj"
  },
  {
    "id": 2,
    "chinese": "爱情",
    "pinyin": "àiqíng",
    "english": "romance; love (romantic)",
    "pos": "n"
  },
  {
    "id": 3,
    "chinese": "爱心",
    "pinyin": "àixīn",
    "english": "compassion; kindness; care for others",
    "pos": "n"
  },
  {
    "id": 4,
    "chinese": "安检",
    "pinyin": "ānjiǎn",
    "english": "security check (abbr. for 安全检查[an1 quan2 jian3 cha2]); to do a security check",
    "pos": "v"
  },
  {
    "id": 5,
    "chinese": "安排",
    "pinyin": "ānpái",
    "english": "to arrange; to plan; to set up",
    "pos": "v"
  },
  {
    "id": 6,
    "chinese": "按",
    "pinyin": "àn",
    "english": "to press; to push; to leave aside or shelve",
    "pos": "v"
  },
  {
    "id": 7,
    "chinese": "按时",
    "pinyin": "ànshí",
    "english": "on time; before deadline; on schedule",
    "pos": "adv"
  },
  {
    "id": 8,
    "chinese": "按照",
    "pinyin": "ànzhào",
    "english": "according to; in accordance with; on the basis of",
    "pos": "prep"
  },
  {
    "id": 9,
    "chinese": "白酒",
    "pinyin": "báijiǔ",
    "english": "baijiu, a spirit usually distilled from sorghum; (Tw) white wine (abbr. for 白葡萄酒[bai2 pu2 tao5 jiu3])",
    "pos": "n"
  },
  {
    "id": 10,
    "chinese": "办公",
    "pinyin": "bàngōng",
    "english": "to handle official business (usu. in an office); to do (office) work",
    "pos": "v"
  },
  {
    "id": 11,
    "chinese": "办理",
    "pinyin": "bànlǐ",
    "english": "to handle; to transact; to conduct",
    "pos": "v"
  },
  {
    "id": 12,
    "chinese": "办事",
    "pinyin": "bànshì",
    "english": "to handle (affairs); to work",
    "pos": "v"
  },
  {
    "id": 13,
    "chinese": "棒",
    "pinyin": "bàng",
    "english": "stick; club; cudgel",
    "pos": "adj"
  },
  {
    "id": 14,
    "chinese": "保护",
    "pinyin": "bǎohù",
    "english": "to protect; to defend; to safeguard",
    "pos": "v"
  },
  {
    "id": 15,
    "chinese": "保证",
    "pinyin": "bǎozhèng",
    "english": "guarantee; to guarantee; to ensure",
    "pos": "v"
  },
  {
    "id": 16,
    "chinese": "抱",
    "pinyin": "bào",
    "english": "to hold; to carry (in one's arms); to hug",
    "pos": "v"
  },
  {
    "id": 17,
    "chinese": "报考",
    "pinyin": "bàokǎo",
    "english": "to enter oneself for an examination",
    "pos": "v"
  },
  {
    "id": 18,
    "chinese": "报名",
    "pinyin": "bàomíng",
    "english": "to sign up; to enter one's name; to apply",
    "pos": "v"
  },
  {
    "id": 19,
    "chinese": "抱歉",
    "pinyin": "bàoqiàn",
    "english": "to be sorry; to feel apologetic; sorry!",
    "pos": "adj"
  },
  {
    "id": 20,
    "chinese": "背",
    "pinyin": "bēi",
    "english": "to carry on one's back; (fig.) to bear; to shoulder (a burden, blame etc)",
    "pos": "v"
  },
  {
    "id": 21,
    "chinese": "背包",
    "pinyin": "bēibāo",
    "english": "knapsack; rucksack; infantry pack",
    "pos": "n"
  },
  {
    "id": 22,
    "chinese": "北部",
    "pinyin": "běibù",
    "english": "northern part",
    "pos": "n"
  },
  {
    "id": 23,
    "chinese": "倍",
    "pinyin": "bèi",
    "english": "(two, three etc) -fold; times (multiplier); double",
    "pos": "mw"
  },
  {
    "id": 24,
    "chinese": "本科",
    "pinyin": "běnkē",
    "english": "undergraduate course; undergraduate (attributive)",
    "pos": "n"
  },
  {
    "id": 25,
    "chinese": "本来",
    "pinyin": "běnlái",
    "english": "original; originally; at first",
    "pos": "adj"
  },
  {
    "id": 26,
    "chinese": "笨",
    "pinyin": "bèn",
    "english": "stupid; foolish; silly",
    "pos": "adj"
  },
  {
    "id": 27,
    "chinese": "鼻子",
    "pinyin": "bízi",
    "english": "nose",
    "pos": "n"
  },
  {
    "id": 28,
    "chinese": "笔试",
    "pinyin": "bǐshì",
    "english": "written examination; paper test (for an applicant)",
    "pos": "v"
  },
  {
    "id": 29,
    "chinese": "毕业",
    "pinyin": "bìyè",
    "english": "graduation; to graduate; to finish school",
    "pos": "v"
  },
  {
    "id": 30,
    "chinese": "毕业生",
    "pinyin": "bìyèshēng",
    "english": "graduate",
    "pos": "n"
  },
  {
    "id": 31,
    "chinese": "便于",
    "pinyin": "biànyú",
    "english": "easy to; convenient for",
    "pos": "v"
  },
  {
    "id": 32,
    "chinese": "标准",
    "pinyin": "biāozhǔn",
    "english": "standard; norm; criterion",
    "pos": "n"
  },
  {
    "id": 33,
    "chinese": "表",
    "pinyin": "biǎo",
    "english": "exterior surface; family relationship via females; to show (one's opinion)",
    "pos": "n"
  },
  {
    "id": 34,
    "chinese": "表格",
    "pinyin": "biǎogé",
    "english": "form; table",
    "pos": "n"
  },
  {
    "id": 35,
    "chinese": "表示",
    "pinyin": "biǎoshì",
    "english": "(of sb) to express; to state; to show",
    "pos": "v"
  },
  {
    "id": 36,
    "chinese": "表现",
    "pinyin": "biǎoxiàn",
    "english": "to show; to show off; to display",
    "pos": "v"
  },
  {
    "id": 37,
    "chinese": "表扬",
    "pinyin": "biǎoyáng",
    "english": "to praise; to commend",
    "pos": "v"
  },
  {
    "id": 38,
    "chinese": "饼干",
    "pinyin": "bǐnggān",
    "english": "biscuit; cracker; cookie",
    "pos": "n"
  },
  {
    "id": 39,
    "chinese": "并",
    "pinyin": "bìng",
    "english": "and; furthermore; also",
    "pos": "v"
  },
  {
    "id": 40,
    "chinese": "并且",
    "pinyin": "bìngqiě",
    "english": "and; besides; moreover",
    "pos": "conj"
  },
  {
    "id": 41,
    "chinese": "播放",
    "pinyin": "bōfàng",
    "english": "to broadcast; to transmit (by radio or TV)",
    "pos": "v"
  },
  {
    "id": 42,
    "chinese": "博士",
    "pinyin": "bóshì",
    "english": "doctor (as an academic degree); (old) person specialized in a skill or trade; (old) court academician",
    "pos": "n"
  },
  {
    "id": 43,
    "chinese": "不必",
    "pinyin": "búbì",
    "english": "need not; does not have to; not necessarily",
    "pos": "adv"
  },
  {
    "id": 44,
    "chinese": "不便",
    "pinyin": "búbiàn",
    "english": "inconvenient; inappropriate; unsuitable",
    "pos": "adj"
  },
  {
    "id": 45,
    "chinese": "不断",
    "pinyin": "búduàn",
    "english": "unceasing; uninterrupted; continuous",
    "pos": "v"
  },
  {
    "id": 46,
    "chinese": "不够",
    "pinyin": "búgòu",
    "english": "not enough; insufficient; inadequate",
    "pos": "v"
  },
  {
    "id": 47,
    "chinese": "不过",
    "pinyin": "búguò",
    "english": "only; merely; no more than",
    "pos": "conj"
  },
  {
    "id": 48,
    "chinese": "不论",
    "pinyin": "búlùn",
    "english": "whatever; no matter what (who, how etc); regardless of",
    "pos": "conj"
  },
  {
    "id": 49,
    "chinese": "步",
    "pinyin": "bù",
    "english": "a step; a pace; walk",
    "pos": "n"
  },
  {
    "id": 50,
    "chinese": "部",
    "pinyin": "bù",
    "english": "ministry; department; section",
    "pos": "n"
  },
  {
    "id": 51,
    "chinese": "不得不",
    "pinyin": "bùdébù",
    "english": "have no choice or option but to; cannot but; have to",
    "pos": "adv"
  },
  {
    "id": 52,
    "chinese": "部分",
    "pinyin": "bùfen",
    "english": "part; portion; piece",
    "pos": "n"
  },
  {
    "id": 53,
    "chinese": "不管",
    "pinyin": "bùguǎn",
    "english": "not to be concerned; regardless of; no matter",
    "pos": "conj"
  },
  {
    "id": 54,
    "chinese": "不光",
    "pinyin": "bùguāng",
    "english": "not the only one; not only",
    "pos": "adv"
  },
  {
    "id": 55,
    "chinese": "不仅",
    "pinyin": "bùjǐn",
    "english": "not just; not limited to; (as a correlative conjunction) not only (..., but also ...)",
    "pos": "conj"
  },
  {
    "id": 56,
    "chinese": "不满",
    "pinyin": "bùmǎn",
    "english": "dissatisfied; discontented; resentful",
    "pos": "adj"
  },
  {
    "id": 57,
    "chinese": "部门",
    "pinyin": "bùmén",
    "english": "department; branch; section",
    "pos": "n"
  },
  {
    "id": 58,
    "chinese": "不如",
    "pinyin": "bùrú",
    "english": "not equal to; not as good as; inferior to",
    "pos": "v"
  },
  {
    "id": 59,
    "chinese": "擦",
    "pinyin": "cā",
    "english": "to rub; to scratch; to wipe",
    "pos": "v"
  },
  {
    "id": 60,
    "chinese": "猜",
    "pinyin": "cāi",
    "english": "to guess",
    "pos": "v"
  },
  {
    "id": 61,
    "chinese": "材料",
    "pinyin": "cáiliào",
    "english": "(raw) material; data; (fig.) person who has the potential to do the job",
    "pos": "n"
  },
  {
    "id": 62,
    "chinese": "参观",
    "pinyin": "cānguān",
    "english": "to visit (a place, e.g. museum or factory); to tour; to look around",
    "pos": "v"
  },
  {
    "id": 63,
    "chinese": "参赛",
    "pinyin": "cānsài",
    "english": "to compete; to take part in a competition",
    "pos": "v"
  },
  {
    "id": 64,
    "chinese": "餐厅",
    "pinyin": "cāntīng",
    "english": "dining hall; dining room; restaurant",
    "pos": "n"
  },
  {
    "id": 65,
    "chinese": "操场",
    "pinyin": "cāochǎng",
    "english": "playground; sports field; drill ground",
    "pos": "n"
  },
  {
    "id": 66,
    "chinese": "厕所",
    "pinyin": "cèsuǒ",
    "english": "toilet; lavatory",
    "pos": "n"
  },
  {
    "id": 67,
    "chinese": "查看",
    "pinyin": "chákàn",
    "english": "to look over; to examine; to check up",
    "pos": "v"
  },
  {
    "id": 68,
    "chinese": "茶叶",
    "pinyin": "cháyè",
    "english": "tea; tea leaves",
    "pos": "n"
  },
  {
    "id": 69,
    "chinese": "查找",
    "pinyin": "cházhǎo",
    "english": "to search for; to look up",
    "pos": "v"
  },
  {
    "id": 70,
    "chinese": "差点儿",
    "pinyin": "chàdiǎnr",
    "english": "almost; nearly",
    "pos": "adv"
  },
  {
    "id": 71,
    "chinese": "产生",
    "pinyin": "chǎnshēng",
    "english": "to arise; to come into being; to come about",
    "pos": "v"
  },
  {
    "id": 72,
    "chinese": "厂",
    "pinyin": "chǎng",
    "english": "\"cliff\" radical in Chinese characters (Kangxi radical 27), occurring in 原, 历, 压 etc",
    "pos": "n"
  },
  {
    "id": 73,
    "chinese": "场",
    "pinyin": "chǎng",
    "english": "threshing floor; classifier for events and happenings: spell, episode, bout",
    "pos": "mw"
  },
  {
    "id": 74,
    "chinese": "超过",
    "pinyin": "chāoguò",
    "english": "to surpass; to exceed; to outstrip",
    "pos": "v"
  },
  {
    "id": 75,
    "chinese": "车速",
    "pinyin": "chēsù",
    "english": "vehicle speed",
    "pos": "n"
  },
  {
    "id": 76,
    "chinese": "车位",
    "pinyin": "chēwèi",
    "english": "parking spot; unloading point; garage place",
    "pos": "n"
  },
  {
    "id": 77,
    "chinese": "城",
    "pinyin": "chéng",
    "english": "city walls; city; town",
    "pos": "n"
  },
  {
    "id": 78,
    "chinese": "乘",
    "pinyin": "chéng",
    "english": "to ride; to mount; to make use of",
    "pos": "v"
  },
  {
    "id": 79,
    "chinese": "成功",
    "pinyin": "chénggōng",
    "english": "to succeed; success; successful",
    "pos": "v"
  },
  {
    "id": 80,
    "chinese": "乘客",
    "pinyin": "chéngkè",
    "english": "passenger",
    "pos": "n"
  },
  {
    "id": 81,
    "chinese": "诚实",
    "pinyin": "chéngshí",
    "english": "honest",
    "pos": "adj"
  },
  {
    "id": 82,
    "chinese": "成为",
    "pinyin": "chéngwéi",
    "english": "to become; to turn into",
    "pos": "v"
  },
  {
    "id": 83,
    "chinese": "乘坐",
    "pinyin": "chéngzuò",
    "english": "to take (a ship, plane etc); to ride (in a train or other vehicle)",
    "pos": "v"
  },
  {
    "id": 84,
    "chinese": "吃惊",
    "pinyin": "chījīng",
    "english": "to be startled; to be shocked; to be amazed",
    "pos": "v"
  },
  {
    "id": 85,
    "chinese": "迟",
    "pinyin": "chí",
    "english": "late; delayed; slow",
    "pos": "adj"
  },
  {
    "id": 86,
    "chinese": "重",
    "pinyin": "chóng",
    "english": "to repeat; repetition; again",
    "pos": "adv"
  },
  {
    "id": 87,
    "chinese": "重新",
    "pinyin": "chóngxīn",
    "english": "again; once more; re-",
    "pos": "adv"
  },
  {
    "id": 88,
    "chinese": "出差",
    "pinyin": "chūchāi",
    "english": "to go on an official or business trip",
    "pos": "v"
  },
  {
    "id": 89,
    "chinese": "出口",
    "pinyin": "chūkǒu",
    "english": "an exit; to speak",
    "pos": "n"
  },
  {
    "id": 90,
    "chinese": "出现",
    "pinyin": "chūxiàn",
    "english": "to appear; to arise; to emerge",
    "pos": "v"
  },
  {
    "id": 91,
    "chinese": "出行",
    "pinyin": "chūxíng",
    "english": "to go out somewhere (relatively short trip); to set off on a journey (longer trip)",
    "pos": "v"
  },
  {
    "id": 92,
    "chinese": "出租",
    "pinyin": "chūzū",
    "english": "to rent",
    "pos": "v"
  },
  {
    "id": 93,
    "chinese": "厨房",
    "pinyin": "chúfáng",
    "english": "kitchen",
    "pos": "n"
  },
  {
    "id": 94,
    "chinese": "厨师",
    "pinyin": "chúshī",
    "english": "cook; chef",
    "pos": "n"
  },
  {
    "id": 95,
    "chinese": "窗",
    "pinyin": "chuāng",
    "english": "window",
    "pos": "n"
  },
  {
    "id": 96,
    "chinese": "窗户",
    "pinyin": "chuānghu",
    "english": "window",
    "pos": "n"
  },
  {
    "id": 97,
    "chinese": "吹",
    "pinyin": "chuī",
    "english": "to blow; to play a wind instrument; to blast",
    "pos": "v"
  },
  {
    "id": 98,
    "chinese": "词语",
    "pinyin": "cíyǔ",
    "english": "word (general term including monosyllables through to short phrases); term (e.g. technical term); expression",
    "pos": "n"
  },
  {
    "id": 99,
    "chinese": "此",
    "pinyin": "cǐ",
    "english": "this; these",
    "pos": "pron"
  },
  {
    "id": 100,
    "chinese": "此次",
    "pinyin": "cǐ cì",
    "english": "this time",
    "pos": "n"
  },
  {
    "id": 101,
    "chinese": "此外",
    "pinyin": "cǐwài",
    "english": "besides; in addition; moreover",
    "pos": "conj"
  },
  {
    "id": 102,
    "chinese": "从此",
    "pinyin": "cóngcǐ",
    "english": "from now on; since then; henceforth",
    "pos": "adv"
  },
  {
    "id": 103,
    "chinese": "从来",
    "pinyin": "cónglái",
    "english": "always; at all times; never (if used in negative sentence)",
    "pos": "adv"
  },
  {
    "id": 104,
    "chinese": "从中",
    "pinyin": "cóngzhōng",
    "english": "from within; therefrom",
    "pos": "adv"
  },
  {
    "id": 105,
    "chinese": "粗",
    "pinyin": "cū",
    "english": "(of sth long) wide; thick; (of sth granular) coarse",
    "pos": "adj"
  },
  {
    "id": 106,
    "chinese": "粗心",
    "pinyin": "cūxīn",
    "english": "careless; thoughtless",
    "pos": "adj"
  },
  {
    "id": 107,
    "chinese": "村",
    "pinyin": "cūn",
    "english": "village; (dialect) to scold; rustic",
    "pos": "n"
  },
  {
    "id": 108,
    "chinese": "存",
    "pinyin": "cún",
    "english": "to exist; to deposit; to store",
    "pos": "v"
  },
  {
    "id": 109,
    "chinese": "错过",
    "pinyin": "cuòguò",
    "english": "to miss (train, opportunity etc)",
    "pos": "v"
  },
  {
    "id": 110,
    "chinese": "错误",
    "pinyin": "cuòwù",
    "english": "mistaken; false; wrong",
    "pos": "adj"
  },
  {
    "id": 111,
    "chinese": "答应",
    "pinyin": "dāying",
    "english": "to answer; to respond; to answer positively",
    "pos": "v"
  },
  {
    "id": 112,
    "chinese": "答",
    "pinyin": "dá",
    "english": "bound form having the same meaning as the free word 答, used in 答应[da1 ying5], 答理[da1 li5] etc",
    "pos": "v"
  },
  {
    "id": 113,
    "chinese": "答案",
    "pinyin": "dá’àn",
    "english": "answer; solution",
    "pos": "n"
  },
  {
    "id": 114,
    "chinese": "达到",
    "pinyin": "dádào",
    "english": "to reach; to achieve; to attain",
    "pos": "v"
  },
  {
    "id": 115,
    "chinese": "打招呼",
    "pinyin": "dǎ zhāohu",
    "english": "to greet sb by word or action; to give prior notice",
    "pos": "n"
  },
  {
    "id": 116,
    "chinese": "打败",
    "pinyin": "dǎbài",
    "english": "to defeat; to overpower; to beat",
    "pos": "v"
  },
  {
    "id": 117,
    "chinese": "打工",
    "pinyin": "dǎgōng",
    "english": "to work a temporary or casual job; (of students) to have a job outside of class time, or during vacation",
    "pos": "v"
  },
  {
    "id": 118,
    "chinese": "打扰",
    "pinyin": "dǎrǎo",
    "english": "to disturb; to bother; to trouble",
    "pos": "v"
  },
  {
    "id": 119,
    "chinese": "打印",
    "pinyin": "dǎyìn",
    "english": "to affix a seal; to stamp; to print out (with a printer)",
    "pos": "v"
  },
  {
    "id": 120,
    "chinese": "打印机",
    "pinyin": "dǎyìnjī",
    "english": "printer",
    "pos": "n"
  },
  {
    "id": 121,
    "chinese": "打折",
    "pinyin": "dǎzhé",
    "english": "to give a discount",
    "pos": "v"
  },
  {
    "id": 122,
    "chinese": "打针",
    "pinyin": "dǎzhēn",
    "english": "to give or get an injection",
    "pos": "v"
  },
  {
    "id": 123,
    "chinese": "大巴",
    "pinyin": "dàbā",
    "english": "(coll.) large bus; coach; (abbr. for 大型巴士)",
    "pos": "n"
  },
  {
    "id": 124,
    "chinese": "大大",
    "pinyin": "dàdà",
    "english": "greatly; enormously; (dialect) dad",
    "pos": "adv"
  },
  {
    "id": 125,
    "chinese": "大夫",
    "pinyin": "dàifu",
    "english": "senior official (in imperial China)",
    "pos": "n"
  },
  {
    "id": 126,
    "chinese": "大量",
    "pinyin": "dàliàng",
    "english": "great amount; large quantity; bulk",
    "pos": "adj"
  },
  {
    "id": 127,
    "chinese": "大赛",
    "pinyin": "dàsài",
    "english": "grand contest",
    "pos": "n"
  },
  {
    "id": 128,
    "chinese": "大厅",
    "pinyin": "dàtīng",
    "english": "hall; concourse; public lounge",
    "pos": "n"
  },
  {
    "id": 129,
    "chinese": "大约",
    "pinyin": "dàyuē",
    "english": "approximately; probably",
    "pos": "adv"
  },
  {
    "id": 130,
    "chinese": "大自然",
    "pinyin": "dàzìrán",
    "english": "nature (the natural world)",
    "pos": "n"
  },
  {
    "id": 131,
    "chinese": "待",
    "pinyin": "dāi",
    "english": "to stay; to remain",
    "pos": "v"
  },
  {
    "id": 132,
    "chinese": "戴",
    "pinyin": "dài",
    "english": "to put on or wear (glasses, hat, gloves etc); to respect; to bear",
    "pos": "v"
  },
  {
    "id": 133,
    "chinese": "袋子",
    "pinyin": "dàizi",
    "english": "bag",
    "pos": "n"
  },
  {
    "id": 134,
    "chinese": "单位",
    "pinyin": "dānwèi",
    "english": "unit (of measure); unit (group of people as a whole); work unit (place of employment, esp. in the PRC prior to economic reform)",
    "pos": "n"
  },
  {
    "id": 135,
    "chinese": "当",
    "pinyin": "dāng",
    "english": "(onom.) dong; ding dong (bell)",
    "pos": "v"
  },
  {
    "id": 136,
    "chinese": "当时",
    "pinyin": "dāngshí",
    "english": "then; at that time",
    "pos": "n"
  },
  {
    "id": 137,
    "chinese": "刀",
    "pinyin": "dāo",
    "english": "knife; blade; single-edged sword",
    "pos": "n"
  },
  {
    "id": 138,
    "chinese": "导游",
    "pinyin": "dǎoyóu",
    "english": "tour guide; guidebook; to conduct a tour",
    "pos": "v"
  },
  {
    "id": 139,
    "chinese": "倒",
    "pinyin": "dào",
    "english": "to fall; to collapse; to lie horizontally",
    "pos": "v"
  },
  {
    "id": 140,
    "chinese": "道",
    "pinyin": "dào",
    "english": "road; path (CL:条,股); (bound form) way",
    "pos": "n"
  },
  {
    "id": 141,
    "chinese": "到底",
    "pinyin": "dàodǐ",
    "english": "finally; in the end; when all is said and done",
    "pos": "adv"
  },
  {
    "id": 142,
    "chinese": "到来",
    "pinyin": "dàolái",
    "english": "to arrive; arrival; advent",
    "pos": "v"
  },
  {
    "id": 143,
    "chinese": "道路",
    "pinyin": "dàolù",
    "english": "road; path; way",
    "pos": "n"
  },
  {
    "id": 144,
    "chinese": "道歉",
    "pinyin": "dàoqiàn",
    "english": "to apologize",
    "pos": "v"
  },
  {
    "id": 145,
    "chinese": "得意",
    "pinyin": "déyì",
    "english": "proud of oneself; pleased with oneself; complacent",
    "pos": "adj"
  },
  {
    "id": 146,
    "chinese": "登机",
    "pinyin": "dēngjī",
    "english": "to board a plane",
    "pos": "v"
  },
  {
    "id": 147,
    "chinese": "等",
    "pinyin": "děng",
    "english": "to wait for; to await; by the time",
    "pos": "part"
  },
  {
    "id": 148,
    "chinese": "等到",
    "pinyin": "děngdào",
    "english": "to wait until; by the time when (sth is ready etc)",
    "pos": "prep"
  },
  {
    "id": 149,
    "chinese": "低",
    "pinyin": "dī",
    "english": "low; beneath; to lower (one's head)",
    "pos": "adj"
  },
  {
    "id": 150,
    "chinese": "低价",
    "pinyin": "dījià",
    "english": "low price",
    "pos": "n"
  },
  {
    "id": 151,
    "chinese": "低温",
    "pinyin": "dīwēn",
    "english": "low temperature",
    "pos": "n"
  },
  {
    "id": 152,
    "chinese": "低于",
    "pinyin": "dīyú",
    "english": "to be lower than",
    "pos": "v"
  },
  {
    "id": 153,
    "chinese": "底",
    "pinyin": "dǐ",
    "english": "(equivalent to 的 as possessive particle)",
    "pos": "n"
  },
  {
    "id": 154,
    "chinese": "底下",
    "pinyin": "dǐxia",
    "english": "the location below sth; afterwards",
    "pos": "n"
  },
  {
    "id": 155,
    "chinese": "地球",
    "pinyin": "dìqiú",
    "english": "the earth",
    "pos": "n"
  },
  {
    "id": 156,
    "chinese": "地址",
    "pinyin": "dìzhǐ",
    "english": "address",
    "pos": "n"
  },
  {
    "id": 157,
    "chinese": "点名",
    "pinyin": "diǎnmíng",
    "english": "roll call; to mention sb by name; (to call or praise or criticize sb) by name",
    "pos": "v"
  },
  {
    "id": 158,
    "chinese": "点头",
    "pinyin": "diǎntóu",
    "english": "to nod",
    "pos": "v"
  },
  {
    "id": 159,
    "chinese": "电动车",
    "pinyin": "diàndòngchē",
    "english": "electric vehicle (commonly refers to e-bikes, scooters or electric cars)",
    "pos": "n"
  },
  {
    "id": 160,
    "chinese": "电视剧",
    "pinyin": "diànshìjù",
    "english": "TV series; TV drama",
    "pos": "n"
  },
  {
    "id": 161,
    "chinese": "掉",
    "pinyin": "diào",
    "english": "to fall; to drop; to lag behind",
    "pos": "v"
  },
  {
    "id": 162,
    "chinese": "调查",
    "pinyin": "diàochá",
    "english": "investigation; inquiry; to investigate",
    "pos": "v"
  },
  {
    "id": 163,
    "chinese": "订",
    "pinyin": "dìng",
    "english": "to agree; to conclude; to draw up",
    "pos": "v"
  },
  {
    "id": 164,
    "chinese": "定",
    "pinyin": "dìng",
    "english": "to fix; to set; to make definite",
    "pos": "v"
  },
  {
    "id": 165,
    "chinese": "东部",
    "pinyin": "dōngbù",
    "english": "the east; eastern part",
    "pos": "n"
  },
  {
    "id": 166,
    "chinese": "动车",
    "pinyin": "dòngchē",
    "english": "(PRC) (D- or C-class) high-speed train; power car; multiple-unit train (abbr. for 动车组[dong4 che1 zu3])",
    "pos": "n"
  },
  {
    "id": 167,
    "chinese": "动作",
    "pinyin": "dòngzuò",
    "english": "movement; motion; action",
    "pos": "n"
  },
  {
    "id": 168,
    "chinese": "读者",
    "pinyin": "dúzhě",
    "english": "reader",
    "pos": "n"
  },
  {
    "id": 169,
    "chinese": "堵车",
    "pinyin": "dǔchē",
    "english": "traffic jam; (of traffic) to get congested",
    "pos": "v"
  },
  {
    "id": 170,
    "chinese": "度假",
    "pinyin": "dùjià",
    "english": "to go on holidays; to spend one's vacation",
    "pos": "v"
  },
  {
    "id": 171,
    "chinese": "肚子",
    "pinyin": "dùzi",
    "english": "belly; abdomen; stomach",
    "pos": "n"
  },
  {
    "id": 172,
    "chinese": "短信",
    "pinyin": "duǎnxìn",
    "english": "text message; SMS",
    "pos": "n"
  },
  {
    "id": 173,
    "chinese": "队",
    "pinyin": "duì",
    "english": "squadron; team; group",
    "pos": "n"
  },
  {
    "id": 174,
    "chinese": "对方",
    "pinyin": "duìfāng",
    "english": "the other person; the other side; the other party",
    "pos": "n"
  },
  {
    "id": 175,
    "chinese": "对面",
    "pinyin": "duìmiàn",
    "english": "(sitting) opposite; across (the street); directly in front",
    "pos": "n"
  },
  {
    "id": 176,
    "chinese": "对于",
    "pinyin": "duìyú",
    "english": "regarding; as far as (sth) is concerned; with regard to",
    "pos": "prep"
  },
  {
    "id": 177,
    "chinese": "队员",
    "pinyin": "duìyuán",
    "english": "team member",
    "pos": "n"
  },
  {
    "id": 178,
    "chinese": "队长",
    "pinyin": "duìzhǎng",
    "english": "captain; team leader",
    "pos": "n"
  },
  {
    "id": 179,
    "chinese": "顿",
    "pinyin": "dùn",
    "english": "to stop; to pause; to arrange",
    "pos": "mw"
  },
  {
    "id": 180,
    "chinese": "多么",
    "pinyin": "duōme",
    "english": "how (wonderful etc); what (a great idea etc); however (difficult it may be etc)",
    "pos": "adv"
  },
  {
    "id": 181,
    "chinese": "多数",
    "pinyin": "duōshù",
    "english": "majority; most",
    "pos": "n"
  },
  {
    "id": 182,
    "chinese": "多样",
    "pinyin": "duōyàng",
    "english": "diverse; diversity; manifold",
    "pos": "adj"
  },
  {
    "id": 183,
    "chinese": "而",
    "pinyin": "ér",
    "english": "and; as well as; and so",
    "pos": "conj"
  },
  {
    "id": 184,
    "chinese": "儿童",
    "pinyin": "értóng",
    "english": "child",
    "pos": "n"
  },
  {
    "id": 185,
    "chinese": "发出",
    "pinyin": "fāchū",
    "english": "to issue (an order, decree etc); to send out; to dispatch",
    "pos": "v"
  },
  {
    "id": 186,
    "chinese": "发送",
    "pinyin": "fāsòng",
    "english": "to transmit; to dispatch; to issue (an official document or credential)",
    "pos": "v"
  },
  {
    "id": 187,
    "chinese": "法",
    "pinyin": "fǎ",
    "english": "law; method; way",
    "pos": "n"
  },
  {
    "id": 188,
    "chinese": "法律",
    "pinyin": "fǎlǜ",
    "english": "law",
    "pos": "n"
  },
  {
    "id": 189,
    "chinese": "翻译",
    "pinyin": "fānyì",
    "english": "to translate; to interpret; translator",
    "pos": "v"
  },
  {
    "id": 190,
    "chinese": "烦",
    "pinyin": "fán",
    "english": "to feel vexed; to bother; to trouble",
    "pos": "adj"
  },
  {
    "id": 191,
    "chinese": "烦恼",
    "pinyin": "fánnǎo",
    "english": "to be worried; to be distressed; worries",
    "pos": "adj"
  },
  {
    "id": 192,
    "chinese": "反对",
    "pinyin": "fǎnduì",
    "english": "to oppose; to be against; to object to",
    "pos": "v"
  },
  {
    "id": 193,
    "chinese": "方面",
    "pinyin": "fāngmiàn",
    "english": "respect; aspect; field",
    "pos": "n"
  },
  {
    "id": 194,
    "chinese": "方式",
    "pinyin": "fāngshì",
    "english": "way; method; manner",
    "pos": "n"
  },
  {
    "id": 195,
    "chinese": "房东",
    "pinyin": "fángdōng",
    "english": "landlord",
    "pos": "n"
  },
  {
    "id": 196,
    "chinese": "房租",
    "pinyin": "fángzū",
    "english": "rent for a room or house",
    "pos": "n"
  },
  {
    "id": 197,
    "chinese": "放弃",
    "pinyin": "fàngqì",
    "english": "to renounce; to abandon; to give up",
    "pos": "v"
  },
  {
    "id": 198,
    "chinese": "放松",
    "pinyin": "fàngsōng",
    "english": "to relax; to slacken; to loosen",
    "pos": "v"
  },
  {
    "id": 199,
    "chinese": "费",
    "pinyin": "fèi",
    "english": "to cost; to spend; fee",
    "pos": "n"
  },
  {
    "id": 200,
    "chinese": "费用",
    "pinyin": "fèiyong",
    "english": "cost; expenditure; expense",
    "pos": "n"
  },
  {
    "id": 201,
    "chinese": "分数",
    "pinyin": "fēnshù",
    "english": "(exam) grade; mark; score",
    "pos": "n"
  },
  {
    "id": 202,
    "chinese": "分为",
    "pinyin": "fēnwéi",
    "english": "to divide sth into (parts); to subdivide",
    "pos": "v"
  },
  {
    "id": 203,
    "chinese": "份",
    "pinyin": "fèn",
    "english": "part; share; portion; copy (of newspaper, report)",
    "pos": "mw"
  },
  {
    "id": 204,
    "chinese": "丰富",
    "pinyin": "fēngfù",
    "english": "to enrich; rich; plentiful",
    "pos": "adj"
  },
  {
    "id": 205,
    "chinese": "风景",
    "pinyin": "fēngjǐng",
    "english": "scenery; landscape",
    "pos": "n"
  },
  {
    "id": 206,
    "chinese": "否则",
    "pinyin": "fǒuzé",
    "english": "otherwise; if not; or (else)",
    "pos": "conj"
  },
  {
    "id": 207,
    "chinese": "幅",
    "pinyin": "fú",
    "english": "width; roll; classifier for textiles or pictures",
    "pos": "mw"
  },
  {
    "id": 208,
    "chinese": "符合",
    "pinyin": "fúhé",
    "english": "in accordance with; to agree with; to conform to",
    "pos": "v"
  },
  {
    "id": 209,
    "chinese": "付",
    "pinyin": "fù",
    "english": "to pay; to hand over to; classifier for pairs or sets of things",
    "pos": "v"
  },
  {
    "id": 210,
    "chinese": "父母",
    "pinyin": "fùmǔ",
    "english": "father and mother; parents",
    "pos": "n"
  },
  {
    "id": 211,
    "chinese": "父女",
    "pinyin": "fùnǚ",
    "english": "father and daughter",
    "pos": "n"
  },
  {
    "id": 212,
    "chinese": "父亲",
    "pinyin": "fùqīn",
    "english": "father",
    "pos": "n"
  },
  {
    "id": 213,
    "chinese": "复印",
    "pinyin": "fùyìn",
    "english": "to photocopy; to duplicate a document",
    "pos": "v"
  },
  {
    "id": 214,
    "chinese": "复杂",
    "pinyin": "fùzá",
    "english": "complicated; complex",
    "pos": "adj"
  },
  {
    "id": 215,
    "chinese": "负责",
    "pinyin": "fùzé",
    "english": "to be responsible for; to be in charge of; to bear responsibility for",
    "pos": "v"
  },
  {
    "id": 216,
    "chinese": "负责人",
    "pinyin": "fùzérén",
    "english": "person in charge",
    "pos": "n"
  },
  {
    "id": 217,
    "chinese": "父子",
    "pinyin": "fùzǐ",
    "english": "father and son",
    "pos": "n"
  },
  {
    "id": 218,
    "chinese": "改",
    "pinyin": "gǎi",
    "english": "to change; to alter; to transform",
    "pos": "v"
  },
  {
    "id": 219,
    "chinese": "改变",
    "pinyin": "gǎibiàn",
    "english": "to change; to alter; to transform",
    "pos": "v"
  },
  {
    "id": 220,
    "chinese": "干",
    "pinyin": "gàn",
    "english": "to do; to work; to act",
    "pos": "v"
  },
  {
    "id": 221,
    "chinese": "干杯",
    "pinyin": "gānbēi",
    "english": "to drink a toast; Cheers! (proposing a toast); Here's to you!",
    "pos": "v"
  },
  {
    "id": 222,
    "chinese": "赶",
    "pinyin": "gǎn",
    "english": "to overtake; to catch up with; to hurry",
    "pos": "v"
  },
  {
    "id": 223,
    "chinese": "敢",
    "pinyin": "gǎn",
    "english": "to dare; daring; (polite) may I venture",
    "pos": "v"
  },
  {
    "id": 224,
    "chinese": "感",
    "pinyin": "gǎn",
    "english": "to feel; to move; to touch",
    "pos": "suffix"
  },
  {
    "id": 225,
    "chinese": "感动",
    "pinyin": "gǎndòng",
    "english": "to move (sb); to touch (sb emotionally); moving",
    "pos": "adj"
  },
  {
    "id": 226,
    "chinese": "赶紧",
    "pinyin": "gǎnjǐn",
    "english": "hurriedly; without delay",
    "pos": "adv"
  },
  {
    "id": 227,
    "chinese": "感觉",
    "pinyin": "gǎnjué",
    "english": "feeling; impression; sensation",
    "pos": "n"
  },
  {
    "id": 228,
    "chinese": "赶快",
    "pinyin": "gǎnkuài",
    "english": "quickly; at once",
    "pos": "adv"
  },
  {
    "id": 229,
    "chinese": "感情",
    "pinyin": "gǎnqíng",
    "english": "emotion; sentiment; affection",
    "pos": "n"
  },
  {
    "id": 230,
    "chinese": "感人",
    "pinyin": "gǎnrén",
    "english": "touching; moving",
    "pos": "adj"
  },
  {
    "id": 231,
    "chinese": "赶上",
    "pinyin": "gǎnshàng",
    "english": "to keep up with; to catch up with; to overtake",
    "pos": "v"
  },
  {
    "id": 232,
    "chinese": "感受",
    "pinyin": "gǎnshòu",
    "english": "to sense; perception; to feel (through the senses)",
    "pos": "v"
  },
  {
    "id": 233,
    "chinese": "感谢",
    "pinyin": "gǎnxiè",
    "english": "(express) thanks; gratitude; grateful",
    "pos": "v"
  },
  {
    "id": 234,
    "chinese": "干活儿",
    "pinyin": "gànhuór",
    "english": "to work; to do physical labor",
    "pos": "v"
  },
  {
    "id": 235,
    "chinese": "钢琴",
    "pinyin": "gāngqín",
    "english": "piano",
    "pos": "n"
  },
  {
    "id": 236,
    "chinese": "高价",
    "pinyin": "gāojià",
    "english": "high price",
    "pos": "n"
  },
  {
    "id": 237,
    "chinese": "高考",
    "pinyin": "gāokǎo",
    "english": "college entrance exam (especially as abbr. for 普通高等学校招生全国统一考试[Pu3 tong1 Gao1 deng3 Xue2 xiao4 Zhao1 sheng1 Quan2 guo2 Tong3 yi1 Kao3 shi4]); (Tw) entrance exam for senior government service posts (abbr. for 公务人员高等考试)",
    "pos": "n"
  },
  {
    "id": 238,
    "chinese": "高速",
    "pinyin": "gāosù",
    "english": "high speed; expressway (abbr. for 高速公路[gao1 su4 gong1 lu4])",
    "pos": "adj"
  },
  {
    "id": 239,
    "chinese": "高温",
    "pinyin": "gāowēn",
    "english": "high temperature",
    "pos": "n"
  },
  {
    "id": 240,
    "chinese": "高于",
    "pinyin": "gāoyú",
    "english": "greater than; to exceed",
    "pos": "v"
  },
  {
    "id": 241,
    "chinese": "胳膊",
    "pinyin": "gēbo",
    "english": "arm",
    "pos": "n"
  },
  {
    "id": 242,
    "chinese": "歌声",
    "pinyin": "gēshēng",
    "english": "singing voice; fig. original voice of a poet",
    "pos": "n"
  },
  {
    "id": 243,
    "chinese": "歌手",
    "pinyin": "gēshǒu",
    "english": "singer",
    "pos": "n"
  },
  {
    "id": 244,
    "chinese": "各",
    "pinyin": "gè",
    "english": "each; every",
    "pos": "pron"
  },
  {
    "id": 245,
    "chinese": "各地",
    "pinyin": "gèdì",
    "english": "in all parts of (a country); various regions",
    "pos": "n"
  },
  {
    "id": 246,
    "chinese": "各个",
    "pinyin": "gègè",
    "english": "every; various; separately, one by one",
    "pos": "pron"
  },
  {
    "id": 247,
    "chinese": "各位",
    "pinyin": "gèwèi",
    "english": "everybody; all (guests, colleagues etc); all of you",
    "pos": "pron"
  },
  {
    "id": 248,
    "chinese": "各种",
    "pinyin": "gèzhǒng",
    "english": "every kind of; all kinds of; various",
    "pos": "pron"
  },
  {
    "id": 249,
    "chinese": "更加",
    "pinyin": "gèngjiā",
    "english": "more (than sth else); even more",
    "pos": "adv"
  },
  {
    "id": 250,
    "chinese": "工厂",
    "pinyin": "gōngchǎng",
    "english": "factory",
    "pos": "n"
  },
  {
    "id": 251,
    "chinese": "功夫",
    "pinyin": "gōngfu",
    "english": "skill; art; kung fu",
    "pos": "n"
  },
  {
    "id": 252,
    "chinese": "公共",
    "pinyin": "gōnggòng",
    "english": "public; common; communal",
    "pos": "adj"
  },
  {
    "id": 253,
    "chinese": "功课",
    "pinyin": "gōngkè",
    "english": "homework; assignment; task",
    "pos": "n"
  },
  {
    "id": 254,
    "chinese": "公里",
    "pinyin": "gōnglǐ",
    "english": "kilometer",
    "pos": "mw"
  },
  {
    "id": 255,
    "chinese": "公路",
    "pinyin": "gōnglù",
    "english": "highway; road",
    "pos": "n"
  },
  {
    "id": 256,
    "chinese": "工人",
    "pinyin": "gōngrén",
    "english": "worker",
    "pos": "n"
  },
  {
    "id": 257,
    "chinese": "工资",
    "pinyin": "gōngzī",
    "english": "wages; pay",
    "pos": "n"
  },
  {
    "id": 258,
    "chinese": "共",
    "pinyin": "gòng",
    "english": "common; general; to share",
    "pos": "adv"
  },
  {
    "id": 259,
    "chinese": "共同",
    "pinyin": "gòngtóng",
    "english": "common; joint; jointly",
    "pos": "adj"
  },
  {
    "id": 260,
    "chinese": "够",
    "pinyin": "gòu",
    "english": "enough (sufficient); enough (too much); (coll.) (before adj.) really",
    "pos": "v"
  },
  {
    "id": 261,
    "chinese": "购买",
    "pinyin": "gòumǎi",
    "english": "to purchase; to buy",
    "pos": "v"
  },
  {
    "id": 262,
    "chinese": "购物",
    "pinyin": "gòuwù",
    "english": "shopping",
    "pos": "v"
  },
  {
    "id": 263,
    "chinese": "估计",
    "pinyin": "gūjì",
    "english": "to estimate; to assess; to calculate",
    "pos": "v"
  },
  {
    "id": 264,
    "chinese": "姑娘",
    "pinyin": "gūniang",
    "english": "girl; young woman; young lady",
    "pos": "n"
  },
  {
    "id": 265,
    "chinese": "鼓励",
    "pinyin": "gǔlì",
    "english": "to encourage",
    "pos": "v"
  },
  {
    "id": 266,
    "chinese": "顾客",
    "pinyin": "gùkè",
    "english": "customer; client",
    "pos": "n"
  },
  {
    "id": 267,
    "chinese": "故意",
    "pinyin": "gùyì",
    "english": "deliberately; on purpose",
    "pos": "adv"
  },
  {
    "id": 268,
    "chinese": "挂",
    "pinyin": "guà",
    "english": "to hang; to suspend (from a hook etc); to hang up (the phone)",
    "pos": "v"
  },
  {
    "id": 269,
    "chinese": "关键",
    "pinyin": "guānjiàn",
    "english": "crucial point; crux",
    "pos": "n"
  },
  {
    "id": 270,
    "chinese": "观看",
    "pinyin": "guānkàn",
    "english": "to watch; to view",
    "pos": "v"
  },
  {
    "id": 271,
    "chinese": "观众",
    "pinyin": "guānzhòng",
    "english": "spectators; audience; visitors (to an exhibition etc)",
    "pos": "n"
  },
  {
    "id": 272,
    "chinese": "管",
    "pinyin": "guǎn",
    "english": "to take care of; to manage; pipe; tube",
    "pos": "v"
  },
  {
    "id": 273,
    "chinese": "管理",
    "pinyin": "guǎnlǐ",
    "english": "to supervise; to manage; to administer",
    "pos": "v"
  },
  {
    "id": 274,
    "chinese": "光",
    "pinyin": "guāng",
    "english": "light; ray (CL:道); bright",
    "pos": "n"
  },
  {
    "id": 275,
    "chinese": "广播",
    "pinyin": "guǎngbō",
    "english": "broadcast; broadcasting",
    "pos": "v"
  },
  {
    "id": 276,
    "chinese": "广告",
    "pinyin": "guǎnggào",
    "english": "to advertise; a commercial; advertisement",
    "pos": "n"
  },
  {
    "id": 277,
    "chinese": "逛",
    "pinyin": "guàng",
    "english": "to stroll; to visit",
    "pos": "v"
  },
  {
    "id": 278,
    "chinese": "规定",
    "pinyin": "guīdìng",
    "english": "to stipulate; to specify; to prescribe",
    "pos": "v"
  },
  {
    "id": 279,
    "chinese": "国籍",
    "pinyin": "guójí",
    "english": "nationality",
    "pos": "n"
  },
  {
    "id": 280,
    "chinese": "国际",
    "pinyin": "guójì",
    "english": "international",
    "pos": "adj"
  },
  {
    "id": 281,
    "chinese": "果汁",
    "pinyin": "guǒzhī",
    "english": "fruit juice",
    "pos": "n"
  },
  {
    "id": 282,
    "chinese": "过程",
    "pinyin": "guòchéng",
    "english": "course of events; process",
    "pos": "n"
  },
  {
    "id": 283,
    "chinese": "海洋",
    "pinyin": "hǎiyáng",
    "english": "ocean",
    "pos": "n"
  },
  {
    "id": 284,
    "chinese": "害羞",
    "pinyin": "hàixiū",
    "english": "shy; embarrassed; bashful",
    "pos": "adj"
  },
  {
    "id": 285,
    "chinese": "寒假",
    "pinyin": "hánjià",
    "english": "winter vacation",
    "pos": "n"
  },
  {
    "id": 286,
    "chinese": "寒冷",
    "pinyin": "hánlěng",
    "english": "cold (climate); frigid; very cold",
    "pos": "adj"
  },
  {
    "id": 287,
    "chinese": "喊",
    "pinyin": "hǎn",
    "english": "to yell; to shout; to call out for (a person)",
    "pos": "v"
  },
  {
    "id": 288,
    "chinese": "汗",
    "pinyin": "hàn",
    "english": "sweat; perspiration",
    "pos": "n"
  },
  {
    "id": 289,
    "chinese": "航班",
    "pinyin": "hángbān",
    "english": "(scheduled) flight; (scheduled) sailing",
    "pos": "n"
  },
  {
    "id": 290,
    "chinese": "好处",
    "pinyin": "hǎochù",
    "english": "easy to get along with",
    "pos": "n"
  },
  {
    "id": 291,
    "chinese": "好好",
    "pinyin": "hǎohǎo",
    "english": "well; carefully; nicely",
    "pos": "adj"
  },
  {
    "id": 292,
    "chinese": "好笑",
    "pinyin": "hǎoxiào",
    "english": "laughable; funny; ridiculous",
    "pos": "adj"
  },
  {
    "id": 293,
    "chinese": "合格",
    "pinyin": "hégé",
    "english": "to meet the standard required; qualified; eligible (voter etc)",
    "pos": "adj"
  },
  {
    "id": 294,
    "chinese": "盒子",
    "pinyin": "hézi",
    "english": "box; case; hezi – a savory turnover-like pie in northern Chinese and Mongolian cuisines",
    "pos": "n"
  },
  {
    "id": 295,
    "chinese": "红包",
    "pinyin": "hóngbāo",
    "english": "money wrapped in red as a gift; bonus payment; kickback",
    "pos": "n"
  },
  {
    "id": 296,
    "chinese": "厚",
    "pinyin": "hòu",
    "english": "thick; deep or profound; kind",
    "pos": "adj"
  },
  {
    "id": 297,
    "chinese": "后悔",
    "pinyin": "hòuhuǐ",
    "english": "to regret; to feel remorse",
    "pos": "v"
  },
  {
    "id": 298,
    "chinese": "忽然",
    "pinyin": "hūrán",
    "english": "suddenly; all of a sudden",
    "pos": "adv"
  },
  {
    "id": 299,
    "chinese": "互联网",
    "pinyin": "hùliánwǎng",
    "english": "Internet",
    "pos": "n"
  },
  {
    "id": 300,
    "chinese": "护士",
    "pinyin": "hùshi",
    "english": "nurse",
    "pos": "n"
  },
  {
    "id": 301,
    "chinese": "互相",
    "pinyin": "hùxiāng",
    "english": "each other; mutually; mutual",
    "pos": "adv"
  },
  {
    "id": 302,
    "chinese": "话剧",
    "pinyin": "huàjù",
    "english": "stage play; modern drama",
    "pos": "n"
  },
  {
    "id": 303,
    "chinese": "怀疑",
    "pinyin": "huáiyí",
    "english": "to doubt (sth); to be skeptical of; to have one's doubts",
    "pos": "v"
  },
  {
    "id": 304,
    "chinese": "坏处",
    "pinyin": "huàichù",
    "english": "harm; troubles",
    "pos": "n"
  },
  {
    "id": 305,
    "chinese": "环保",
    "pinyin": "huánbǎo",
    "english": "environmental protection; environmentally friendly; abbr. for 环境保护[huan2 jing4 bao3 hu4]",
    "pos": "n"
  },
  {
    "id": 306,
    "chinese": "换乘",
    "pinyin": "huànchéng",
    "english": "to change train (plane, bus etc); transfer between modes of transport",
    "pos": "v"
  },
  {
    "id": 307,
    "chinese": "回复",
    "pinyin": "huífù",
    "english": "to recover; to revert; to return to (good health, normal condition etc)",
    "pos": "v"
  },
  {
    "id": 308,
    "chinese": "回信",
    "pinyin": "huíxìn",
    "english": "to reply; to write back; letter written in reply",
    "pos": "v"
  },
  {
    "id": 309,
    "chinese": "回忆",
    "pinyin": "huíyì",
    "english": "to recall; memories",
    "pos": "v"
  },
  {
    "id": 310,
    "chinese": "会员",
    "pinyin": "huìyuán",
    "english": "member",
    "pos": "n"
  },
  {
    "id": 311,
    "chinese": "活",
    "pinyin": "huó",
    "english": "to live; alive; living",
    "pos": "v"
  },
  {
    "id": 312,
    "chinese": "活动",
    "pinyin": "huódòng",
    "english": "to exercise; to move about; to work out",
    "pos": "v"
  },
  {
    "id": 313,
    "chinese": "活泼",
    "pinyin": "huópō",
    "english": "lively; vivacious; brisk",
    "pos": "adj"
  },
  {
    "id": 314,
    "chinese": "火",
    "pinyin": "huǒ",
    "english": "fire; urgent; ammunition",
    "pos": "n"
  },
  {
    "id": 315,
    "chinese": "货",
    "pinyin": "huò",
    "english": "goods; money; commodity",
    "pos": "n"
  },
  {
    "id": 316,
    "chinese": "获得",
    "pinyin": "huòdé",
    "english": "to obtain; to receive; to get",
    "pos": "v"
  },
  {
    "id": 317,
    "chinese": "获奖",
    "pinyin": "huòjiǎng",
    "english": "to win an award",
    "pos": "v"
  },
  {
    "id": 318,
    "chinese": "获取",
    "pinyin": "huòqǔ",
    "english": "to gain; to get; to acquire",
    "pos": "v"
  },
  {
    "id": 319,
    "chinese": "基本",
    "pinyin": "jīběn",
    "english": "basic; fundamental; main",
    "pos": "adj"
  },
  {
    "id": 320,
    "chinese": "基本上",
    "pinyin": "jīběnshàng",
    "english": "basically; on the whole",
    "pos": "adv"
  },
  {
    "id": 321,
    "chinese": "基础",
    "pinyin": "jīchǔ",
    "english": "base; foundation; basis",
    "pos": "n"
  },
  {
    "id": 322,
    "chinese": "激动",
    "pinyin": "jīdòng",
    "english": "to move emotionally; to stir up (emotions); to excite",
    "pos": "adj"
  },
  {
    "id": 323,
    "chinese": "积极",
    "pinyin": "jījí",
    "english": "active; energetic; vigorous",
    "pos": "adj"
  },
  {
    "id": 324,
    "chinese": "积累",
    "pinyin": "jīlěi",
    "english": "to accumulate; accumulation; cumulative",
    "pos": "v"
  },
  {
    "id": 325,
    "chinese": "及时",
    "pinyin": "jíshí",
    "english": "timely; at the right time; promptly",
    "pos": "adj"
  },
  {
    "id": 326,
    "chinese": "即使",
    "pinyin": "jíshǐ",
    "english": "even if; even though",
    "pos": "conj"
  },
  {
    "id": 327,
    "chinese": "既",
    "pinyin": "jì",
    "english": "already; since; both... (and...)",
    "pos": "adv"
  },
  {
    "id": 328,
    "chinese": "寄",
    "pinyin": "jì",
    "english": "to entrust; to place in sb's care; (bound form) to depend on",
    "pos": "v"
  },
  {
    "id": 329,
    "chinese": "计划",
    "pinyin": "jìhuà",
    "english": "plan; project; program",
    "pos": "n"
  },
  {
    "id": 330,
    "chinese": "既然",
    "pinyin": "jìrán",
    "english": "since; as; this being the case",
    "pos": "conj"
  },
  {
    "id": 331,
    "chinese": "技术",
    "pinyin": "jìshù",
    "english": "technology; technique; skill",
    "pos": "n"
  },
  {
    "id": 332,
    "chinese": "继续",
    "pinyin": "jìxù",
    "english": "to continue; to proceed with; to go on with",
    "pos": "v"
  },
  {
    "id": 333,
    "chinese": "记者",
    "pinyin": "jìzhě",
    "english": "reporter; journalist",
    "pos": "n"
  },
  {
    "id": 334,
    "chinese": "加班",
    "pinyin": "jiābān",
    "english": "to work overtime",
    "pos": "v"
  },
  {
    "id": 335,
    "chinese": "家具",
    "pinyin": "jiājù",
    "english": "furniture",
    "pos": "n"
  },
  {
    "id": 336,
    "chinese": "加快",
    "pinyin": "jiākuài",
    "english": "to accelerate; to speed up; to hasten",
    "pos": "v"
  },
  {
    "id": 337,
    "chinese": "加强",
    "pinyin": "jiāqiáng",
    "english": "to reinforce; to strengthen; to enhance",
    "pos": "v"
  },
  {
    "id": 338,
    "chinese": "加入",
    "pinyin": "jiārù",
    "english": "to become a member; to join; to mix into",
    "pos": "v"
  },
  {
    "id": 339,
    "chinese": "加上",
    "pinyin": "jiāshàng",
    "english": "plus; to put in; to add",
    "pos": "conj"
  },
  {
    "id": 340,
    "chinese": "家庭",
    "pinyin": "jiātíng",
    "english": "family; household",
    "pos": "n"
  },
  {
    "id": 341,
    "chinese": "家乡",
    "pinyin": "jiāxiāng",
    "english": "hometown; native place",
    "pos": "n"
  },
  {
    "id": 342,
    "chinese": "加油",
    "pinyin": "jiāyóu",
    "english": "to add oil; to top up with gas; to refuel",
    "pos": "v"
  },
  {
    "id": 343,
    "chinese": "加油站",
    "pinyin": "jiāyóuzhàn",
    "english": "gas station",
    "pos": "n"
  },
  {
    "id": 344,
    "chinese": "家长",
    "pinyin": "jiāzhǎng",
    "english": "head of a household; family head; patriarch",
    "pos": "n"
  },
  {
    "id": 345,
    "chinese": "假",
    "pinyin": "jiǎ",
    "english": "used in 假掰[gei1 bai1]",
    "pos": "adj"
  },
  {
    "id": 346,
    "chinese": "价格",
    "pinyin": "jiàgé",
    "english": "price",
    "pos": "n"
  },
  {
    "id": 347,
    "chinese": "价钱",
    "pinyin": "jiàqián",
    "english": "price",
    "pos": "n"
  },
  {
    "id": 348,
    "chinese": "假日",
    "pinyin": "jiàrì",
    "english": "a holiday; a day off",
    "pos": "n"
  },
  {
    "id": 349,
    "chinese": "减",
    "pinyin": "jiǎn",
    "english": "to lower; to decrease; to reduce",
    "pos": "v"
  },
  {
    "id": 350,
    "chinese": "减轻",
    "pinyin": "jiǎnqīng",
    "english": "to lighten; to ease; to alleviate",
    "pos": "v"
  },
  {
    "id": 351,
    "chinese": "减少",
    "pinyin": "jiǎnshǎo",
    "english": "to lessen; to decrease; to reduce",
    "pos": "v"
  },
  {
    "id": 352,
    "chinese": "健身",
    "pinyin": "jiànshēn",
    "english": "to exercise; to keep fit; to work out",
    "pos": "v"
  },
  {
    "id": 353,
    "chinese": "健身房",
    "pinyin": "jiànshēnfáng",
    "english": "gym; fitness club",
    "pos": "n"
  },
  {
    "id": 354,
    "chinese": "建议",
    "pinyin": "jiànyì",
    "english": "to propose; to suggest; to recommend",
    "pos": "v"
  },
  {
    "id": 355,
    "chinese": "江",
    "pinyin": "jiāng",
    "english": "river",
    "pos": "n"
  },
  {
    "id": 356,
    "chinese": "将",
    "pinyin": "jiāng",
    "english": "will; shall; to use",
    "pos": "prep"
  },
  {
    "id": 357,
    "chinese": "将来",
    "pinyin": "jiānglái",
    "english": "in the future; future; the future",
    "pos": "n"
  },
  {
    "id": 358,
    "chinese": "将要",
    "pinyin": "jiāngyào",
    "english": "will; shall; to be going to",
    "pos": "adv"
  },
  {
    "id": 359,
    "chinese": "奖",
    "pinyin": "jiǎng",
    "english": "prize; award; bonus",
    "pos": "n"
  },
  {
    "id": 360,
    "chinese": "奖金",
    "pinyin": "jiǎngjīn",
    "english": "premium; award money; bonus",
    "pos": "n"
  },
  {
    "id": 361,
    "chinese": "奖学金",
    "pinyin": "jiǎngxuéjīn",
    "english": "scholarship",
    "pos": "n"
  },
  {
    "id": 362,
    "chinese": "降",
    "pinyin": "jiàng",
    "english": "to drop; to fall; to come down",
    "pos": "v"
  },
  {
    "id": 363,
    "chinese": "降低",
    "pinyin": "jiàngdī",
    "english": "to reduce; to lower; to bring down",
    "pos": "v"
  },
  {
    "id": 364,
    "chinese": "降价",
    "pinyin": "jiàngjià",
    "english": "to cut the price; to drive down the price; to get cheaper",
    "pos": "v"
  },
  {
    "id": 365,
    "chinese": "降落",
    "pinyin": "jiàngluò",
    "english": "to descend; to land",
    "pos": "v"
  },
  {
    "id": 366,
    "chinese": "降温",
    "pinyin": "jiàngwēn",
    "english": "to become cooler; to lower the temperature; cooling",
    "pos": "v"
  },
  {
    "id": 367,
    "chinese": "交",
    "pinyin": "jiāo",
    "english": "to hand over; to deliver; to pay (money)",
    "pos": "v"
  },
  {
    "id": 368,
    "chinese": "骄傲",
    "pinyin": "jiāo’ào",
    "english": "pride; arrogance; conceited",
    "pos": "adj"
  },
  {
    "id": 369,
    "chinese": "交警",
    "pinyin": "jiāojǐng",
    "english": "traffic police (abbr. for 交通警察[jiao1 tong1 jing3 cha2])",
    "pos": "n"
  },
  {
    "id": 370,
    "chinese": "交流",
    "pinyin": "jiāoliú",
    "english": "to exchange; exchange; communication",
    "pos": "v"
  },
  {
    "id": 371,
    "chinese": "郊区",
    "pinyin": "jiāoqū",
    "english": "suburban district; outskirts; suburbs",
    "pos": "n"
  },
  {
    "id": 372,
    "chinese": "交通",
    "pinyin": "jiāotōng",
    "english": "to be connected; traffic; transportation",
    "pos": "n"
  },
  {
    "id": 373,
    "chinese": "教练",
    "pinyin": "jiàoliàn",
    "english": "to coach; to train; instructor",
    "pos": "n"
  },
  {
    "id": 374,
    "chinese": "教师",
    "pinyin": "jiàoshī",
    "english": "teacher",
    "pos": "n"
  },
  {
    "id": 375,
    "chinese": "教授",
    "pinyin": "jiàoshòu",
    "english": "professor; to instruct; to lecture on",
    "pos": "n"
  },
  {
    "id": 376,
    "chinese": "教学",
    "pinyin": "jiàoxué",
    "english": "to teach (as a professor)",
    "pos": "n"
  },
  {
    "id": 377,
    "chinese": "教育",
    "pinyin": "jiàoyù",
    "english": "to educate; to teach; education",
    "pos": "n"
  },
  {
    "id": 378,
    "chinese": "叫作",
    "pinyin": "jiàozuò",
    "english": "to call; to be called",
    "pos": "v"
  },
  {
    "id": 379,
    "chinese": "街道",
    "pinyin": "jiēdào",
    "english": "street; subdistrict",
    "pos": "n"
  },
  {
    "id": 380,
    "chinese": "接受",
    "pinyin": "jiēshòu",
    "english": "to accept (a suggestion, punishment, bribe etc); to acquiesce",
    "pos": "v"
  },
  {
    "id": 381,
    "chinese": "接着",
    "pinyin": "jiēzhe",
    "english": "to catch and hold on; to continue; to go on to do sth",
    "pos": "v"
  },
  {
    "id": 382,
    "chinese": "结果",
    "pinyin": "jiéguǒ",
    "english": "to bear fruit",
    "pos": "n"
  },
  {
    "id": 383,
    "chinese": "节假日",
    "pinyin": "jiéjiàrì",
    "english": "public holiday",
    "pos": "n"
  },
  {
    "id": 384,
    "chinese": "节约",
    "pinyin": "jiéyuē",
    "english": "to economize; to conserve (resources); economy",
    "pos": "v"
  },
  {
    "id": 385,
    "chinese": "结账",
    "pinyin": "jiézhàng",
    "english": "to settle accounts; to pay the bill",
    "pos": "v"
  },
  {
    "id": 386,
    "chinese": "解释",
    "pinyin": "jiěshì",
    "english": "explanation; to explain; to interpret",
    "pos": "v"
  },
  {
    "id": 387,
    "chinese": "今后",
    "pinyin": "jīnhòu",
    "english": "hereafter; henceforth; in the future",
    "pos": "n"
  },
  {
    "id": 388,
    "chinese": "仅",
    "pinyin": "jǐn",
    "english": "barely; only; merely",
    "pos": "adv"
  },
  {
    "id": 389,
    "chinese": "尽管",
    "pinyin": "jǐnguǎn",
    "english": "despite; although; even though",
    "pos": "adv"
  },
  {
    "id": 390,
    "chinese": "仅仅",
    "pinyin": "jǐnjǐn",
    "english": "barely; only; merely",
    "pos": "adv"
  },
  {
    "id": 391,
    "chinese": "紧张",
    "pinyin": "jǐnzhāng",
    "english": "nervous; keyed up; intense",
    "pos": "adj"
  },
  {
    "id": 392,
    "chinese": "进入",
    "pinyin": "jìnrù",
    "english": "to enter; to join; to go into",
    "pos": "v"
  },
  {
    "id": 393,
    "chinese": "进行",
    "pinyin": "jìnxíng",
    "english": "(of a process etc) to proceed; to be in progress; to be underway",
    "pos": "v"
  },
  {
    "id": 394,
    "chinese": "禁止",
    "pinyin": "jìnzhǐ",
    "english": "to prohibit; to forbid; to ban",
    "pos": "v"
  },
  {
    "id": 395,
    "chinese": "精彩",
    "pinyin": "jīngcǎi",
    "english": "wonderful; marvelous; brilliant",
    "pos": "adj"
  },
  {
    "id": 396,
    "chinese": "经济",
    "pinyin": "jīngjì",
    "english": "economy; economic",
    "pos": "n"
  },
  {
    "id": 397,
    "chinese": "京剧",
    "pinyin": "jīngjù",
    "english": "Beijing opera; Peking opera",
    "pos": "n"
  },
  {
    "id": 398,
    "chinese": "经历",
    "pinyin": "jīnglì",
    "english": "to experience; to go through; experience (CL:段,次)",
    "pos": "v"
  },
  {
    "id": 399,
    "chinese": "经验",
    "pinyin": "jīngyàn",
    "english": "experience; to go through; to experience",
    "pos": "n"
  },
  {
    "id": 400,
    "chinese": "警察",
    "pinyin": "jǐngchá",
    "english": "police; police officer",
    "pos": "n"
  },
  {
    "id": 401,
    "chinese": "景点",
    "pinyin": "jǐngdiǎn",
    "english": "tourist attraction; scenic spot",
    "pos": "n"
  },
  {
    "id": 402,
    "chinese": "景区",
    "pinyin": "jǐngqū",
    "english": "scenic area",
    "pos": "n"
  },
  {
    "id": 403,
    "chinese": "景色",
    "pinyin": "jǐngsè",
    "english": "scenery; landscape; view",
    "pos": "n"
  },
  {
    "id": 404,
    "chinese": "竟然",
    "pinyin": "jìngrán",
    "english": "unexpectedly; to one's surprise; in spite of everything",
    "pos": "adv"
  },
  {
    "id": 405,
    "chinese": "竞争",
    "pinyin": "jìngzhēng",
    "english": "to compete; competition",
    "pos": "v"
  },
  {
    "id": 406,
    "chinese": "镜子",
    "pinyin": "jìngzi",
    "english": "mirror",
    "pos": "n"
  },
  {
    "id": 407,
    "chinese": "究竟",
    "pinyin": "jiūjìng",
    "english": "to go to the bottom of a matter; after all; when all is said and done",
    "pos": "adv"
  },
  {
    "id": 408,
    "chinese": "就是",
    "pinyin": "jiùshì",
    "english": "exactly; precisely; only",
    "pos": "part"
  },
  {
    "id": 409,
    "chinese": "举",
    "pinyin": "jǔ",
    "english": "to lift; to hold up; to cite",
    "pos": "v"
  },
  {
    "id": 410,
    "chinese": "举办",
    "pinyin": "jǔbàn",
    "english": "to conduct; to hold (an event)",
    "pos": "v"
  },
  {
    "id": 411,
    "chinese": "举例",
    "pinyin": "jǔlì",
    "english": "to give an example",
    "pos": "v"
  },
  {
    "id": 412,
    "chinese": "举行",
    "pinyin": "jǔxíng",
    "english": "to hold (a meeting, ceremony etc)",
    "pos": "v"
  },
  {
    "id": 413,
    "chinese": "聚",
    "pinyin": "jù",
    "english": "to assemble; to gather (transitive or intransitive); (chemistry) poly-",
    "pos": "v"
  },
  {
    "id": 414,
    "chinese": "聚餐",
    "pinyin": "jùcān",
    "english": "communal meal; formal dinner of club or group",
    "pos": "v"
  },
  {
    "id": 415,
    "chinese": "聚会",
    "pinyin": "jùhuì",
    "english": "party; gathering; to meet",
    "pos": "v"
  },
  {
    "id": 416,
    "chinese": "拒绝",
    "pinyin": "jùjué",
    "english": "to refuse; to decline; to reject",
    "pos": "v"
  },
  {
    "id": 417,
    "chinese": "距离",
    "pinyin": "jùlí",
    "english": "distance; to be apart from",
    "pos": "v"
  },
  {
    "id": 418,
    "chinese": "剧院",
    "pinyin": "jùyuàn",
    "english": "theater",
    "pos": "n"
  },
  {
    "id": 419,
    "chinese": "开玩笑",
    "pinyin": "kāi wánxiào",
    "english": "to play a joke; to make fun of; to joke",
    "pos": "n"
  },
  {
    "id": 420,
    "chinese": "看法",
    "pinyin": "kànfǎ",
    "english": "way of looking at a thing; view; opinion",
    "pos": "n"
  },
  {
    "id": 421,
    "chinese": "烤",
    "pinyin": "kǎo",
    "english": "to roast; to grill; to broil",
    "pos": "v"
  },
  {
    "id": 422,
    "chinese": "考虑",
    "pinyin": "kǎolǜ",
    "english": "to think over; to consider; consideration",
    "pos": "v"
  },
  {
    "id": 423,
    "chinese": "考生",
    "pinyin": "kǎoshēng",
    "english": "exam candidate; student whose name has been put forward for an exam",
    "pos": "n"
  },
  {
    "id": 424,
    "chinese": "棵",
    "pinyin": "kē",
    "english": "measure word for trees, plants, cabbages",
    "pos": "mw"
  },
  {
    "id": 425,
    "chinese": "科技",
    "pinyin": "kējì",
    "english": "science and technology",
    "pos": "n"
  },
  {
    "id": 426,
    "chinese": "科学",
    "pinyin": "kēxué",
    "english": "science; scientific knowledge; scientific",
    "pos": "n"
  },
  {
    "id": 427,
    "chinese": "咳",
    "pinyin": "ké",
    "english": "sound of sighing; (interjection expressing surprise, sorrow, regret, disappointment etc) oh; damn",
    "pos": "v"
  },
  {
    "id": 428,
    "chinese": "咳嗽",
    "pinyin": "késou",
    "english": "to cough",
    "pos": "v"
  },
  {
    "id": 429,
    "chinese": "可惜",
    "pinyin": "kěxī",
    "english": "it is a pity; what a pity; unfortunately",
    "pos": "adj"
  },
  {
    "id": 430,
    "chinese": "克",
    "pinyin": "kè",
    "english": "to be able to; to subdue; to restrain",
    "pos": "mw"
  },
  {
    "id": 431,
    "chinese": "课程",
    "pinyin": "kèchéng",
    "english": "course; academic program",
    "pos": "n"
  },
  {
    "id": 432,
    "chinese": "客气",
    "pinyin": "kèqi",
    "english": "polite; courteous; formal",
    "pos": "adj"
  },
  {
    "id": 433,
    "chinese": "课堂",
    "pinyin": "kètáng",
    "english": "classroom (CL:间); class session",
    "pos": "n"
  },
  {
    "id": 434,
    "chinese": "客厅",
    "pinyin": "kètīng",
    "english": "living room; sitting room",
    "pos": "n"
  },
  {
    "id": 435,
    "chinese": "肯定",
    "pinyin": "kěndìng",
    "english": "to be certain; to be positive; assuredly",
    "pos": "v"
  },
  {
    "id": 436,
    "chinese": "空",
    "pinyin": "kōng",
    "english": "empty; air; sky",
    "pos": "adj"
  },
  {
    "id": 437,
    "chinese": "空气",
    "pinyin": "kōngqì",
    "english": "air; atmosphere",
    "pos": "n"
  },
  {
    "id": 438,
    "chinese": "恐怕",
    "pinyin": "kǒngpà",
    "english": "fear; to dread; I'm afraid that...",
    "pos": "v"
  },
  {
    "id": 439,
    "chinese": "空",
    "pinyin": "kòng",
    "english": "empty; air; sky",
    "pos": "v"
  },
  {
    "id": 440,
    "chinese": "口语",
    "pinyin": "kǒuyǔ",
    "english": "colloquial speech; spoken language; vernacular language",
    "pos": "n"
  },
  {
    "id": 441,
    "chinese": "苦",
    "pinyin": "kǔ",
    "english": "bitter; hardship; pain",
    "pos": "adj"
  },
  {
    "id": 442,
    "chinese": "快餐",
    "pinyin": "kuàicān",
    "english": "fast food; snack; quick meal",
    "pos": "n"
  },
  {
    "id": 443,
    "chinese": "快递",
    "pinyin": "kuàidì",
    "english": "express delivery",
    "pos": "n"
  },
  {
    "id": 444,
    "chinese": "快速",
    "pinyin": "kuàisù",
    "english": "fast; high-speed; rapid",
    "pos": "adj"
  },
  {
    "id": 445,
    "chinese": "困",
    "pinyin": "kùn",
    "english": "to trap; to surround; hard-pressed",
    "pos": "adj"
  },
  {
    "id": 446,
    "chinese": "困难",
    "pinyin": "kùnnan",
    "english": "difficult; challenging; straitened circumstances",
    "pos": "adj"
  },
  {
    "id": 447,
    "chinese": "拉",
    "pinyin": "lā",
    "english": "to pull; to play (a bowed instrument); to drag",
    "pos": "v"
  },
  {
    "id": 448,
    "chinese": "垃圾",
    "pinyin": "lājī",
    "english": "trash; refuse; garbage",
    "pos": "n"
  },
  {
    "id": 449,
    "chinese": "辣",
    "pinyin": "là",
    "english": "hot; spicy; pungent",
    "pos": "adj"
  },
  {
    "id": 450,
    "chinese": "来不及",
    "pinyin": "láibují",
    "english": "there's not enough time (to do sth); it's too late",
    "pos": "v"
  },
  {
    "id": 451,
    "chinese": "来得及",
    "pinyin": "láidejí",
    "english": "to have enough time; can do it in time; can still make it",
    "pos": "v"
  },
  {
    "id": 452,
    "chinese": "懒",
    "pinyin": "lǎn",
    "english": "lazy",
    "pos": "adj"
  },
  {
    "id": 453,
    "chinese": "浪费",
    "pinyin": "làngfèi",
    "english": "to waste; to squander",
    "pos": "v"
  },
  {
    "id": 454,
    "chinese": "浪漫",
    "pinyin": "làngmàn",
    "english": "romantic",
    "pos": "adj"
  },
  {
    "id": 455,
    "chinese": "老虎",
    "pinyin": "lǎohǔ",
    "english": "tiger",
    "pos": "n"
  },
  {
    "id": 456,
    "chinese": "老家",
    "pinyin": "lǎojiā",
    "english": "native place; place of origin; home state or region",
    "pos": "n"
  },
  {
    "id": 457,
    "chinese": "老年",
    "pinyin": "lǎonián",
    "english": "elderly; old age; autumn of one's years",
    "pos": "n"
  },
  {
    "id": 458,
    "chinese": "老是",
    "pinyin": "lǎoshì",
    "english": "always",
    "pos": "adv"
  },
  {
    "id": 459,
    "chinese": "冷静",
    "pinyin": "lěngjìng",
    "english": "calm; cool-headed; dispassionate",
    "pos": "adj"
  },
  {
    "id": 460,
    "chinese": "理发",
    "pinyin": "lǐfà",
    "english": "to get a haircut; to have one's hair done; to cut (sb's) hair",
    "pos": "v"
  },
  {
    "id": 461,
    "chinese": "理解",
    "pinyin": "lǐjiě",
    "english": "to comprehend; to understand",
    "pos": "v"
  },
  {
    "id": 462,
    "chinese": "礼貌",
    "pinyin": "lǐmào",
    "english": "courtesy; politeness; manners",
    "pos": "n"
  },
  {
    "id": 463,
    "chinese": "理想",
    "pinyin": "lǐxiǎng",
    "english": "an ideal; a dream; ideal",
    "pos": "n"
  },
  {
    "id": 464,
    "chinese": "厉害",
    "pinyin": "lìhai",
    "english": "(used to describe sb or sth that makes a very strong impression, whether favorable or unfavorable) terrible; intense; severe",
    "pos": "adj"
  },
  {
    "id": 465,
    "chinese": "力气",
    "pinyin": "lìqi",
    "english": "physical strength",
    "pos": "n"
  },
  {
    "id": 466,
    "chinese": "例如",
    "pinyin": "lìrú",
    "english": "for example; for instance; such as",
    "pos": "v"
  },
  {
    "id": 467,
    "chinese": "例子",
    "pinyin": "lìzi",
    "english": "case; (for) instance; example",
    "pos": "n"
  },
  {
    "id": 468,
    "chinese": "俩",
    "pinyin": "liǎ",
    "english": "two (colloquial equivalent of 两个); both; some",
    "pos": "num"
  },
  {
    "id": 469,
    "chinese": "连",
    "pinyin": "lián",
    "english": "to link; to join; to connect",
    "pos": "prep"
  },
  {
    "id": 470,
    "chinese": "联系",
    "pinyin": "liánxì",
    "english": "to contact; to connect; relation",
    "pos": "v"
  },
  {
    "id": 471,
    "chinese": "凉",
    "pinyin": "liáng",
    "english": "cool; cold",
    "pos": "adj"
  },
  {
    "id": 472,
    "chinese": "量",
    "pinyin": "liáng",
    "english": "to measure",
    "pos": "v"
  },
  {
    "id": 473,
    "chinese": "两",
    "pinyin": "liǎng",
    "english": "two; both; some",
    "pos": "mw"
  },
  {
    "id": 474,
    "chinese": "亮",
    "pinyin": "liàng",
    "english": "bright; light; to shine",
    "pos": "adj"
  },
  {
    "id": 475,
    "chinese": "列",
    "pinyin": "liè",
    "english": "to arrange; to line up; file",
    "pos": "v"
  },
  {
    "id": 476,
    "chinese": "零下",
    "pinyin": "líng xià",
    "english": "below zero (esp. temperature)",
    "pos": "n"
  },
  {
    "id": 477,
    "chinese": "零花钱",
    "pinyin": "línghuāqián",
    "english": "pocket money; allowance",
    "pos": "n"
  },
  {
    "id": 478,
    "chinese": "零钱",
    "pinyin": "língqián",
    "english": "change (of money); small change; pocket money",
    "pos": "n"
  },
  {
    "id": 479,
    "chinese": "零食",
    "pinyin": "língshí",
    "english": "snack; nibbles",
    "pos": "n"
  },
  {
    "id": 480,
    "chinese": "另",
    "pinyin": "lìng",
    "english": "other; another; separate",
    "pos": "pron"
  },
  {
    "id": 481,
    "chinese": "另外",
    "pinyin": "lìngwài",
    "english": "additional; in addition; besides",
    "pos": "pron"
  },
  {
    "id": 482,
    "chinese": "留",
    "pinyin": "liú",
    "english": "to leave (a message etc); to retain; to stay",
    "pos": "v"
  },
  {
    "id": 483,
    "chinese": "流",
    "pinyin": "liú",
    "english": "to flow; to disseminate; to circulate or spread",
    "pos": "v"
  },
  {
    "id": 484,
    "chinese": "流利",
    "pinyin": "liúlì",
    "english": "fluent",
    "pos": "adj"
  },
  {
    "id": 485,
    "chinese": "留下",
    "pinyin": "liúxia",
    "english": "to leave behind; to stay behind; to remain",
    "pos": "v"
  },
  {
    "id": 486,
    "chinese": "流行",
    "pinyin": "liúxíng",
    "english": "(of a contagious disease etc) to spread; to propagate; (of a style of clothing, song etc) popular",
    "pos": "v"
  },
  {
    "id": 487,
    "chinese": "路过",
    "pinyin": "lùguò",
    "english": "to pass by or through",
    "pos": "v"
  },
  {
    "id": 488,
    "chinese": "旅馆",
    "pinyin": "lǚguǎn",
    "english": "hotel",
    "pos": "n"
  },
  {
    "id": 489,
    "chinese": "旅客",
    "pinyin": "lǚkè",
    "english": "traveler; tourist",
    "pos": "n"
  },
  {
    "id": 490,
    "chinese": "旅行",
    "pinyin": "lǚxíng",
    "english": "to travel; journey; trip",
    "pos": "v"
  },
  {
    "id": 491,
    "chinese": "律师",
    "pinyin": "lǜshī",
    "english": "lawyer",
    "pos": "n"
  },
  {
    "id": 492,
    "chinese": "乱",
    "pinyin": "luàn",
    "english": "in confusion or disorder; in a confused state of mind; disorder",
    "pos": "adj"
  },
  {
    "id": 493,
    "chinese": "落",
    "pinyin": "luò",
    "english": "to leave out; to be missing; to leave behind or forget to bring",
    "pos": "v"
  },
  {
    "id": 494,
    "chinese": "麻烦",
    "pinyin": "máfan",
    "english": "trouble; inconvenience; inconvenient",
    "pos": "adj"
  },
  {
    "id": 495,
    "chinese": "馒头",
    "pinyin": "mántou",
    "english": "steamed bun",
    "pos": "n"
  },
  {
    "id": 496,
    "chinese": "满",
    "pinyin": "mǎn",
    "english": "to fill; full; filled",
    "pos": "adj"
  },
  {
    "id": 497,
    "chinese": "毛巾",
    "pinyin": "máojīn",
    "english": "towel",
    "pos": "n"
  },
  {
    "id": 498,
    "chinese": "毛衣",
    "pinyin": "máoyī",
    "english": "(wool) sweater",
    "pos": "n"
  },
  {
    "id": 499,
    "chinese": "帽子",
    "pinyin": "màozi",
    "english": "hat; cap; (fig.) label",
    "pos": "n"
  },
  {
    "id": 500,
    "chinese": "美",
    "pinyin": "měi",
    "english": "beautiful; very satisfactory; good",
    "pos": "adj"
  },
  {
    "id": 501,
    "chinese": "美好",
    "pinyin": "měihǎo",
    "english": "beautiful; fine",
    "pos": "adj"
  },
  {
    "id": 502,
    "chinese": "美景",
    "pinyin": "měijǐng",
    "english": "beautiful scenery",
    "pos": "n"
  },
  {
    "id": 503,
    "chinese": "美丽",
    "pinyin": "měilì",
    "english": "beautiful",
    "pos": "adj"
  },
  {
    "id": 504,
    "chinese": "美食",
    "pinyin": "měishí",
    "english": "culinary delicacy; fine food; gourmet food",
    "pos": "n"
  },
  {
    "id": 505,
    "chinese": "梦",
    "pinyin": "mèng",
    "english": "dream (CL:场); (bound form) to dream",
    "pos": "n"
  },
  {
    "id": 506,
    "chinese": "梦想",
    "pinyin": "mèngxiǎng",
    "english": "(fig.) to dream of; dream",
    "pos": "v"
  },
  {
    "id": 507,
    "chinese": "密码",
    "pinyin": "mìmǎ",
    "english": "cipher; secret code; password",
    "pos": "n"
  },
  {
    "id": 508,
    "chinese": "免费",
    "pinyin": "miǎnfèi",
    "english": "free (of charge)",
    "pos": "v"
  },
  {
    "id": 509,
    "chinese": "面对",
    "pinyin": "miànduì",
    "english": "to face; to confront",
    "pos": "v"
  },
  {
    "id": 510,
    "chinese": "面试",
    "pinyin": "miànshì",
    "english": "to be interviewed (as a candidate); interview",
    "pos": "v"
  },
  {
    "id": 511,
    "chinese": "秒",
    "pinyin": "miǎo",
    "english": "second (unit of time); arc second (angular measurement unit); (coll.) instantly",
    "pos": "mw"
  },
  {
    "id": 512,
    "chinese": "民族",
    "pinyin": "mínzú",
    "english": "nationality; ethnic group",
    "pos": "n"
  },
  {
    "id": 513,
    "chinese": "末",
    "pinyin": "mò",
    "english": "tip; end; final stage",
    "pos": "n"
  },
  {
    "id": 514,
    "chinese": "母女",
    "pinyin": "mǔnǚ",
    "english": "mother and daughter; mother-daughter",
    "pos": "n"
  },
  {
    "id": 515,
    "chinese": "母亲",
    "pinyin": "mǔqīn",
    "english": "mother",
    "pos": "n"
  },
  {
    "id": 516,
    "chinese": "母子",
    "pinyin": "mǔzǐ",
    "english": "mother and child; parent and subsidiary (companies); principal and interest",
    "pos": "n"
  },
  {
    "id": 517,
    "chinese": "目标",
    "pinyin": "mùbiāo",
    "english": "target; goal; objective",
    "pos": "n"
  },
  {
    "id": 518,
    "chinese": "目的",
    "pinyin": "mùdì",
    "english": "purpose; aim; goal",
    "pos": "n"
  },
  {
    "id": 519,
    "chinese": "目的地",
    "pinyin": "mùdìdì",
    "english": "destination (location)",
    "pos": "n"
  },
  {
    "id": 520,
    "chinese": "目前",
    "pinyin": "mùqián",
    "english": "at the present time; currently",
    "pos": "n"
  },
  {
    "id": 521,
    "chinese": "耐心",
    "pinyin": "nàixīn",
    "english": "to be patient; patience",
    "pos": "adj"
  },
  {
    "id": 522,
    "chinese": "南部",
    "pinyin": "nánbù",
    "english": "southern part",
    "pos": "n"
  },
  {
    "id": 523,
    "chinese": "难道",
    "pinyin": "nándào",
    "english": "don't tell me ...; could it be that...?",
    "pos": "adv"
  },
  {
    "id": 524,
    "chinese": "男士",
    "pinyin": "nánshì",
    "english": "man; gentleman",
    "pos": "n"
  },
  {
    "id": 525,
    "chinese": "难受",
    "pinyin": "nánshòu",
    "english": "to feel unwell; to suffer pain; to be difficult to bear",
    "pos": "adj"
  },
  {
    "id": 526,
    "chinese": "难忘",
    "pinyin": "nánwàng",
    "english": "unforgettable",
    "pos": "v"
  },
  {
    "id": 527,
    "chinese": "男性",
    "pinyin": "nánxìng",
    "english": "the male sex; a male",
    "pos": "n"
  },
  {
    "id": 528,
    "chinese": "内",
    "pinyin": "nèi",
    "english": "inside; inner; internal",
    "pos": "n"
  },
  {
    "id": 529,
    "chinese": "内容",
    "pinyin": "nèiróng",
    "english": "content; substance; details",
    "pos": "n"
  },
  {
    "id": 530,
    "chinese": "内心",
    "pinyin": "nèixīn",
    "english": "heart; innermost being; (math.) incenter",
    "pos": "n"
  },
  {
    "id": 531,
    "chinese": "能否",
    "pinyin": "néng fǒu",
    "english": "whether or not; can it or can't it; is it possible?",
    "pos": "n"
  },
  {
    "id": 532,
    "chinese": "能够",
    "pinyin": "nénggòu",
    "english": "to be capable of; to be able to; can",
    "pos": "v"
  },
  {
    "id": 533,
    "chinese": "能力",
    "pinyin": "nénglì",
    "english": "capability; ability",
    "pos": "n"
  },
  {
    "id": 534,
    "chinese": "嗯",
    "pinyin": "ǹg",
    "english": "(a groaning sound)",
    "pos": "interj"
  },
  {
    "id": 535,
    "chinese": "年底",
    "pinyin": "niándǐ",
    "english": "the end of the year; year-end",
    "pos": "n"
  },
  {
    "id": 536,
    "chinese": "年龄",
    "pinyin": "niánlíng",
    "english": "(a person's) age",
    "pos": "n"
  },
  {
    "id": 537,
    "chinese": "农村",
    "pinyin": "nóngcūn",
    "english": "rural area; village",
    "pos": "n"
  },
  {
    "id": 538,
    "chinese": "弄",
    "pinyin": "nòng",
    "english": "lane; alley",
    "pos": "v"
  },
  {
    "id": 539,
    "chinese": "女性",
    "pinyin": "nǚxìng",
    "english": "woman; the female sex",
    "pos": "n"
  },
  {
    "id": 540,
    "chinese": "暖和",
    "pinyin": "nuǎnhuo",
    "english": "warm; nice and warm",
    "pos": "adj"
  },
  {
    "id": 541,
    "chinese": "偶尔",
    "pinyin": "ǒu’ěr",
    "english": "occasionally; once in a while; sometimes",
    "pos": "adv"
  },
  {
    "id": 542,
    "chinese": "拍",
    "pinyin": "pāi",
    "english": "to pat; to clap; to slap",
    "pos": "v"
  },
  {
    "id": 543,
    "chinese": "排",
    "pinyin": "pái",
    "english": "to arrange in order; to line up; to exclude",
    "pos": "v"
  },
  {
    "id": 544,
    "chinese": "牌",
    "pinyin": "pái",
    "english": "signboard; plaque; plate",
    "pos": "n"
  },
  {
    "id": 545,
    "chinese": "排队",
    "pinyin": "páiduì",
    "english": "to line up",
    "pos": "v"
  },
  {
    "id": 546,
    "chinese": "排球",
    "pinyin": "páiqiú",
    "english": "volleyball",
    "pos": "n"
  },
  {
    "id": 547,
    "chinese": "牌子",
    "pinyin": "páizi",
    "english": "sign; trademark; brand",
    "pos": "n"
  },
  {
    "id": 548,
    "chinese": "判断",
    "pinyin": "pànduàn",
    "english": "to judge; to determine; judgment",
    "pos": "v"
  },
  {
    "id": 549,
    "chinese": "陪",
    "pinyin": "péi",
    "english": "to accompany; to keep sb company; to assist",
    "pos": "v"
  },
  {
    "id": 550,
    "chinese": "批评",
    "pinyin": "pīpíng",
    "english": "to criticize; criticism",
    "pos": "v"
  },
  {
    "id": 551,
    "chinese": "皮肤",
    "pinyin": "pífū",
    "english": "skin",
    "pos": "n"
  },
  {
    "id": 552,
    "chinese": "脾气",
    "pinyin": "píqi",
    "english": "character; temperament; disposition",
    "pos": "n"
  },
  {
    "id": 553,
    "chinese": "皮鞋",
    "pinyin": "píxié",
    "english": "leather shoes",
    "pos": "n"
  },
  {
    "id": 554,
    "chinese": "篇",
    "pinyin": "piān",
    "english": "sheet; piece of writing; bound set of bamboo slips used for record keeping (old)",
    "pos": "n"
  },
  {
    "id": 555,
    "chinese": "片",
    "pinyin": "piàn",
    "english": "disk; sheet",
    "pos": "n"
  },
  {
    "id": 556,
    "chinese": "乒乓球",
    "pinyin": "pīngpāngqiú",
    "english": "table tennis; ping-pong; table tennis ball",
    "pos": "n"
  },
  {
    "id": 557,
    "chinese": "平常",
    "pinyin": "píngcháng",
    "english": "ordinary; common; usually",
    "pos": "adj"
  },
  {
    "id": 558,
    "chinese": "破",
    "pinyin": "pò",
    "english": "broken; damaged; worn out",
    "pos": "v"
  },
  {
    "id": 559,
    "chinese": "葡萄",
    "pinyin": "pútao",
    "english": "grape",
    "pos": "n"
  },
  {
    "id": 560,
    "chinese": "葡萄酒",
    "pinyin": "pútaojiǔ",
    "english": "(grape) wine",
    "pos": "n"
  },
  {
    "id": 561,
    "chinese": "普遍",
    "pinyin": "pǔbiàn",
    "english": "universal; general; widespread",
    "pos": "adj"
  },
  {
    "id": 562,
    "chinese": "普通",
    "pinyin": "pǔtōng",
    "english": "common; ordinary; general",
    "pos": "adj"
  },
  {
    "id": 563,
    "chinese": "普通话",
    "pinyin": "pǔtōnghuà",
    "english": "Mandarin (common language); Putonghua (common speech of the Chinese language); ordinary speech",
    "pos": "n"
  },
  {
    "id": 564,
    "chinese": "期",
    "pinyin": "qī",
    "english": "period of time; stage; scheduled time",
    "pos": "n"
  },
  {
    "id": 565,
    "chinese": "期末",
    "pinyin": "qīmò",
    "english": "the end of a term or semester (in school)",
    "pos": "n"
  },
  {
    "id": 566,
    "chinese": "期中",
    "pinyin": "qīzhōng",
    "english": "interim; midterm",
    "pos": "n"
  },
  {
    "id": 567,
    "chinese": "其次",
    "pinyin": "qícì",
    "english": "next; secondly",
    "pos": "pron"
  },
  {
    "id": 568,
    "chinese": "其中",
    "pinyin": "qízhōng",
    "english": "among; in; included among these",
    "pos": "n"
  },
  {
    "id": 569,
    "chinese": "起到",
    "pinyin": "qǐdào",
    "english": "(in an expression of the form 起到[qi3 dao4] + … + 作用[zuo4 yong4]) to have (a (motivating etc) effect); to play (a (stabilizing etc) role)",
    "pos": "v"
  },
  {
    "id": 570,
    "chinese": "气",
    "pinyin": "qì",
    "english": "gas; air; smell",
    "pos": "n"
  },
  {
    "id": 571,
    "chinese": "气候",
    "pinyin": "qìhòu",
    "english": "(meteorology) climate; (fig.) climate; prevailing conditions (in human affairs)",
    "pos": "n"
  },
  {
    "id": 572,
    "chinese": "汽水",
    "pinyin": "qìshuǐ",
    "english": "soda pop; carbonated soft drink",
    "pos": "n"
  },
  {
    "id": 573,
    "chinese": "气温",
    "pinyin": "qìwēn",
    "english": "air temperature",
    "pos": "n"
  },
  {
    "id": 574,
    "chinese": "千克",
    "pinyin": "qiānkè",
    "english": "kilogram",
    "pos": "mw"
  },
  {
    "id": 575,
    "chinese": "千万",
    "pinyin": "qiānwàn",
    "english": "ten million; countless; many",
    "pos": "adv"
  },
  {
    "id": 576,
    "chinese": "签证",
    "pinyin": "qiānzhèng",
    "english": "visa; to issue a visa",
    "pos": "v"
  },
  {
    "id": 577,
    "chinese": "前方",
    "pinyin": "qiánfāng",
    "english": "ahead; the front",
    "pos": "n"
  },
  {
    "id": 578,
    "chinese": "前后",
    "pinyin": "qiánhòu",
    "english": "around; from beginning to end; all around",
    "pos": "n"
  },
  {
    "id": 579,
    "chinese": "强",
    "pinyin": "qiáng",
    "english": "stubborn; unyielding",
    "pos": "adj"
  },
  {
    "id": 580,
    "chinese": "敲",
    "pinyin": "qiāo",
    "english": "to hit; to strike; to tap",
    "pos": "v"
  },
  {
    "id": 581,
    "chinese": "桥",
    "pinyin": "qiáo",
    "english": "bridge",
    "pos": "n"
  },
  {
    "id": 582,
    "chinese": "巧",
    "pinyin": "qiǎo",
    "english": "opportunely; coincidentally; as it happens",
    "pos": "adj"
  },
  {
    "id": 583,
    "chinese": "巧克力",
    "pinyin": "qiǎokèlì",
    "english": "(loanword) chocolate",
    "pos": "n"
  },
  {
    "id": 584,
    "chinese": "亲戚",
    "pinyin": "qīnqi",
    "english": "a relative (i.e. family relation)",
    "pos": "n"
  },
  {
    "id": 585,
    "chinese": "琴",
    "pinyin": "qín",
    "english": "guqin 古琴[gu3 qin2] (a type of zither); musical instrument in general",
    "pos": "n"
  },
  {
    "id": 586,
    "chinese": "轻",
    "pinyin": "qīng",
    "english": "light; easy; gentle",
    "pos": "adj"
  },
  {
    "id": 587,
    "chinese": "青年",
    "pinyin": "qīngnián",
    "english": "youth; youthful years; young person",
    "pos": "n"
  },
  {
    "id": 588,
    "chinese": "轻松",
    "pinyin": "qīngsōng",
    "english": "light; gentle; relaxed",
    "pos": "adj"
  },
  {
    "id": 589,
    "chinese": "情况",
    "pinyin": "qíngkuàng",
    "english": "circumstances; state of affairs; situation",
    "pos": "n"
  },
  {
    "id": 590,
    "chinese": "庆祝",
    "pinyin": "qìngzhù",
    "english": "to celebrate",
    "pos": "v"
  },
  {
    "id": 591,
    "chinese": "球队",
    "pinyin": "qiúduì",
    "english": "sports team (basketball, soccer, football etc)",
    "pos": "n"
  },
  {
    "id": 592,
    "chinese": "球迷",
    "pinyin": "qiúmí",
    "english": "fan (ball sports)",
    "pos": "n"
  },
  {
    "id": 593,
    "chinese": "区",
    "pinyin": "qū",
    "english": "area; region; district",
    "pos": "n"
  },
  {
    "id": 594,
    "chinese": "区别",
    "pinyin": "qūbié",
    "english": "difference; to distinguish; to discriminate",
    "pos": "v"
  },
  {
    "id": 595,
    "chinese": "取",
    "pinyin": "qǔ",
    "english": "to take; to get; to choose",
    "pos": "v"
  },
  {
    "id": 596,
    "chinese": "取得",
    "pinyin": "qǔdé",
    "english": "to acquire; to get; to obtain",
    "pos": "v"
  },
  {
    "id": 597,
    "chinese": "取消",
    "pinyin": "qǔxiāo",
    "english": "to cancel; to call off; to revoke",
    "pos": "v"
  },
  {
    "id": 598,
    "chinese": "全",
    "pinyin": "quán",
    "english": "all; whole; entire",
    "pos": "adj"
  },
  {
    "id": 599,
    "chinese": "全部",
    "pinyin": "quánbù",
    "english": "whole; all",
    "pos": "n"
  },
  {
    "id": 600,
    "chinese": "全都",
    "pinyin": "quándōu",
    "english": "all; without exception",
    "pos": "adv"
  },
  {
    "id": 601,
    "chinese": "全球",
    "pinyin": "quánqiú",
    "english": "the whole world; worldwide; global",
    "pos": "n"
  },
  {
    "id": 602,
    "chinese": "全身",
    "pinyin": "quánshēn",
    "english": "the whole body; (typography) em",
    "pos": "n"
  },
  {
    "id": 603,
    "chinese": "缺",
    "pinyin": "quē",
    "english": "deficiency; lack; scarce",
    "pos": "v"
  },
  {
    "id": 604,
    "chinese": "缺点",
    "pinyin": "quēdiǎn",
    "english": "weak point; fault; shortcoming",
    "pos": "n"
  },
  {
    "id": 605,
    "chinese": "缺少",
    "pinyin": "quēshǎo",
    "english": "lack; shortage of; shortfall",
    "pos": "v"
  },
  {
    "id": 606,
    "chinese": "却",
    "pinyin": "què",
    "english": "but; yet; however; nevertheless",
    "pos": "adv"
  },
  {
    "id": 607,
    "chinese": "确实",
    "pinyin": "quèshí",
    "english": "indeed; really; reliable",
    "pos": "adv"
  },
  {
    "id": 608,
    "chinese": "然而",
    "pinyin": "rán’ér",
    "english": "however; but; yet",
    "pos": "conj"
  },
  {
    "id": 609,
    "chinese": "热闹",
    "pinyin": "rènao",
    "english": "bustling with noise and excitement; lively",
    "pos": "adj"
  },
  {
    "id": 610,
    "chinese": "人生",
    "pinyin": "rénshēng",
    "english": "life (one's time on earth)",
    "pos": "n"
  },
  {
    "id": 611,
    "chinese": "人数",
    "pinyin": "rénshù",
    "english": "number of people",
    "pos": "n"
  },
  {
    "id": 612,
    "chinese": "人员",
    "pinyin": "rényuán",
    "english": "staff; crew; personnel",
    "pos": "n"
  },
  {
    "id": 613,
    "chinese": "任何",
    "pinyin": "rènhé",
    "english": "any; whatever; whichever",
    "pos": "pron"
  },
  {
    "id": 614,
    "chinese": "任务",
    "pinyin": "rènwu",
    "english": "mission; assignment; task",
    "pos": "n"
  },
  {
    "id": 615,
    "chinese": "扔",
    "pinyin": "rēng",
    "english": "to throw; to throw away",
    "pos": "v"
  },
  {
    "id": 616,
    "chinese": "仍",
    "pinyin": "réng",
    "english": "still; yet; to remain",
    "pos": "adv"
  },
  {
    "id": 617,
    "chinese": "仍然",
    "pinyin": "réngrán",
    "english": "still; as before; yet",
    "pos": "adv"
  },
  {
    "id": 618,
    "chinese": "日常",
    "pinyin": "rìcháng",
    "english": "day-to-day; daily; everyday",
    "pos": "adj"
  },
  {
    "id": 619,
    "chinese": "日记",
    "pinyin": "rìjì",
    "english": "diary",
    "pos": "n"
  },
  {
    "id": 620,
    "chinese": "日期",
    "pinyin": "rìqī",
    "english": "date",
    "pos": "n"
  },
  {
    "id": 621,
    "chinese": "日子",
    "pinyin": "rìzi",
    "english": "day; a (calendar) date; days of one's life",
    "pos": "n"
  },
  {
    "id": 622,
    "chinese": "入",
    "pinyin": "rù",
    "english": "to enter; to go into; to join",
    "pos": "v"
  },
  {
    "id": 623,
    "chinese": "入口",
    "pinyin": "rùkǒu",
    "english": "entrance; to import",
    "pos": "n"
  },
  {
    "id": 624,
    "chinese": "入学",
    "pinyin": "rùxué",
    "english": "to enter a school or college; to go to school for the first time as a child",
    "pos": "v"
  },
  {
    "id": 625,
    "chinese": "入住",
    "pinyin": "rùzhù",
    "english": "to check in (at a hotel etc); to move into (a house)",
    "pos": "v"
  },
  {
    "id": 626,
    "chinese": "散步",
    "pinyin": "sànbù",
    "english": "to take a walk; to go for a walk",
    "pos": "v"
  },
  {
    "id": 627,
    "chinese": "扫码",
    "pinyin": "sǎomǎ",
    "english": "to scan a QR code or barcode",
    "pos": "v"
  },
  {
    "id": 628,
    "chinese": "森林",
    "pinyin": "sēnlín",
    "english": "forest",
    "pos": "n"
  },
  {
    "id": 629,
    "chinese": "商量",
    "pinyin": "shāngliang",
    "english": "to consult; to talk over; to discuss",
    "pos": "v"
  },
  {
    "id": 630,
    "chinese": "商品",
    "pinyin": "shāngpǐn",
    "english": "commodity; goods; merchandise",
    "pos": "n"
  },
  {
    "id": 631,
    "chinese": "伤心",
    "pinyin": "shāngxīn",
    "english": "to grieve; to be broken-hearted; to feel deeply hurt",
    "pos": "adj"
  },
  {
    "id": 632,
    "chinese": "上门",
    "pinyin": "shàngmén",
    "english": "to drop in; to visit; to lock a door",
    "pos": "v"
  },
  {
    "id": 633,
    "chinese": "稍",
    "pinyin": "shāo",
    "english": "somewhat; a little",
    "pos": "adv"
  },
  {
    "id": 634,
    "chinese": "稍微",
    "pinyin": "shāowēi",
    "english": "a little bit",
    "pos": "adv"
  },
  {
    "id": 635,
    "chinese": "少见",
    "pinyin": "shǎojiàn",
    "english": "rare; seldom seen; (formal) it's a rare pleasure to see you",
    "pos": "adj"
  },
  {
    "id": 636,
    "chinese": "少量",
    "pinyin": "shǎoliàng",
    "english": "a smidgen; a little bit; a few",
    "pos": "adj"
  },
  {
    "id": 637,
    "chinese": "少数",
    "pinyin": "shǎoshù",
    "english": "small number; few; minority",
    "pos": "n"
  },
  {
    "id": 638,
    "chinese": "少年",
    "pinyin": "shàonián",
    "english": "early youth; youngster; (literary) youth",
    "pos": "n"
  },
  {
    "id": 639,
    "chinese": "社会",
    "pinyin": "shèhuì",
    "english": "society",
    "pos": "n"
  },
  {
    "id": 640,
    "chinese": "摄氏度",
    "pinyin": "shèshìdù",
    "english": "degrees Celsius",
    "pos": "mw"
  },
  {
    "id": 641,
    "chinese": "身",
    "pinyin": "shēn",
    "english": "body; life; oneself",
    "pos": "n"
  },
  {
    "id": 642,
    "chinese": "深",
    "pinyin": "shēn",
    "english": "deep; profound; dark (color)",
    "pos": "adj"
  },
  {
    "id": 643,
    "chinese": "身份证",
    "pinyin": "shēnfènzhèng",
    "english": "identity card; ID",
    "pos": "n"
  },
  {
    "id": 644,
    "chinese": "申请",
    "pinyin": "shēnqǐng",
    "english": "to apply for sth; application form (CL:份)",
    "pos": "v"
  },
  {
    "id": 645,
    "chinese": "甚至",
    "pinyin": "shènzhì",
    "english": "even; so much so that",
    "pos": "conj"
  },
  {
    "id": 646,
    "chinese": "生",
    "pinyin": "shēng",
    "english": "to grow; to give birth; to produce",
    "pos": "v"
  },
  {
    "id": 647,
    "chinese": "生",
    "pinyin": "shēng",
    "english": "to grow; to give birth; to produce",
    "pos": "adj"
  },
  {
    "id": 648,
    "chinese": "生命",
    "pinyin": "shēngmìng",
    "english": "life (as the characteristic of living beings); living being; creature (CL:条)",
    "pos": "n"
  },
  {
    "id": 649,
    "chinese": "生意",
    "pinyin": "shēngyi",
    "english": "life force; vitality",
    "pos": "n"
  },
  {
    "id": 650,
    "chinese": "省",
    "pinyin": "shěng",
    "english": "to save; to economize; to be frugal",
    "pos": "n"
  },
  {
    "id": 651,
    "chinese": "剩",
    "pinyin": "shèng",
    "english": "to remain; to be left; to have as remainder",
    "pos": "v"
  },
  {
    "id": 652,
    "chinese": "失败",
    "pinyin": "shībài",
    "english": "to be defeated; to lose; to fail (e.g. experiments)",
    "pos": "v"
  },
  {
    "id": 653,
    "chinese": "师傅",
    "pinyin": "shīfu",
    "english": "master; qualified worker; respectful form of address for older men",
    "pos": "n"
  },
  {
    "id": 654,
    "chinese": "失去",
    "pinyin": "shīqù",
    "english": "to lose",
    "pos": "v"
  },
  {
    "id": 655,
    "chinese": "师生",
    "pinyin": "shīshēng",
    "english": "teachers and students",
    "pos": "n"
  },
  {
    "id": 656,
    "chinese": "失望",
    "pinyin": "shīwàng",
    "english": "disappointed; to lose hope; to despair",
    "pos": "v"
  },
  {
    "id": 657,
    "chinese": "十分",
    "pinyin": "shífēn",
    "english": "very; completely; utterly",
    "pos": "adv"
  },
  {
    "id": 658,
    "chinese": "实际",
    "pinyin": "shíjì",
    "english": "reality; practice; practical",
    "pos": "n"
  },
  {
    "id": 659,
    "chinese": "时间表",
    "pinyin": "shíjiānbiǎo",
    "english": "schedule; timetable",
    "pos": "n"
  },
  {
    "id": 660,
    "chinese": "实际上",
    "pinyin": "shíjìshàng",
    "english": "in fact; in reality; as a matter of fact",
    "pos": "adv"
  },
  {
    "id": 661,
    "chinese": "食品",
    "pinyin": "shípǐn",
    "english": "foodstuff; food; provisions",
    "pos": "n"
  },
  {
    "id": 662,
    "chinese": "食堂",
    "pinyin": "shítáng",
    "english": "dining hall; cafeteria",
    "pos": "n"
  },
  {
    "id": 663,
    "chinese": "食物",
    "pinyin": "shíwù",
    "english": "food",
    "pos": "n"
  },
  {
    "id": 664,
    "chinese": "实在",
    "pinyin": "shízài",
    "english": "really; actually; indeed",
    "pos": "adj"
  },
  {
    "id": 665,
    "chinese": "十字路口",
    "pinyin": "shízì lùkǒu",
    "english": "crossroads; intersection",
    "pos": "n"
  },
  {
    "id": 666,
    "chinese": "使",
    "pinyin": "shǐ",
    "english": "to make; to cause; to enable",
    "pos": "v"
  },
  {
    "id": 667,
    "chinese": "使馆",
    "pinyin": "shǐguǎn",
    "english": "consulate; diplomatic mission",
    "pos": "n"
  },
  {
    "id": 668,
    "chinese": "使用",
    "pinyin": "shǐyòng",
    "english": "to use; to employ; to apply",
    "pos": "v"
  },
  {
    "id": 669,
    "chinese": "市场",
    "pinyin": "shìchǎng",
    "english": "marketplace; market; bazaar",
    "pos": "n"
  },
  {
    "id": 670,
    "chinese": "是否",
    "pinyin": "shìfǒu",
    "english": "whether (or not); if; is or isn't",
    "pos": "adv"
  },
  {
    "id": 671,
    "chinese": "适合",
    "pinyin": "shìhé",
    "english": "to fit; to suit",
    "pos": "v"
  },
  {
    "id": 672,
    "chinese": "世纪",
    "pinyin": "shìjì",
    "english": "century",
    "pos": "n"
  },
  {
    "id": 673,
    "chinese": "视频",
    "pinyin": "shìpín",
    "english": "video",
    "pos": "n"
  },
  {
    "id": 674,
    "chinese": "市区",
    "pinyin": "shìqū",
    "english": "urban district; downtown; city center",
    "pos": "n"
  },
  {
    "id": 675,
    "chinese": "试题",
    "pinyin": "shìtí",
    "english": "exam question; test topic",
    "pos": "n"
  },
  {
    "id": 676,
    "chinese": "适应",
    "pinyin": "shìyìng",
    "english": "to adapt; to fit; to suit",
    "pos": "v"
  },
  {
    "id": 677,
    "chinese": "收费",
    "pinyin": "shōufèi",
    "english": "to charge a fee",
    "pos": "v"
  },
  {
    "id": 678,
    "chinese": "收入",
    "pinyin": "shōurù",
    "english": "to take in; income; revenue",
    "pos": "v"
  },
  {
    "id": 679,
    "chinese": "收拾",
    "pinyin": "shōushi",
    "english": "to put in order; to tidy up; to pack",
    "pos": "v"
  },
  {
    "id": 680,
    "chinese": "收听",
    "pinyin": "shōutīng",
    "english": "to listen to (a radio broadcast)",
    "pos": "v"
  },
  {
    "id": 681,
    "chinese": "首",
    "pinyin": "shǒu",
    "english": "head; chief; first (occasion, thing etc)",
    "pos": "mw"
  },
  {
    "id": 682,
    "chinese": "首都",
    "pinyin": "shǒudū",
    "english": "capital (city)",
    "pos": "n"
  },
  {
    "id": 683,
    "chinese": "首先",
    "pinyin": "shǒuxiān",
    "english": "first (of all); in the first place",
    "pos": "adv"
  },
  {
    "id": 684,
    "chinese": "受不了",
    "pinyin": "shòubuliǎo",
    "english": "unbearable; unable to endure; can't stand",
    "pos": "v"
  },
  {
    "id": 685,
    "chinese": "售票员",
    "pinyin": "shòupiàoyuán",
    "english": "ticket seller",
    "pos": "n"
  },
  {
    "id": 686,
    "chinese": "受伤",
    "pinyin": "shòushāng",
    "english": "to sustain injuries; wounded (in an accident etc); harmed",
    "pos": "v"
  },
  {
    "id": 687,
    "chinese": "输",
    "pinyin": "shū",
    "english": "to lose; to be beaten; (bound form) to transport",
    "pos": "v"
  },
  {
    "id": 688,
    "chinese": "熟",
    "pinyin": "shú/shóu",
    "english": "ripe; mature; thoroughly cooked",
    "pos": "adj"
  },
  {
    "id": 689,
    "chinese": "熟悉",
    "pinyin": "shúxi",
    "english": "to be familiar with; to know well",
    "pos": "v"
  },
  {
    "id": 690,
    "chinese": "暑假",
    "pinyin": "shǔjià",
    "english": "summer vacation",
    "pos": "n"
  },
  {
    "id": 691,
    "chinese": "数",
    "pinyin": "shù",
    "english": "to count; to count as; to regard as",
    "pos": "n"
  },
  {
    "id": 692,
    "chinese": "数量",
    "pinyin": "shùliàng",
    "english": "amount; quantity; quantitative",
    "pos": "n"
  },
  {
    "id": 693,
    "chinese": "树林",
    "pinyin": "shùlín",
    "english": "woods; grove; forest",
    "pos": "n"
  },
  {
    "id": 694,
    "chinese": "数字",
    "pinyin": "shùzì",
    "english": "numeral; digit; number",
    "pos": "n"
  },
  {
    "id": 695,
    "chinese": "帅",
    "pinyin": "shuài",
    "english": "(bound form) commander-in-chief; (bound form) to lead; to command",
    "pos": "adj"
  },
  {
    "id": 696,
    "chinese": "顺便",
    "pinyin": "shùnbiàn",
    "english": "conveniently; in passing; without much extra effort",
    "pos": "adv"
  },
  {
    "id": 697,
    "chinese": "顺利",
    "pinyin": "shùnlì",
    "english": "smoothly; without a hitch",
    "pos": "adj"
  },
  {
    "id": 698,
    "chinese": "顺序",
    "pinyin": "shùnxù",
    "english": "sequence; order",
    "pos": "n"
  },
  {
    "id": 699,
    "chinese": "说法",
    "pinyin": "shuōfǎ",
    "english": "to expound Buddhist teachings",
    "pos": "n"
  },
  {
    "id": 700,
    "chinese": "说明",
    "pinyin": "shuōmíng",
    "english": "to explain; to illustrate; to indicate",
    "pos": "v"
  },
  {
    "id": 701,
    "chinese": "说明书",
    "pinyin": "shuōmíngshū",
    "english": "(technical) manual; (book of) directions; synopsis (of a play or film)",
    "pos": "n"
  },
  {
    "id": 702,
    "chinese": "硕士",
    "pinyin": "shuòshì",
    "english": "master's degree; person who has a master's degree; learned person",
    "pos": "n"
  },
  {
    "id": 703,
    "chinese": "死",
    "pinyin": "sǐ",
    "english": "to die; impassable; uncrossable",
    "pos": "v"
  },
  {
    "id": 704,
    "chinese": "速度",
    "pinyin": "sùdù",
    "english": "speed; rate; velocity",
    "pos": "n"
  },
  {
    "id": 705,
    "chinese": "塑料",
    "pinyin": "sùliào",
    "english": "plastic; plastics (general term for synthetic polymer materials)",
    "pos": "n"
  },
  {
    "id": 706,
    "chinese": "酸",
    "pinyin": "suān",
    "english": "sour; tart; sick at heart",
    "pos": "adj"
  },
  {
    "id": 707,
    "chinese": "酸奶",
    "pinyin": "suānnǎi",
    "english": "yogurt",
    "pos": "n"
  },
  {
    "id": 708,
    "chinese": "算",
    "pinyin": "suàn",
    "english": "to regard as; to figure; to calculate",
    "pos": "v"
  },
  {
    "id": 709,
    "chinese": "随便",
    "pinyin": "suíbiàn",
    "english": "as one wishes; as one pleases; at random",
    "pos": "v"
  },
  {
    "id": 710,
    "chinese": "随着",
    "pinyin": "suízhe",
    "english": "along with; in the wake of; following",
    "pos": "prep"
  },
  {
    "id": 711,
    "chinese": "孙女",
    "pinyin": "sūnnǚ",
    "english": "son's daughter; granddaughter",
    "pos": "n"
  },
  {
    "id": 712,
    "chinese": "孙子",
    "pinyin": "sūnzi",
    "english": "grandson; son's son",
    "pos": "n"
  },
  {
    "id": 713,
    "chinese": "所有",
    "pinyin": "suǒyǒu",
    "english": "all; to have; to possess",
    "pos": "adj"
  },
  {
    "id": 714,
    "chinese": "台",
    "pinyin": "tái",
    "english": "(classical) you (in letters)",
    "pos": "mw"
  },
  {
    "id": 715,
    "chinese": "抬",
    "pinyin": "tái",
    "english": "to lift; to raise; (of two or more persons) to carry",
    "pos": "v"
  },
  {
    "id": 716,
    "chinese": "抬头",
    "pinyin": "táitóu",
    "english": "to raise one's head; to look up; (fig.) to begin to emerge",
    "pos": "v"
  },
  {
    "id": 717,
    "chinese": "态度",
    "pinyin": "tàidù",
    "english": "manner; bearing; attitude",
    "pos": "n"
  },
  {
    "id": 718,
    "chinese": "弹",
    "pinyin": "tán",
    "english": "crossball; bullet; shot",
    "pos": "v"
  },
  {
    "id": 719,
    "chinese": "谈",
    "pinyin": "tán",
    "english": "to speak; to talk; to converse",
    "pos": "v"
  },
  {
    "id": 720,
    "chinese": "汤",
    "pinyin": "tāng",
    "english": "rushing current",
    "pos": "n"
  },
  {
    "id": 721,
    "chinese": "躺",
    "pinyin": "tǎng",
    "english": "to recline; to lie down",
    "pos": "v"
  },
  {
    "id": 722,
    "chinese": "趟",
    "pinyin": "tàng",
    "english": "to wade; to trample; to turn the soil",
    "pos": "mw"
  },
  {
    "id": 723,
    "chinese": "讨论",
    "pinyin": "tǎolùn",
    "english": "to discuss; to talk over",
    "pos": "v"
  },
  {
    "id": 724,
    "chinese": "讨厌",
    "pinyin": "tǎoyàn",
    "english": "to dislike; to loathe; disagreeable",
    "pos": "adj"
  },
  {
    "id": 725,
    "chinese": "特点",
    "pinyin": "tèdiǎn",
    "english": "characteristic (feature); trait; feature",
    "pos": "n"
  },
  {
    "id": 726,
    "chinese": "提",
    "pinyin": "tí",
    "english": "used in 提防[di1 fang5] and 提溜[di1 liu5]",
    "pos": "v"
  },
  {
    "id": 727,
    "chinese": "提出",
    "pinyin": "tíchū",
    "english": "to raise (an issue); to propose; to put forward",
    "pos": "v"
  },
  {
    "id": 728,
    "chinese": "提到",
    "pinyin": "tídào",
    "english": "to mention; to raise (a subject); to refer to",
    "pos": "v"
  },
  {
    "id": 729,
    "chinese": "提供",
    "pinyin": "tígōng",
    "english": "to offer; to supply; to provide",
    "pos": "v"
  },
  {
    "id": 730,
    "chinese": "提前",
    "pinyin": "tíqián",
    "english": "to shift to an earlier date; to do sth ahead of time; in advance",
    "pos": "v"
  },
  {
    "id": 731,
    "chinese": "提醒",
    "pinyin": "tíxǐng",
    "english": "to remind; to call attention to; to warn of",
    "pos": "v"
  },
  {
    "id": 732,
    "chinese": "体检",
    "pinyin": "tǐjiǎn",
    "english": "abbr. for 体格检查[ti3 ge2 jian3 cha2]",
    "pos": "v"
  },
  {
    "id": 733,
    "chinese": "体温",
    "pinyin": "tǐwēn",
    "english": "(body) temperature",
    "pos": "n"
  },
  {
    "id": 734,
    "chinese": "体重",
    "pinyin": "tǐzhòng",
    "english": "body weight",
    "pos": "n"
  },
  {
    "id": 735,
    "chinese": "填写",
    "pinyin": "tiánxiě",
    "english": "to fill in a form; to write data in a box (on a questionnaire or web form)",
    "pos": "v"
  },
  {
    "id": 736,
    "chinese": "条件",
    "pinyin": "tiáojiàn",
    "english": "condition; circumstance; term",
    "pos": "n"
  },
  {
    "id": 737,
    "chinese": "听力",
    "pinyin": "tīnglì",
    "english": "hearing; listening ability",
    "pos": "n"
  },
  {
    "id": 738,
    "chinese": "听众",
    "pinyin": "tīngzhòng",
    "english": "audience; listeners",
    "pos": "n"
  },
  {
    "id": 739,
    "chinese": "停",
    "pinyin": "tíng",
    "english": "to stop; to halt; to park (a car)",
    "pos": "v"
  },
  {
    "id": 740,
    "chinese": "停车",
    "pinyin": "tíngchē",
    "english": "to pull up (stop one's vehicle); to park; (of a machine) to stop working",
    "pos": "v"
  },
  {
    "id": 741,
    "chinese": "停车场",
    "pinyin": "tíngchēchǎng",
    "english": "parking lot; car park",
    "pos": "n"
  },
  {
    "id": 742,
    "chinese": "停止",
    "pinyin": "tíngzhǐ",
    "english": "to stop; to halt; to cease",
    "pos": "v"
  },
  {
    "id": 743,
    "chinese": "通",
    "pinyin": "tōng",
    "english": "to go through; to know well; (suffix) expert",
    "pos": "v"
  },
  {
    "id": 744,
    "chinese": "通过",
    "pinyin": "tōngguò",
    "english": "to pass through; to get through; to adopt (a resolution)",
    "pos": "v"
  },
  {
    "id": 745,
    "chinese": "通知",
    "pinyin": "tōngzhī",
    "english": "to notify; to inform; notice",
    "pos": "v"
  },
  {
    "id": 746,
    "chinese": "童年",
    "pinyin": "tóngnián",
    "english": "childhood",
    "pos": "n"
  },
  {
    "id": 747,
    "chinese": "同时",
    "pinyin": "tóngshí",
    "english": "at the same time; simultaneously",
    "pos": "n"
  },
  {
    "id": 748,
    "chinese": "同样",
    "pinyin": "tóngyàng",
    "english": "same; equal; similar",
    "pos": "adj"
  },
  {
    "id": 749,
    "chinese": "桶",
    "pinyin": "tǒng",
    "english": "bucket; (trash) can; barrel (of oil etc)",
    "pos": "n"
  },
  {
    "id": 750,
    "chinese": "痛",
    "pinyin": "tòng",
    "english": "ache; pain; sorrow",
    "pos": "adj"
  },
  {
    "id": 751,
    "chinese": "头痛",
    "pinyin": "tóutòng",
    "english": "to have a headache",
    "pos": "adj"
  },
  {
    "id": 752,
    "chinese": "图",
    "pinyin": "tú",
    "english": "diagram; picture; drawing",
    "pos": "n"
  },
  {
    "id": 753,
    "chinese": "图片",
    "pinyin": "túpiàn",
    "english": "picture; photograph",
    "pos": "n"
  },
  {
    "id": 754,
    "chinese": "土",
    "pinyin": "tǔ",
    "english": "earth; dust; clay",
    "pos": "n"
  },
  {
    "id": 755,
    "chinese": "推",
    "pinyin": "tuī",
    "english": "to push; to cut; to refuse",
    "pos": "v"
  },
  {
    "id": 756,
    "chinese": "推迟",
    "pinyin": "tuīchí",
    "english": "to postpone; to put off; to defer",
    "pos": "v"
  },
  {
    "id": 757,
    "chinese": "推出",
    "pinyin": "tuīchū",
    "english": "to push out; to release; to launch",
    "pos": "v"
  },
  {
    "id": 758,
    "chinese": "脱",
    "pinyin": "tuō",
    "english": "to shed; to take off; to escape",
    "pos": "v"
  },
  {
    "id": 759,
    "chinese": "袜子",
    "pinyin": "wàzi",
    "english": "socks; stockings",
    "pos": "n"
  },
  {
    "id": 760,
    "chinese": "外出",
    "pinyin": "wàichū",
    "english": "to go out; to go away (on a trip etc)",
    "pos": "v"
  },
  {
    "id": 761,
    "chinese": "外套",
    "pinyin": "wàitào",
    "english": "outer garment; jacket; coat",
    "pos": "n"
  },
  {
    "id": 762,
    "chinese": "完全",
    "pinyin": "wánquán",
    "english": "complete; whole; totally",
    "pos": "adj"
  },
  {
    "id": 763,
    "chinese": "晚安",
    "pinyin": "wǎn’ān",
    "english": "Good night!; Good evening!",
    "pos": "v"
  },
  {
    "id": 764,
    "chinese": "晚餐",
    "pinyin": "wǎncān",
    "english": "evening meal; dinner",
    "pos": "n"
  },
  {
    "id": 765,
    "chinese": "网购",
    "pinyin": "wǎnggòu",
    "english": "Internet shopping; to purchase online",
    "pos": "v"
  },
  {
    "id": 766,
    "chinese": "往往",
    "pinyin": "wǎngwǎng",
    "english": "usually; in many cases; more often than not",
    "pos": "adv"
  },
  {
    "id": 767,
    "chinese": "网页",
    "pinyin": "wǎngyè",
    "english": "web page",
    "pos": "n"
  },
  {
    "id": 768,
    "chinese": "网友",
    "pinyin": "wǎngyǒu",
    "english": "online friend; netizen; Internet user",
    "pos": "n"
  },
  {
    "id": 769,
    "chinese": "网址",
    "pinyin": "wǎngzhǐ",
    "english": "website; web address; URL",
    "pos": "n"
  },
  {
    "id": 770,
    "chinese": "危险",
    "pinyin": "wēixiǎn",
    "english": "danger; dangerous",
    "pos": "adj"
  },
  {
    "id": 771,
    "chinese": "为",
    "pinyin": "wéi",
    "english": "as (in the capacity of); to take sth as; to act as",
    "pos": "v"
  },
  {
    "id": 772,
    "chinese": "味",
    "pinyin": "wèi",
    "english": "taste; smell; (fig.) (noun suffix) feel",
    "pos": "n"
  },
  {
    "id": 773,
    "chinese": "味道",
    "pinyin": "wèidào",
    "english": "flavor; taste; (fig.) feeling (of ...)",
    "pos": "n"
  },
  {
    "id": 774,
    "chinese": "卫生",
    "pinyin": "wèishēng",
    "english": "hygienic; sanitary; hygiene",
    "pos": "adj"
  },
  {
    "id": 775,
    "chinese": "温度",
    "pinyin": "wēndù",
    "english": "temperature",
    "pos": "n"
  },
  {
    "id": 776,
    "chinese": "闻",
    "pinyin": "wén",
    "english": "to hear; news; well-known",
    "pos": "v"
  },
  {
    "id": 777,
    "chinese": "文件",
    "pinyin": "wénjiàn",
    "english": "document; file",
    "pos": "n"
  },
  {
    "id": 778,
    "chinese": "文章",
    "pinyin": "wénzhāng",
    "english": "article; essay; literary works",
    "pos": "n"
  },
  {
    "id": 779,
    "chinese": "文字",
    "pinyin": "wénzì",
    "english": "character; script; writing",
    "pos": "n"
  },
  {
    "id": 780,
    "chinese": "污染",
    "pinyin": "wūrǎn",
    "english": "(lit. and fig.) to pollute; to contaminate",
    "pos": "v"
  },
  {
    "id": 781,
    "chinese": "无",
    "pinyin": "wú",
    "english": "used in 南无[na1 mo2]",
    "pos": "v"
  },
  {
    "id": 782,
    "chinese": "无法",
    "pinyin": "wúfǎ",
    "english": "unable to; incapable of",
    "pos": "v"
  },
  {
    "id": 783,
    "chinese": "无聊",
    "pinyin": "wúliáo",
    "english": "bored; boring; senseless",
    "pos": "adj"
  },
  {
    "id": 784,
    "chinese": "无论",
    "pinyin": "wúlùn",
    "english": "no matter what or how; regardless of whether...",
    "pos": "conj"
  },
  {
    "id": 785,
    "chinese": "午餐",
    "pinyin": "wǔcān",
    "english": "lunch; luncheon",
    "pos": "n"
  },
  {
    "id": 786,
    "chinese": "误会",
    "pinyin": "wùhuì",
    "english": "to misunderstand; to mistake; misunderstanding",
    "pos": "v"
  },
  {
    "id": 787,
    "chinese": "吸",
    "pinyin": "xī",
    "english": "to breathe; to suck in; to absorb",
    "pos": "v"
  },
  {
    "id": 788,
    "chinese": "西部",
    "pinyin": "xībù",
    "english": "western part",
    "pos": "n"
  },
  {
    "id": 789,
    "chinese": "西红柿",
    "pinyin": "xīhóngshì",
    "english": "tomato",
    "pos": "n"
  },
  {
    "id": 790,
    "chinese": "吸引",
    "pinyin": "xīyǐn",
    "english": "to attract; to appeal to; to fascinate",
    "pos": "v"
  },
  {
    "id": 791,
    "chinese": "细",
    "pinyin": "xì",
    "english": "thin or slender; finely particulate; thin and soft",
    "pos": "adj"
  },
  {
    "id": 792,
    "chinese": "细心",
    "pinyin": "xìxīn",
    "english": "meticulous; careful; attentive",
    "pos": "adj"
  },
  {
    "id": 793,
    "chinese": "下降",
    "pinyin": "xiàjiàng",
    "english": "to decline; to drop; to fall",
    "pos": "v"
  },
  {
    "id": 794,
    "chinese": "鲜",
    "pinyin": "xiān",
    "english": "fresh; delicious; bright",
    "pos": "adj"
  },
  {
    "id": 795,
    "chinese": "鲜花",
    "pinyin": "xiānhuā",
    "english": "flower; fresh flowers",
    "pos": "n"
  },
  {
    "id": 796,
    "chinese": "咸",
    "pinyin": "xián",
    "english": "all; everyone; each",
    "pos": "adj"
  },
  {
    "id": 797,
    "chinese": "现金",
    "pinyin": "xiànjīn",
    "english": "cash",
    "pos": "n"
  },
  {
    "id": 798,
    "chinese": "羡慕",
    "pinyin": "xiànmù",
    "english": "to envy; to admire",
    "pos": "v"
  },
  {
    "id": 799,
    "chinese": "线上",
    "pinyin": "xiànshàng",
    "english": "online",
    "pos": "n"
  },
  {
    "id": 800,
    "chinese": "线下",
    "pinyin": "xiànxià",
    "english": "offline; below the line",
    "pos": "n"
  },
  {
    "id": 801,
    "chinese": "现有",
    "pinyin": "xiànyǒu",
    "english": "currently existing; currently available",
    "pos": "v"
  },
  {
    "id": 802,
    "chinese": "香",
    "pinyin": "xiāng",
    "english": "fragrant; sweet smelling; aromatic",
    "pos": "adj"
  },
  {
    "id": 803,
    "chinese": "相比",
    "pinyin": "xiāngbǐ",
    "english": "to compare",
    "pos": "v"
  },
  {
    "id": 804,
    "chinese": "相反",
    "pinyin": "xiāngfǎn",
    "english": "opposite; contrary",
    "pos": "adj"
  },
  {
    "id": 805,
    "chinese": "相互",
    "pinyin": "xiānghù",
    "english": "each other; mutual",
    "pos": "adv"
  },
  {
    "id": 806,
    "chinese": "相同",
    "pinyin": "xiāngtóng",
    "english": "identical; same",
    "pos": "adj"
  },
  {
    "id": 807,
    "chinese": "详细",
    "pinyin": "xiángxì",
    "english": "detailed; in detail; minute",
    "pos": "adj"
  },
  {
    "id": 808,
    "chinese": "响",
    "pinyin": "xiǎng",
    "english": "echo; sound; noise",
    "pos": "v"
  },
  {
    "id": 809,
    "chinese": "想法",
    "pinyin": "xiǎngfǎ",
    "english": "way of thinking; opinion; notion",
    "pos": "n"
  },
  {
    "id": 810,
    "chinese": "项",
    "pinyin": "xiàng",
    "english": "back of neck; item; thing",
    "pos": "mw"
  },
  {
    "id": 811,
    "chinese": "消息",
    "pinyin": "xiāoxi",
    "english": "(piece of) news; information; message",
    "pos": "n"
  },
  {
    "id": 812,
    "chinese": "小吃",
    "pinyin": "xiǎochī",
    "english": "street food; snack",
    "pos": "n"
  },
  {
    "id": 813,
    "chinese": "小伙子",
    "pinyin": "xiǎohuǒzi",
    "english": "young man; young guy; lad",
    "pos": "n"
  },
  {
    "id": 814,
    "chinese": "小说",
    "pinyin": "xiǎoshuō",
    "english": "novel; fiction",
    "pos": "n"
  },
  {
    "id": 815,
    "chinese": "小组",
    "pinyin": "xiǎozǔ",
    "english": "group",
    "pos": "n"
  },
  {
    "id": 816,
    "chinese": "效果",
    "pinyin": "xiàoguǒ",
    "english": "result; effect; efficacy",
    "pos": "n"
  },
  {
    "id": 817,
    "chinese": "笑话",
    "pinyin": "xiàohua",
    "english": "joke; jest; to laugh at",
    "pos": "n"
  },
  {
    "id": 818,
    "chinese": "血",
    "pinyin": "xiě",
    "english": "blood; CL:滴,片",
    "pos": "n"
  },
  {
    "id": 819,
    "chinese": "心",
    "pinyin": "xīn",
    "english": "heart; mind; intention",
    "pos": "n"
  },
  {
    "id": 820,
    "chinese": "辛苦",
    "pinyin": "xīnkǔ",
    "english": "exhausting; hard; tough",
    "pos": "adj"
  },
  {
    "id": 821,
    "chinese": "心情",
    "pinyin": "xīnqíng",
    "english": "mood; frame of mind",
    "pos": "n"
  },
  {
    "id": 822,
    "chinese": "信号",
    "pinyin": "xìnhào",
    "english": "signal",
    "pos": "n"
  },
  {
    "id": 823,
    "chinese": "信息",
    "pinyin": "xìnxī",
    "english": "information; news; message",
    "pos": "n"
  },
  {
    "id": 824,
    "chinese": "信心",
    "pinyin": "xìnxīn",
    "english": "confidence; faith (in sb or sth)",
    "pos": "n"
  },
  {
    "id": 825,
    "chinese": "兴奋",
    "pinyin": "xīngfèn",
    "english": "excited; excitement; (physiology) excitation",
    "pos": "adj"
  },
  {
    "id": 826,
    "chinese": "星星",
    "pinyin": "xīngxing",
    "english": "(coll.) a star; the stars in the sky",
    "pos": "n"
  },
  {
    "id": 827,
    "chinese": "醒",
    "pinyin": "xǐng",
    "english": "to wake up; to be awake; to become aware",
    "pos": "v"
  },
  {
    "id": 828,
    "chinese": "性",
    "pinyin": "xìng",
    "english": "nature; character; property",
    "pos": "suffix"
  },
  {
    "id": 829,
    "chinese": "性别",
    "pinyin": "xìngbié",
    "english": "sex; gender",
    "pos": "n"
  },
  {
    "id": 830,
    "chinese": "幸福",
    "pinyin": "xìngfú",
    "english": "happiness; happy; blessed",
    "pos": "n"
  },
  {
    "id": 831,
    "chinese": "性格",
    "pinyin": "xìnggé",
    "english": "nature; disposition; temperament",
    "pos": "n"
  },
  {
    "id": 832,
    "chinese": "兄弟",
    "pinyin": "xiōngdì",
    "english": "brothers; younger brother",
    "pos": "n"
  },
  {
    "id": 833,
    "chinese": "熊",
    "pinyin": "xióng",
    "english": "bear; (coll.) to scold; to rebuke",
    "pos": "n"
  },
  {
    "id": 834,
    "chinese": "修",
    "pinyin": "xiū",
    "english": "to decorate; to embellish; to repair",
    "pos": "v"
  },
  {
    "id": 835,
    "chinese": "修理",
    "pinyin": "xiūlǐ",
    "english": "to repair; to fix; to prune",
    "pos": "v"
  },
  {
    "id": 836,
    "chinese": "许多",
    "pinyin": "xǔduō",
    "english": "many; a lot of; much",
    "pos": "num"
  },
  {
    "id": 837,
    "chinese": "学费",
    "pinyin": "xuéfèi",
    "english": "tuition fee; tuition",
    "pos": "n"
  },
  {
    "id": 838,
    "chinese": "学院",
    "pinyin": "xuéyuàn",
    "english": "college; educational institute; school",
    "pos": "n"
  },
  {
    "id": 839,
    "chinese": "压",
    "pinyin": "yā",
    "english": "to press; to push down; to keep under (control)",
    "pos": "v"
  },
  {
    "id": 840,
    "chinese": "压力",
    "pinyin": "yālì",
    "english": "pressure",
    "pos": "n"
  },
  {
    "id": 841,
    "chinese": "牙膏",
    "pinyin": "yágāo",
    "english": "toothpaste",
    "pos": "n"
  },
  {
    "id": 842,
    "chinese": "亚洲",
    "pinyin": "Yàzhōu",
    "english": "Asia",
    "pos": "n"
  },
  {
    "id": 843,
    "chinese": "烟",
    "pinyin": "yān",
    "english": "cigarette or pipe tobacco; smoke",
    "pos": "n"
  },
  {
    "id": 844,
    "chinese": "盐",
    "pinyin": "yán",
    "english": "salt",
    "pos": "n"
  },
  {
    "id": 845,
    "chinese": "严格",
    "pinyin": "yángé",
    "english": "strict; stringent; tight",
    "pos": "adj"
  },
  {
    "id": 846,
    "chinese": "研究",
    "pinyin": "yánjiū",
    "english": "research; a study",
    "pos": "v"
  },
  {
    "id": 847,
    "chinese": "研究生",
    "pinyin": "yánjiūshēng",
    "english": "graduate student; postgraduate student; research student",
    "pos": "n"
  },
  {
    "id": 848,
    "chinese": "严重",
    "pinyin": "yánzhòng",
    "english": "grave; serious; severe",
    "pos": "adj"
  },
  {
    "id": 849,
    "chinese": "演",
    "pinyin": "yǎn",
    "english": "to perform (a play etc); to stage (a show); (bound form) to develop",
    "pos": "v"
  },
  {
    "id": 850,
    "chinese": "演唱",
    "pinyin": "yǎnchàng",
    "english": "to sing (for an audience); vocal performance",
    "pos": "v"
  },
  {
    "id": 851,
    "chinese": "演出",
    "pinyin": "yǎnchū",
    "english": "to act (in a play); to perform; to put on (a performance)",
    "pos": "v"
  },
  {
    "id": 852,
    "chinese": "眼镜",
    "pinyin": "yǎnjìng",
    "english": "spectacles; eyeglasses",
    "pos": "n"
  },
  {
    "id": 853,
    "chinese": "眼前",
    "pinyin": "yǎnqián",
    "english": "before one's eyes; now; at present",
    "pos": "n"
  },
  {
    "id": 854,
    "chinese": "演员",
    "pinyin": "yǎnyuán",
    "english": "actor; actress; performer",
    "pos": "n"
  },
  {
    "id": 855,
    "chinese": "阳光",
    "pinyin": "yángguāng",
    "english": "sunshine; (of personality) upbeat; energetic",
    "pos": "n"
  },
  {
    "id": 856,
    "chinese": "养成",
    "pinyin": "yǎngchéng",
    "english": "to cultivate; to raise; to form (a habit)",
    "pos": "v"
  },
  {
    "id": 857,
    "chinese": "样子",
    "pinyin": "yàngzi",
    "english": "appearance; manner; pattern",
    "pos": "n"
  },
  {
    "id": 858,
    "chinese": "邀请",
    "pinyin": "yāoqǐng",
    "english": "to invite; invitation",
    "pos": "v"
  },
  {
    "id": 859,
    "chinese": "要是",
    "pinyin": "yàoshi",
    "english": "(coll.) if",
    "pos": "conj"
  },
  {
    "id": 860,
    "chinese": "钥匙",
    "pinyin": "yàoshi",
    "english": "key",
    "pos": "n"
  },
  {
    "id": 861,
    "chinese": "也许",
    "pinyin": "yěxǔ",
    "english": "perhaps; maybe",
    "pos": "adv"
  },
  {
    "id": 862,
    "chinese": "夜",
    "pinyin": "yè",
    "english": "night; evening",
    "pos": "n"
  },
  {
    "id": 863,
    "chinese": "夜晚",
    "pinyin": "yèwǎn",
    "english": "night",
    "pos": "n"
  },
  {
    "id": 864,
    "chinese": "叶子",
    "pinyin": "yèzi",
    "english": "leaf (CL:片); (slang) marijuana",
    "pos": "n"
  },
  {
    "id": 865,
    "chinese": "一切",
    "pinyin": "yíqiè",
    "english": "everything; every; all",
    "pos": "pron"
  },
  {
    "id": 866,
    "chinese": "已",
    "pinyin": "yǐ",
    "english": "already; to stop; then",
    "pos": "adv"
  },
  {
    "id": 867,
    "chinese": "以内",
    "pinyin": "yǐnèi",
    "english": "within; less than",
    "pos": "n"
  },
  {
    "id": 868,
    "chinese": "意见",
    "pinyin": "yìjiàn",
    "english": "idea; opinion; suggestion",
    "pos": "n"
  },
  {
    "id": 869,
    "chinese": "一生",
    "pinyin": "yìshēng",
    "english": "all one's life; throughout one's life",
    "pos": "n"
  },
  {
    "id": 870,
    "chinese": "艺术",
    "pinyin": "yìshù",
    "english": "art",
    "pos": "n"
  },
  {
    "id": 871,
    "chinese": "因此",
    "pinyin": "yīncǐ",
    "english": "thus; consequently; as a result",
    "pos": "conj"
  },
  {
    "id": 872,
    "chinese": "引起",
    "pinyin": "yǐnqǐ",
    "english": "to give rise to; to lead to; to cause",
    "pos": "v"
  },
  {
    "id": 873,
    "chinese": "印象",
    "pinyin": "yìnxiàng",
    "english": "impression (sth that stays in one's mind); a memory",
    "pos": "n"
  },
  {
    "id": 874,
    "chinese": "赢",
    "pinyin": "yíng",
    "english": "to beat; to win; to profit",
    "pos": "v"
  },
  {
    "id": 875,
    "chinese": "赢得",
    "pinyin": "yíngdé",
    "english": "to win; to gain",
    "pos": "v"
  },
  {
    "id": 876,
    "chinese": "应聘",
    "pinyin": "yìngpìn",
    "english": "to accept a job offer; to apply for an advertised position",
    "pos": "v"
  },
  {
    "id": 877,
    "chinese": "勇敢",
    "pinyin": "yǒnggǎn",
    "english": "brave; courageous",
    "pos": "adj"
  },
  {
    "id": 878,
    "chinese": "永远",
    "pinyin": "yǒngyuǎn",
    "english": "forever; eternal",
    "pos": "adv"
  },
  {
    "id": 879,
    "chinese": "用来",
    "pinyin": "yònglái",
    "english": "to be used for",
    "pos": "v"
  },
  {
    "id": 880,
    "chinese": "用于",
    "pinyin": "yòngyú",
    "english": "to use in; to use on; to use for",
    "pos": "v"
  },
  {
    "id": 881,
    "chinese": "优点",
    "pinyin": "yōudiǎn",
    "english": "merit; benefit; strong point",
    "pos": "n"
  },
  {
    "id": 882,
    "chinese": "幽默",
    "pinyin": "yōumò",
    "english": "(loanword) humor; humorous",
    "pos": "adj"
  },
  {
    "id": 883,
    "chinese": "优秀",
    "pinyin": "yōuxiù",
    "english": "outstanding; excellent",
    "pos": "adj"
  },
  {
    "id": 884,
    "chinese": "由",
    "pinyin": "yóu",
    "english": "to follow; from; because of",
    "pos": "prep"
  },
  {
    "id": 885,
    "chinese": "油",
    "pinyin": "yóu",
    "english": "oil; fat; grease",
    "pos": "n"
  },
  {
    "id": 886,
    "chinese": "尤其",
    "pinyin": "yóuqí",
    "english": "especially; particularly",
    "pos": "adv"
  },
  {
    "id": 887,
    "chinese": "游玩",
    "pinyin": "yóuwán",
    "english": "to amuse oneself; to have fun; to go sightseeing",
    "pos": "v"
  },
  {
    "id": 888,
    "chinese": "由于",
    "pinyin": "yóuyú",
    "english": "due to; as a result of; thanks to",
    "pos": "prep"
  },
  {
    "id": 889,
    "chinese": "友好",
    "pinyin": "yǒuhǎo",
    "english": "friendly; amicable; close friend",
    "pos": "adj"
  },
  {
    "id": 890,
    "chinese": "友情",
    "pinyin": "yǒuqíng",
    "english": "friendly feelings; friendship",
    "pos": "n"
  },
  {
    "id": 891,
    "chinese": "有趣",
    "pinyin": "yǒuqù",
    "english": "interesting; fascinating; amusing",
    "pos": "adj"
  },
  {
    "id": 892,
    "chinese": "有效",
    "pinyin": "yǒuxiào",
    "english": "effective; in effect; valid",
    "pos": "v"
  },
  {
    "id": 893,
    "chinese": "友谊",
    "pinyin": "yǒuyì",
    "english": "companionship; fellowship; friendship",
    "pos": "n"
  },
  {
    "id": 894,
    "chinese": "有着",
    "pinyin": "yǒuzhe",
    "english": "to have; to possess",
    "pos": "v"
  },
  {
    "id": 895,
    "chinese": "愉快",
    "pinyin": "yúkuài",
    "english": "cheerful; happy; pleasant",
    "pos": "adj"
  },
  {
    "id": 896,
    "chinese": "于是",
    "pinyin": "yúshì",
    "english": "thereupon; as a result; consequently",
    "pos": "conj"
  },
  {
    "id": 897,
    "chinese": "与",
    "pinyin": "yǔ",
    "english": "(formal) and; together with (linking parallel nouns, verbs, or phrases); (formal) with",
    "pos": "prep"
  },
  {
    "id": 898,
    "chinese": "语法",
    "pinyin": "yǔfǎ",
    "english": "grammar",
    "pos": "n"
  },
  {
    "id": 899,
    "chinese": "预习",
    "pinyin": "yùxí",
    "english": "to prepare a lesson",
    "pos": "v"
  },
  {
    "id": 900,
    "chinese": "原来",
    "pinyin": "yuánlái",
    "english": "original; former; originally",
    "pos": "n"
  },
  {
    "id": 901,
    "chinese": "原谅",
    "pinyin": "yuánliàng",
    "english": "to excuse; to forgive; to pardon",
    "pos": "v"
  },
  {
    "id": 902,
    "chinese": "原因",
    "pinyin": "yuányīn",
    "english": "cause; origin; root cause",
    "pos": "n"
  },
  {
    "id": 903,
    "chinese": "远离",
    "pinyin": "yuǎnlí",
    "english": "to be far from; to keep away from",
    "pos": "v"
  },
  {
    "id": 904,
    "chinese": "院长",
    "pinyin": "yuànzhǎng",
    "english": "the head of an institution whose name ends in 院; chair of a board; university president",
    "pos": "n"
  },
  {
    "id": 905,
    "chinese": "院子",
    "pinyin": "yuànzi",
    "english": "courtyard; garden; yard",
    "pos": "n"
  },
  {
    "id": 906,
    "chinese": "约",
    "pinyin": "yuē",
    "english": "to weigh in a balance or on a scale",
    "pos": "v"
  },
  {
    "id": 907,
    "chinese": "约会",
    "pinyin": "yuēhuì",
    "english": "appointment; engagement; date",
    "pos": "v"
  },
  {
    "id": 908,
    "chinese": "月饼",
    "pinyin": "yuèbing",
    "english": "mooncake (esp. for the Mid-Autumn Festival)",
    "pos": "n"
  },
  {
    "id": 909,
    "chinese": "阅读",
    "pinyin": "yuèdú",
    "english": "to read; reading",
    "pos": "v"
  },
  {
    "id": 910,
    "chinese": "月份",
    "pinyin": "yuèfèn",
    "english": "month",
    "pos": "n"
  },
  {
    "id": 911,
    "chinese": "云",
    "pinyin": "yún",
    "english": "(classical) to say",
    "pos": "n"
  },
  {
    "id": 912,
    "chinese": "允许",
    "pinyin": "yǔnxǔ",
    "english": "to permit; to allow",
    "pos": "v"
  },
  {
    "id": 913,
    "chinese": "杂志",
    "pinyin": "zázhì",
    "english": "magazine",
    "pos": "n"
  },
  {
    "id": 914,
    "chinese": "再次",
    "pinyin": "zàicì",
    "english": "once more; once again",
    "pos": "adv"
  },
  {
    "id": 915,
    "chinese": "再说",
    "pinyin": "zàishuō",
    "english": "to say again; to put off a discussion until later; moreover",
    "pos": "v"
  },
  {
    "id": 916,
    "chinese": "暂时",
    "pinyin": "zànshí",
    "english": "temporary; provisional; for the time being",
    "pos": "adj"
  },
  {
    "id": 917,
    "chinese": "暂停",
    "pinyin": "zàntíng",
    "english": "to suspend; time-out (e.g. in sports); stoppage",
    "pos": "v"
  },
  {
    "id": 918,
    "chinese": "早餐",
    "pinyin": "zǎocān",
    "english": "breakfast",
    "pos": "n"
  },
  {
    "id": 919,
    "chinese": "早晨",
    "pinyin": "zǎochen",
    "english": "early morning",
    "pos": "n"
  },
  {
    "id": 920,
    "chinese": "责任",
    "pinyin": "zérèn",
    "english": "responsibility; duty; liability",
    "pos": "n"
  },
  {
    "id": 921,
    "chinese": "增加",
    "pinyin": "zēngjiā",
    "english": "to raise; to increase",
    "pos": "v"
  },
  {
    "id": 922,
    "chinese": "增长",
    "pinyin": "zēngzhǎng",
    "english": "to grow; to increase",
    "pos": "v"
  },
  {
    "id": 923,
    "chinese": "招聘",
    "pinyin": "zhāopìn",
    "english": "to invite applications for a job; to recruit",
    "pos": "v"
  },
  {
    "id": 924,
    "chinese": "着",
    "pinyin": "zhe",
    "english": "(aspect particle indicating action in progress or continuous state)",
    "pos": "part"
  },
  {
    "id": 925,
    "chinese": "着火",
    "pinyin": "zháohuǒ",
    "english": "to catch fire",
    "pos": "v"
  },
  {
    "id": 926,
    "chinese": "者",
    "pinyin": "zhě",
    "english": "(after a verb or adjective) one who (is) ...; (after a noun) person involved in ...; -er",
    "pos": "part"
  },
  {
    "id": 927,
    "chinese": "真正",
    "pinyin": "zhēnzhèng",
    "english": "genuine; real; true",
    "pos": "adj"
  },
  {
    "id": 928,
    "chinese": "整",
    "pinyin": "zhěng",
    "english": "(bound form) whole; complete; entire",
    "pos": "adj"
  },
  {
    "id": 929,
    "chinese": "整个",
    "pinyin": "zhěnggè",
    "english": "whole; entire; total",
    "pos": "adj"
  },
  {
    "id": 930,
    "chinese": "整理",
    "pinyin": "zhěnglǐ",
    "english": "to arrange; to tidy up; to sort out",
    "pos": "v"
  },
  {
    "id": 931,
    "chinese": "证",
    "pinyin": "zhèng",
    "english": "to admonish",
    "pos": "n"
  },
  {
    "id": 932,
    "chinese": "正常",
    "pinyin": "zhèngcháng",
    "english": "regular; normal; ordinary",
    "pos": "adj"
  },
  {
    "id": 933,
    "chinese": "正好",
    "pinyin": "zhènghǎo",
    "english": "just (in time); just right; just enough",
    "pos": "adj"
  },
  {
    "id": 934,
    "chinese": "证件",
    "pinyin": "zhèngjiàn",
    "english": "certificate; papers; credentials",
    "pos": "n"
  },
  {
    "id": 935,
    "chinese": "证明",
    "pinyin": "zhèngmíng",
    "english": "proof; certificate; identification",
    "pos": "v"
  },
  {
    "id": 936,
    "chinese": "正确",
    "pinyin": "zhèngquè",
    "english": "correct; sound; right",
    "pos": "adj"
  },
  {
    "id": 937,
    "chinese": "正式",
    "pinyin": "zhèngshì",
    "english": "formal; official",
    "pos": "adj"
  },
  {
    "id": 938,
    "chinese": "之",
    "pinyin": "zhī",
    "english": "(possessive particle, literary equivalent of 的); him; her",
    "pos": "part"
  },
  {
    "id": 939,
    "chinese": "支持",
    "pinyin": "zhīchí",
    "english": "to be in favor of; to support; to back",
    "pos": "v"
  },
  {
    "id": 940,
    "chinese": "支付",
    "pinyin": "zhīfù",
    "english": "to pay (money)",
    "pos": "v"
  },
  {
    "id": 941,
    "chinese": "之后",
    "pinyin": "zhīhòu",
    "english": "after; behind; (at the beginning of a sentence) afterwards",
    "pos": "n"
  },
  {
    "id": 942,
    "chinese": "之间",
    "pinyin": "zhījiān",
    "english": "(after a noun) between; among; amid",
    "pos": "n"
  },
  {
    "id": 943,
    "chinese": "之前",
    "pinyin": "zhīqián",
    "english": "before; prior to; ago",
    "pos": "n"
  },
  {
    "id": 944,
    "chinese": "知识",
    "pinyin": "zhīshi",
    "english": "knowledge; intellectual",
    "pos": "n"
  },
  {
    "id": 945,
    "chinese": "之中",
    "pinyin": "zhīzhōng",
    "english": "inside; among; in the midst of (doing sth)",
    "pos": "n"
  },
  {
    "id": 946,
    "chinese": "值",
    "pinyin": "zhí",
    "english": "value; (to be) worth; to happen to",
    "pos": "v"
  },
  {
    "id": 947,
    "chinese": "值得",
    "pinyin": "zhídé",
    "english": "worth the money; to merit; to deserve",
    "pos": "v"
  },
  {
    "id": 948,
    "chinese": "直接",
    "pinyin": "zhíjiē",
    "english": "direct (opposite: indirect 间接[jian4 jie1]); immediate; straightforward",
    "pos": "adj"
  },
  {
    "id": 949,
    "chinese": "植物",
    "pinyin": "zhíwù",
    "english": "plant; vegetation",
    "pos": "n"
  },
  {
    "id": 950,
    "chinese": "职业",
    "pinyin": "zhíyè",
    "english": "occupation; profession; vocation",
    "pos": "n"
  },
  {
    "id": 951,
    "chinese": "指",
    "pinyin": "zhǐ",
    "english": "finger; to point at or to; to indicate or refer to",
    "pos": "v"
  },
  {
    "id": 952,
    "chinese": "指出",
    "pinyin": "zhǐchū",
    "english": "to indicate; to point out",
    "pos": "v"
  },
  {
    "id": 953,
    "chinese": "只好",
    "pinyin": "zhǐhǎo",
    "english": "to have no other option but to ...; to have to; to be forced to",
    "pos": "adv"
  },
  {
    "id": 954,
    "chinese": "纸巾",
    "pinyin": "zhǐjīn",
    "english": "paper towel; napkin; facial tissue",
    "pos": "n"
  },
  {
    "id": 955,
    "chinese": "质量",
    "pinyin": "zhìliàng",
    "english": "(physics) mass; quality (i.e. degree of excellence); quality and quantity",
    "pos": "n"
  },
  {
    "id": 956,
    "chinese": "至少",
    "pinyin": "zhìshǎo",
    "english": "at least; (to say the) least",
    "pos": "adv"
  },
  {
    "id": 957,
    "chinese": "中餐",
    "pinyin": "zhōngcān",
    "english": "lunch; Chinese meal; Chinese food",
    "pos": "n"
  },
  {
    "id": 958,
    "chinese": "中年",
    "pinyin": "zhōngnián",
    "english": "middle age",
    "pos": "n"
  },
  {
    "id": 959,
    "chinese": "种",
    "pinyin": "zhòng",
    "english": "seed; species; kind",
    "pos": "v"
  },
  {
    "id": 960,
    "chinese": "重",
    "pinyin": "zhòng",
    "english": "to repeat; repetition; again",
    "pos": "n"
  },
  {
    "id": 961,
    "chinese": "重点",
    "pinyin": "zhòngdiǎn",
    "english": "to recount (e.g. results of election); to re-evaluate",
    "pos": "n"
  },
  {
    "id": 962,
    "chinese": "重视",
    "pinyin": "zhòngshì",
    "english": "to attach importance to sth; to value",
    "pos": "v"
  },
  {
    "id": 963,
    "chinese": "周围",
    "pinyin": "zhōuwéi",
    "english": "environs; surroundings; periphery",
    "pos": "n"
  },
  {
    "id": 964,
    "chinese": "主意",
    "pinyin": "zhǔyi",
    "english": "plan; idea; decision",
    "pos": "n"
  },
  {
    "id": 965,
    "chinese": "祝",
    "pinyin": "zhù",
    "english": "to pray for; to wish (sb bon voyage, happy birthday etc); person who invokes the spirits during sacrificial ceremonies",
    "pos": "v"
  },
  {
    "id": 966,
    "chinese": "祝贺",
    "pinyin": "zhùhè",
    "english": "to congratulate; congratulations",
    "pos": "v"
  },
  {
    "id": 967,
    "chinese": "著名",
    "pinyin": "zhùmíng",
    "english": "famous; noted; well-known",
    "pos": "adj"
  },
  {
    "id": 968,
    "chinese": "专门",
    "pinyin": "zhuānmén",
    "english": "specialized; dedicated (to a particular field or purpose); specially",
    "pos": "adv"
  },
  {
    "id": 969,
    "chinese": "专业",
    "pinyin": "zhuānyè",
    "english": "specialty; specialized field; main field of study (at university)",
    "pos": "n"
  },
  {
    "id": 970,
    "chinese": "转",
    "pinyin": "zhuǎn",
    "english": "to turn; to rotate; to transfer; to forward",
    "pos": "v"
  },
  {
    "id": 971,
    "chinese": "转发",
    "pinyin": "zhuǎnfā",
    "english": "to transmit; to forward (mail, SMS, packets of data); to pass on",
    "pos": "v"
  },
  {
    "id": 972,
    "chinese": "转机",
    "pinyin": "zhuǎnjī",
    "english": "(to take) a turn for the better; to change planes",
    "pos": "v"
  },
  {
    "id": 973,
    "chinese": "赚",
    "pinyin": "zhuàn",
    "english": "to earn; to make a profit",
    "pos": "v"
  },
  {
    "id": 974,
    "chinese": "装",
    "pinyin": "zhuāng",
    "english": "adornment; to adorn; dress",
    "pos": "v"
  },
  {
    "id": 975,
    "chinese": "准",
    "pinyin": "zhǔn",
    "english": "to allow; to grant; in accordance with",
    "pos": "adj"
  },
  {
    "id": 976,
    "chinese": "准确",
    "pinyin": "zhǔnquè",
    "english": "accurate; exact; precise",
    "pos": "adj"
  },
  {
    "id": 977,
    "chinese": "准时",
    "pinyin": "zhǔnshí",
    "english": "on time; punctual; on schedule",
    "pos": "adj"
  },
  {
    "id": 978,
    "chinese": "资料",
    "pinyin": "zīliào",
    "english": "material; resources; data",
    "pos": "n"
  },
  {
    "id": 979,
    "chinese": "仔细",
    "pinyin": "zǐxì",
    "english": "careful; attentive; cautious",
    "pos": "adj"
  },
  {
    "id": 980,
    "chinese": "自",
    "pinyin": "zì",
    "english": "(bound form) self; oneself; from",
    "pos": "prep"
  },
  {
    "id": 981,
    "chinese": "自然",
    "pinyin": "zìrán",
    "english": "nature; natural; naturally",
    "pos": "n"
  },
  {
    "id": 982,
    "chinese": "自习",
    "pinyin": "zìxí",
    "english": "to study outside of class time (reviewing one's lessons); to study in one's free time; individual study",
    "pos": "v"
  },
  {
    "id": 983,
    "chinese": "自信",
    "pinyin": "zìxìn",
    "english": "to have confidence in oneself; self-confidence",
    "pos": "v"
  },
  {
    "id": 984,
    "chinese": "自学",
    "pinyin": "zìxué",
    "english": "self-study; to study on one's own",
    "pos": "v"
  },
  {
    "id": 985,
    "chinese": "总结",
    "pinyin": "zǒngjié",
    "english": "to sum up; to conclude; summary",
    "pos": "v"
  },
  {
    "id": 986,
    "chinese": "租",
    "pinyin": "zū",
    "english": "to hire; to rent; to charter",
    "pos": "v"
  },
  {
    "id": 987,
    "chinese": "组",
    "pinyin": "zǔ",
    "english": "to form; to organize; group",
    "pos": "n"
  },
  {
    "id": 988,
    "chinese": "最终",
    "pinyin": "zuìzhōng",
    "english": "final; ultimate",
    "pos": "n"
  },
  {
    "id": 989,
    "chinese": "尊重",
    "pinyin": "zūnzhòng",
    "english": "to esteem; to respect; to honor",
    "pos": "v"
  },
  {
    "id": 990,
    "chinese": "左右",
    "pinyin": "zuǒyòu",
    "english": "left and right; nearby; approximately",
    "pos": "n"
  },
  {
    "id": 991,
    "chinese": "座",
    "pinyin": "zuò",
    "english": "seat; base; stand",
    "pos": "n"
  },
  {
    "id": 992,
    "chinese": "做法",
    "pinyin": "zuòfǎ",
    "english": "way of handling sth; method for making; work method",
    "pos": "n"
  },
  {
    "id": 993,
    "chinese": "作家",
    "pinyin": "zuòjiā",
    "english": "author",
    "pos": "n"
  },
  {
    "id": 994,
    "chinese": "做梦",
    "pinyin": "zuòmèng",
    "english": "to dream; to have a dream; (fig.) to indulge in wishful thinking",
    "pos": "v"
  },
  {
    "id": 995,
    "chinese": "作品",
    "pinyin": "zuòpǐn",
    "english": "work (of art); opus",
    "pos": "n"
  },
  {
    "id": 996,
    "chinese": "作为",
    "pinyin": "zuòwéi",
    "english": "one's conduct; deed; activity",
    "pos": "v"
  },
  {
    "id": 997,
    "chinese": "座位",
    "pinyin": "zuòwèi",
    "english": "seat",
    "pos": "n"
  },
  {
    "id": 998,
    "chinese": "作文",
    "pinyin": "zuòwén",
    "english": "to write an essay; composition (student essay)",
    "pos": "v"
  },
  {
    "id": 999,
    "chinese": "作用",
    "pinyin": "zuòyòng",
    "english": "to act on; to affect; action",
    "pos": "n"
  },
  {
    "id": 1000,
    "chinese": "作者",
    "pinyin": "zuòzhě",
    "english": "author; writer",
    "pos": "n"
  }
];
