const HSK2_WORDS = [
  {
    "id": 1,
    "chinese": "啊",
    "pinyin": "a",
    "english": "interjection of surprise; Ah!; Oh!",
    "pos": "part"
  },
  {
    "id": 2,
    "chinese": "爱好",
    "pinyin": "àihào",
    "english": "to like; to be fond of; to take pleasure in",
    "pos": "v"
  },
  {
    "id": 3,
    "chinese": "白色",
    "pinyin": "báisè",
    "english": "white; fig. reactionary; anti-communist",
    "pos": "n"
  },
  {
    "id": 4,
    "chinese": "班",
    "pinyin": "bān",
    "english": "team; class; grade",
    "pos": "n"
  },
  {
    "id": 5,
    "chinese": "帮",
    "pinyin": "bāng",
    "english": "to help; to assist; group",
    "pos": "v"
  },
  {
    "id": 6,
    "chinese": "帮忙",
    "pinyin": "bāngmáng",
    "english": "to help; to lend a hand; to do a favor",
    "pos": "v"
  },
  {
    "id": 7,
    "chinese": "包",
    "pinyin": "bāo",
    "english": "to cover; to wrap; to hold",
    "pos": "v"
  },
  {
    "id": 8,
    "chinese": "本子",
    "pinyin": "běnzi",
    "english": "book; notebook; Japanese-style self-published comic (esp. an erotic one), aka \"dōjinshi\"",
    "pos": "n"
  },
  {
    "id": 9,
    "chinese": "比",
    "pinyin": "bǐ",
    "english": "to compare; (followed by a noun and adjective) more {adj.} than {noun}; ratio",
    "pos": "v"
  },
  {
    "id": 10,
    "chinese": "笔",
    "pinyin": "bǐ",
    "english": "writing brush; writing implement (pen, pencil etc) (CL:支,枝); brushstroke",
    "pos": "n"
  },
  {
    "id": 11,
    "chinese": "别",
    "pinyin": "bié",
    "english": "to leave; to part (from); (literary) to differentiate",
    "pos": "adv"
  },
  {
    "id": 12,
    "chinese": "不错",
    "pinyin": "búcuò",
    "english": "correct; right; not bad",
    "pos": "adj"
  },
  {
    "id": 13,
    "chinese": "不好意思",
    "pinyin": "bù hǎoyìsi",
    "english": "to feel embarrassed; to find it embarrassing; to be sorry (for inconveniencing sb)",
    "pos": "n"
  },
  {
    "id": 14,
    "chinese": "长",
    "pinyin": "cháng",
    "english": "long; (bound form) length; (bound form) strong point",
    "pos": "adj"
  },
  {
    "id": 15,
    "chinese": "车站",
    "pinyin": "chēzhàn",
    "english": "rail station; bus stop",
    "pos": "n"
  },
  {
    "id": 16,
    "chinese": "出",
    "pinyin": "chū",
    "english": "to go out; to come out; to arise",
    "pos": "v"
  },
  {
    "id": 17,
    "chinese": "出国",
    "pinyin": "chūguó",
    "english": "to go abroad; to leave the country",
    "pos": "v"
  },
  {
    "id": 18,
    "chinese": "出来",
    "pinyin": "chūlái",
    "english": "to come out; to appear; to arise",
    "pos": "v"
  },
  {
    "id": 19,
    "chinese": "出门",
    "pinyin": "chūmén",
    "english": "to go out; to leave home; to go on a journey",
    "pos": "v"
  },
  {
    "id": 20,
    "chinese": "出去",
    "pinyin": "chūqù",
    "english": "to go out",
    "pos": "v"
  },
  {
    "id": 21,
    "chinese": "床",
    "pinyin": "chuáng",
    "english": "bed; couch (furniture that one can lie down on) (CL:张); bed",
    "pos": "n"
  },
  {
    "id": 22,
    "chinese": "词",
    "pinyin": "cí",
    "english": "word; term; speech; lyrics",
    "pos": "n"
  },
  {
    "id": 23,
    "chinese": "次",
    "pinyin": "cì",
    "english": "next in sequence; second; the second (day, time etc)",
    "pos": "mw"
  },
  {
    "id": 24,
    "chinese": "从",
    "pinyin": "cóng",
    "english": "from; since; via; to follow",
    "pos": "prep"
  },
  {
    "id": 25,
    "chinese": "从小",
    "pinyin": "cóngxiǎo",
    "english": "from childhood; from a young age",
    "pos": "adv"
  },
  {
    "id": 26,
    "chinese": "错",
    "pinyin": "cuò",
    "english": "mistake; wrong; bad",
    "pos": "adj"
  },
  {
    "id": 27,
    "chinese": "打",
    "pinyin": "dǎ",
    "english": "(loanword) dozen; Taiwan pr.",
    "pos": "v"
  },
  {
    "id": 28,
    "chinese": "打车",
    "pinyin": "dǎchē",
    "english": "to take a taxi (in town); to hitch a lift",
    "pos": "v"
  },
  {
    "id": 29,
    "chinese": "打开",
    "pinyin": "dǎkāi",
    "english": "to open; to show (a ticket); to turn on",
    "pos": "v"
  },
  {
    "id": 30,
    "chinese": "但",
    "pinyin": "dàn",
    "english": "but; yet; however",
    "pos": "conj"
  },
  {
    "id": 31,
    "chinese": "但是",
    "pinyin": "dànshì",
    "english": "but; however",
    "pos": "conj"
  },
  {
    "id": 32,
    "chinese": "得",
    "pinyin": "de",
    "english": "(complement particle after verb/adj to describe manner or degree)",
    "pos": "part"
  },
  {
    "id": 33,
    "chinese": "地",
    "pinyin": "de",
    "english": "-ly (structural particle creating adverbs); earth; ground",
    "pos": "part"
  },
  {
    "id": 34,
    "chinese": "等",
    "pinyin": "děng",
    "english": "to wait for; to await; by the time",
    "pos": "v"
  },
  {
    "id": 35,
    "chinese": "地铁",
    "pinyin": "dìtiě",
    "english": "underground railway; subway; subway train",
    "pos": "n"
  },
  {
    "id": 36,
    "chinese": "点",
    "pinyin": "diǎn",
    "english": "to touch briefly; to tap; to mark with a dot",
    "pos": "v"
  },
  {
    "id": 37,
    "chinese": "懂",
    "pinyin": "dǒng",
    "english": "to understand; to comprehend",
    "pos": "v"
  },
  {
    "id": 38,
    "chinese": "动",
    "pinyin": "dòng",
    "english": "(of sth) to move; to set in movement; to displace",
    "pos": "v"
  },
  {
    "id": 39,
    "chinese": "饭馆",
    "pinyin": "fànguǎn",
    "english": "restaurant",
    "pos": "n"
  },
  {
    "id": 40,
    "chinese": "飞",
    "pinyin": "fēi",
    "english": "to fly",
    "pos": "v"
  },
  {
    "id": 41,
    "chinese": "高",
    "pinyin": "gāo",
    "english": "high; tall; above average",
    "pos": "adj"
  },
  {
    "id": 42,
    "chinese": "高中",
    "pinyin": "gāozhōng",
    "english": "senior high school (abbr. for 高级中学[gao1 ji2 zhong1 xue2])",
    "pos": "n"
  },
  {
    "id": 43,
    "chinese": "告诉",
    "pinyin": "gàosu",
    "english": "to press charges; to file a complaint",
    "pos": "v"
  },
  {
    "id": 44,
    "chinese": "个子",
    "pinyin": "gèzi",
    "english": "stature; height; size (of a person or object)",
    "pos": "n"
  },
  {
    "id": 45,
    "chinese": "跟",
    "pinyin": "gēn",
    "english": "heel; to follow closely; to go with",
    "pos": "prep"
  },
  {
    "id": 46,
    "chinese": "公交车",
    "pinyin": "gōngjiāochē",
    "english": "public transport vehicle; town bus",
    "pos": "n"
  },
  {
    "id": 47,
    "chinese": "过",
    "pinyin": "guo",
    "english": "(aspect particle indicating past experience); to cross; to pass",
    "pos": "part"
  },
  {
    "id": 48,
    "chinese": "过来",
    "pinyin": "guòlái",
    "english": "to come over; to manage; to handle",
    "pos": "v"
  },
  {
    "id": 49,
    "chinese": "过年",
    "pinyin": "guònián",
    "english": "to celebrate the Chinese New Year",
    "pos": "v"
  },
  {
    "id": 50,
    "chinese": "过去",
    "pinyin": "guòqù",
    "english": "(in the) past; former; previous",
    "pos": "v"
  },
  {
    "id": 51,
    "chinese": "过",
    "pinyin": "guo",
    "english": "(aspect particle indicating past experience); to cross; to pass",
    "pos": "part"
  },
  {
    "id": 52,
    "chinese": "还是",
    "pinyin": "háishi",
    "english": "still (as before); had better; unexpectedly",
    "pos": "adv"
  },
  {
    "id": 53,
    "chinese": "黑色",
    "pinyin": "hēisè",
    "english": "black",
    "pos": "n"
  },
  {
    "id": 54,
    "chinese": "红茶",
    "pinyin": "hóngchá",
    "english": "black tea",
    "pos": "n"
  },
  {
    "id": 55,
    "chinese": "红色",
    "pinyin": "hóngsè",
    "english": "red (color); revolutionary",
    "pos": "n"
  },
  {
    "id": 56,
    "chinese": "后面",
    "pinyin": "hòumiàn",
    "english": "the back; the rear; the last bit",
    "pos": "n"
  },
  {
    "id": 57,
    "chinese": "花",
    "pinyin": "huā",
    "english": "flower; blossom",
    "pos": "v"
  },
  {
    "id": 58,
    "chinese": "花",
    "pinyin": "huā",
    "english": "flower; blossom",
    "pos": "n"
  },
  {
    "id": 59,
    "chinese": "画",
    "pinyin": "huà",
    "english": "to draw; to paint; picture",
    "pos": "v"
  },
  {
    "id": 60,
    "chinese": "坏",
    "pinyin": "huài",
    "english": "bad; spoiled; broken",
    "pos": "adj"
  },
  {
    "id": 61,
    "chinese": "回来",
    "pinyin": "huílái",
    "english": "to return; to come back",
    "pos": "v"
  },
  {
    "id": 62,
    "chinese": "回去",
    "pinyin": "huíqù",
    "english": "to return; to go back",
    "pos": "v"
  },
  {
    "id": 63,
    "chinese": "机场",
    "pinyin": "jīchǎng",
    "english": "airport; airfield; (slang) service provider for Shadowsocks or similar software for circumventing Internet censorship",
    "pos": "n"
  },
  {
    "id": 64,
    "chinese": "机票",
    "pinyin": "jīpiào",
    "english": "plane ticket; airline ticket",
    "pos": "n"
  },
  {
    "id": 65,
    "chinese": "记得",
    "pinyin": "jìde",
    "english": "to remember",
    "pos": "v"
  },
  {
    "id": 66,
    "chinese": "间",
    "pinyin": "jiān",
    "english": "between; among; within a definite time or space",
    "pos": "mw"
  },
  {
    "id": 67,
    "chinese": "教",
    "pinyin": "jiāo",
    "english": "to teach; to instruct",
    "pos": "v"
  },
  {
    "id": 68,
    "chinese": "教室",
    "pinyin": "jiàoshì",
    "english": "classroom",
    "pos": "n"
  },
  {
    "id": 69,
    "chinese": "介绍",
    "pinyin": "jièshào",
    "english": "to introduce (sb to sb); to give a presentation; to present (sb for a job etc)",
    "pos": "v"
  },
  {
    "id": 70,
    "chinese": "进",
    "pinyin": "jìn",
    "english": "to go forward; to advance; to go in",
    "pos": "v"
  },
  {
    "id": 71,
    "chinese": "近",
    "pinyin": "jìn",
    "english": "near; close to; approximately",
    "pos": "adj"
  },
  {
    "id": 72,
    "chinese": "进来",
    "pinyin": "jìnlái",
    "english": "to come in",
    "pos": "v"
  },
  {
    "id": 73,
    "chinese": "进去",
    "pinyin": "jìnqù",
    "english": "to go in",
    "pos": "v"
  },
  {
    "id": 74,
    "chinese": "经常",
    "pinyin": "jīngcháng",
    "english": "frequently; constantly; regularly",
    "pos": "adv"
  },
  {
    "id": 75,
    "chinese": "酒店",
    "pinyin": "jiǔdiàn",
    "english": "wine shop; pub (public house); hotel",
    "pos": "n"
  },
  {
    "id": 76,
    "chinese": "就",
    "pinyin": "jiù",
    "english": "(after a suppositional clause) in that case; then; (after a clause of action) as soon as",
    "pos": "adv"
  },
  {
    "id": 77,
    "chinese": "咖啡",
    "pinyin": "kāfēi",
    "english": "(loanword) coffee",
    "pos": "n"
  },
  {
    "id": 78,
    "chinese": "开始",
    "pinyin": "kāishǐ",
    "english": "to begin; beginning; to start",
    "pos": "v"
  },
  {
    "id": 79,
    "chinese": "开学",
    "pinyin": "kāixué",
    "english": "(of a student) to start school; (of a semester) to begin; (old) to found a school",
    "pos": "v"
  },
  {
    "id": 80,
    "chinese": "考",
    "pinyin": "kǎo",
    "english": "to beat; to hit",
    "pos": "v"
  },
  {
    "id": 81,
    "chinese": "考试",
    "pinyin": "kǎoshì",
    "english": "to take an exam; exam",
    "pos": "v"
  },
  {
    "id": 82,
    "chinese": "可能",
    "pinyin": "kěnéng",
    "english": "might (happen); possible; probable",
    "pos": "adj"
  },
  {
    "id": 83,
    "chinese": "裤子",
    "pinyin": "kùzi",
    "english": "trousers; pants",
    "pos": "n"
  },
  {
    "id": 84,
    "chinese": "快",
    "pinyin": "kuài",
    "english": "rapid; quick; speed",
    "pos": "adj"
  },
  {
    "id": 85,
    "chinese": "快乐",
    "pinyin": "kuàilè",
    "english": "happy; joyful",
    "pos": "adj"
  },
  {
    "id": 86,
    "chinese": "快要",
    "pinyin": "kuàiyào",
    "english": "nearly at the point of (doing sth); about to (do sth)",
    "pos": "adv"
  },
  {
    "id": 87,
    "chinese": "篮球",
    "pinyin": "lánqiú",
    "english": "basketball",
    "pos": "n"
  },
  {
    "id": 88,
    "chinese": "累",
    "pinyin": "lèi",
    "english": "to accumulate; to involve or implicate (Taiwan pr. ); continuous",
    "pos": "adj"
  },
  {
    "id": 89,
    "chinese": "离",
    "pinyin": "lí",
    "english": "mythical beast (archaic)",
    "pos": "v"
  },
  {
    "id": 90,
    "chinese": "里面",
    "pinyin": "lǐmiàn",
    "english": "inside; interior",
    "pos": "n"
  },
  {
    "id": 91,
    "chinese": "楼",
    "pinyin": "lóu",
    "english": "house with more than 1 story; storied building; floor",
    "pos": "n"
  },
  {
    "id": 92,
    "chinese": "路",
    "pinyin": "lù",
    "english": "road (CL:条); journey; route",
    "pos": "n"
  },
  {
    "id": 93,
    "chinese": "路上",
    "pinyin": "lùshang",
    "english": "on the road; on the way; en route",
    "pos": "n"
  },
  {
    "id": 94,
    "chinese": "旅游",
    "pinyin": "lǚyóu",
    "english": "trip; journey; tourism",
    "pos": "v"
  },
  {
    "id": 95,
    "chinese": "绿茶",
    "pinyin": "lǜchá",
    "english": "green tea; (slang) (of a girl) seemingly innocent and charming but actually calculating and manipulative; a girl who has these qualities",
    "pos": "n"
  },
  {
    "id": 96,
    "chinese": "绿色",
    "pinyin": "lǜsè",
    "english": "green",
    "pos": "n"
  },
  {
    "id": 97,
    "chinese": "慢",
    "pinyin": "màn",
    "english": "slow",
    "pos": "adj"
  },
  {
    "id": 98,
    "chinese": "没意思",
    "pinyin": "méi yìsi",
    "english": "boring; of no interest",
    "pos": "n"
  },
  {
    "id": 99,
    "chinese": "每",
    "pinyin": "měi",
    "english": "each; every",
    "pos": "pron"
  },
  {
    "id": 100,
    "chinese": "门",
    "pinyin": "mén",
    "english": "gate; door",
    "pos": "n"
  },
  {
    "id": 101,
    "chinese": "门口",
    "pinyin": "ménkǒu",
    "english": "doorway; gate",
    "pos": "n"
  },
  {
    "id": 102,
    "chinese": "门票",
    "pinyin": "ménpiào",
    "english": "ticket (for theater, cinema etc)",
    "pos": "n"
  },
  {
    "id": 103,
    "chinese": "面",
    "pinyin": "miàn",
    "english": "face; side; surface",
    "pos": "suffix"
  },
  {
    "id": 104,
    "chinese": "名",
    "pinyin": "míng",
    "english": "name; noun (part of speech); place (e.g. among winners)",
    "pos": "n"
  },
  {
    "id": 105,
    "chinese": "拿",
    "pinyin": "ná",
    "english": "to take; to hold; to grasp",
    "pos": "v"
  },
  {
    "id": 106,
    "chinese": "那么",
    "pinyin": "nàme",
    "english": "like that; in that way; to that extent",
    "pos": "pron"
  },
  {
    "id": 107,
    "chinese": "那样",
    "pinyin": "nàyàng",
    "english": "that kind; that sort",
    "pos": "pron"
  },
  {
    "id": 108,
    "chinese": "奶茶",
    "pinyin": "nǎichá",
    "english": "milk tea",
    "pos": "n"
  },
  {
    "id": 109,
    "chinese": "奶奶",
    "pinyin": "nǎinai",
    "english": "(informal) grandma (paternal grandmother); (respectful) mistress of the house",
    "pos": "n"
  },
  {
    "id": 110,
    "chinese": "男孩儿",
    "pinyin": "nánháir",
    "english": "erhua form of 男孩[nan2 hai2]",
    "pos": "n"
  },
  {
    "id": 111,
    "chinese": "鸟",
    "pinyin": "niǎo",
    "english": "bird",
    "pos": "n"
  },
  {
    "id": 112,
    "chinese": "女孩儿",
    "pinyin": "nǚháir",
    "english": "erhua form of 女孩[nu : 3 hai2]",
    "pos": "n"
  },
  {
    "id": 113,
    "chinese": "旁边",
    "pinyin": "pángbiān",
    "english": "side; adjacent place",
    "pos": "n"
  },
  {
    "id": 114,
    "chinese": "跑",
    "pinyin": "pǎo",
    "english": "(of an animal) to paw (the ground)",
    "pos": "v"
  },
  {
    "id": 115,
    "chinese": "跑步",
    "pinyin": "pǎobù",
    "english": "to run; to jog; (military) to march at the double",
    "pos": "v"
  },
  {
    "id": 116,
    "chinese": "票",
    "pinyin": "piào",
    "english": "ticket; ballot; banknote",
    "pos": "n"
  },
  {
    "id": 117,
    "chinese": "妻子",
    "pinyin": "qīzi",
    "english": "wife and children",
    "pos": "n"
  },
  {
    "id": 118,
    "chinese": "起来",
    "pinyin": "qǐlái",
    "english": "to stand up; to get up",
    "pos": "v"
  },
  {
    "id": 119,
    "chinese": "前面",
    "pinyin": "qiánmiàn",
    "english": "ahead; in front; preceding",
    "pos": "n"
  },
  {
    "id": 120,
    "chinese": "晴",
    "pinyin": "qíng",
    "english": "clear; fine (weather)",
    "pos": "adj"
  },
  {
    "id": 121,
    "chinese": "球",
    "pinyin": "qiú",
    "english": "ball; sphere; globe",
    "pos": "n"
  },
  {
    "id": 122,
    "chinese": "让",
    "pinyin": "ràng",
    "english": "to yield; to permit; to let sb do sth",
    "pos": "v"
  },
  {
    "id": 123,
    "chinese": "肉",
    "pinyin": "ròu",
    "english": "meat; flesh; pulp (of a fruit)",
    "pos": "n"
  },
  {
    "id": 124,
    "chinese": "商场",
    "pinyin": "shāngchǎng",
    "english": "shopping mall; shopping center; department store",
    "pos": "n"
  },
  {
    "id": 125,
    "chinese": "上来",
    "pinyin": "shànglái",
    "english": "to come up; to approach; (verb complement indicating success)",
    "pos": "v"
  },
  {
    "id": 126,
    "chinese": "上面",
    "pinyin": "shàngmiàn",
    "english": "on top of; above-mentioned",
    "pos": "n"
  },
  {
    "id": 127,
    "chinese": "上去",
    "pinyin": "shàngqù",
    "english": "to go up",
    "pos": "v"
  },
  {
    "id": 128,
    "chinese": "上网",
    "pinyin": "shàngwǎng",
    "english": "to go online; to connect to the Internet; (of a document etc) to be uploaded to the Internet",
    "pos": "v"
  },
  {
    "id": 129,
    "chinese": "身体",
    "pinyin": "shēntǐ",
    "english": "the body; one's health",
    "pos": "n"
  },
  {
    "id": 130,
    "chinese": "生日",
    "pinyin": "shēngrì",
    "english": "birthday",
    "pos": "n"
  },
  {
    "id": 131,
    "chinese": "时",
    "pinyin": "shí",
    "english": "time; season; period; when",
    "pos": "n"
  },
  {
    "id": 132,
    "chinese": "事情",
    "pinyin": "shìqing",
    "english": "affair; matter; thing",
    "pos": "n"
  },
  {
    "id": 133,
    "chinese": "手",
    "pinyin": "shǒu",
    "english": "hand; (formal) to hold; person engaged in certain types of work",
    "pos": "n"
  },
  {
    "id": 134,
    "chinese": "手表",
    "pinyin": "shǒubiǎo",
    "english": "wristwatch",
    "pos": "n"
  },
  {
    "id": 135,
    "chinese": "书包",
    "pinyin": "shūbāo",
    "english": "schoolbag; satchel; bookbag",
    "pos": "n"
  },
  {
    "id": 136,
    "chinese": "舒服",
    "pinyin": "shūfu",
    "english": "comfortable; feeling well",
    "pos": "adj"
  },
  {
    "id": 137,
    "chinese": "送",
    "pinyin": "sòng",
    "english": "to send; to deliver; to transmit",
    "pos": "v"
  },
  {
    "id": 138,
    "chinese": "虽然",
    "pinyin": "suīrán",
    "english": "although; even though (often used correlatively with 可是[ke3 shi4] or 但是[dan4 shi4] etc)",
    "pos": "conj"
  },
  {
    "id": 139,
    "chinese": "所以",
    "pinyin": "suǒyǐ",
    "english": "therefore; as a result; so",
    "pos": "conj"
  },
  {
    "id": 140,
    "chinese": "疼",
    "pinyin": "téng",
    "english": "(it) hurts; sore; to love dearly",
    "pos": "adj"
  },
  {
    "id": 141,
    "chinese": "踢",
    "pinyin": "tī",
    "english": "to kick; to play (soccer)",
    "pos": "v"
  },
  {
    "id": 142,
    "chinese": "题",
    "pinyin": "tí",
    "english": "topic; problem for discussion; exam question",
    "pos": "n"
  },
  {
    "id": 143,
    "chinese": "条",
    "pinyin": "tiáo",
    "english": "strip; item; article",
    "pos": "mw"
  },
  {
    "id": 144,
    "chinese": "跳舞",
    "pinyin": "tiàowǔ",
    "english": "to dance",
    "pos": "v"
  },
  {
    "id": 145,
    "chinese": "头",
    "pinyin": "tóu",
    "english": "head; hair style; the top",
    "pos": "n"
  },
  {
    "id": 146,
    "chinese": "外国",
    "pinyin": "wàiguó",
    "english": "foreign country",
    "pos": "n"
  },
  {
    "id": 147,
    "chinese": "外面",
    "pinyin": "wàimiàn",
    "english": "outside (also pr. [wai4 mian5] for this sense); surface; exterior",
    "pos": "n"
  },
  {
    "id": 148,
    "chinese": "完",
    "pinyin": "wán",
    "english": "to finish; to be over; whole",
    "pos": "v"
  },
  {
    "id": 149,
    "chinese": "万",
    "pinyin": "wàn",
    "english": "used in 万俟[Mo4 qi2]",
    "pos": "num"
  },
  {
    "id": 150,
    "chinese": "往",
    "pinyin": "wǎng",
    "english": "to go (in a direction); to; towards",
    "pos": "v"
  },
  {
    "id": 151,
    "chinese": "网上",
    "pinyin": "wǎngshang",
    "english": "online",
    "pos": "n"
  },
  {
    "id": 152,
    "chinese": "忘",
    "pinyin": "wàng",
    "english": "to forget; to overlook; to neglect",
    "pos": "v"
  },
  {
    "id": 153,
    "chinese": "位",
    "pinyin": "wèi",
    "english": "position; location; place",
    "pos": "mw"
  },
  {
    "id": 154,
    "chinese": "为什么",
    "pinyin": "wèi shénme",
    "english": "why?; for what reason?",
    "pos": "n"
  },
  {
    "id": 155,
    "chinese": "希望",
    "pinyin": "xīwàng",
    "english": "to hope; a hope; a wish",
    "pos": "v"
  },
  {
    "id": 156,
    "chinese": "洗",
    "pinyin": "xǐ",
    "english": "to wash; to bathe; to develop (photographs)",
    "pos": "v"
  },
  {
    "id": 157,
    "chinese": "洗手间",
    "pinyin": "xǐshǒujiān",
    "english": "toilet; lavatory; washroom",
    "pos": "n"
  },
  {
    "id": 158,
    "chinese": "下来",
    "pinyin": "xiàlái",
    "english": "to come down; (completed action marker); (after verb of motion, indicates motion down and towards us, also fig.)",
    "pos": "v"
  },
  {
    "id": 159,
    "chinese": "下面",
    "pinyin": "xiàmiàn",
    "english": "below; under; next",
    "pos": "n"
  },
  {
    "id": 160,
    "chinese": "下去",
    "pinyin": "xiàqù",
    "english": "to go down; to descend; to go on",
    "pos": "v"
  },
  {
    "id": 161,
    "chinese": "小孩儿",
    "pinyin": "xiǎoháir",
    "english": "child; kid",
    "pos": "n"
  },
  {
    "id": 162,
    "chinese": "小时候",
    "pinyin": "xiǎoshíhou",
    "english": "in one's childhood",
    "pos": "n"
  },
  {
    "id": 163,
    "chinese": "笑",
    "pinyin": "xiào",
    "english": "to smile; to laugh",
    "pos": "v"
  },
  {
    "id": 164,
    "chinese": "姓",
    "pinyin": "xìng",
    "english": "family name; surname; to be surnamed ...",
    "pos": "n"
  },
  {
    "id": 165,
    "chinese": "姓名",
    "pinyin": "xìngmíng",
    "english": "full name",
    "pos": "n"
  },
  {
    "id": 166,
    "chinese": "颜色",
    "pinyin": "yánsè",
    "english": "color; countenance; appearance",
    "pos": "n"
  },
  {
    "id": 167,
    "chinese": "眼睛",
    "pinyin": "yǎnjing",
    "english": "eye",
    "pos": "n"
  },
  {
    "id": 168,
    "chinese": "药",
    "pinyin": "yào",
    "english": "leaf of the iris",
    "pos": "n"
  },
  {
    "id": 169,
    "chinese": "药店",
    "pinyin": "yàodiàn",
    "english": "pharmacy; drugstore",
    "pos": "n"
  },
  {
    "id": 170,
    "chinese": "爷爷",
    "pinyin": "yéye",
    "english": "(coll.) paternal grandfather; grandpa",
    "pos": "n"
  },
  {
    "id": 171,
    "chinese": "一会儿",
    "pinyin": "yíhuìr",
    "english": "a moment; a while; in a moment",
    "pos": "num"
  },
  {
    "id": 172,
    "chinese": "已经",
    "pinyin": "yǐjīng",
    "english": "already",
    "pos": "adv"
  },
  {
    "id": 173,
    "chinese": "一起",
    "pinyin": "yìqǐ",
    "english": "(in) the same place; together; in company (with)",
    "pos": "adv"
  },
  {
    "id": 174,
    "chinese": "意思",
    "pinyin": "yìsi",
    "english": "idea; opinion; meaning",
    "pos": "n"
  },
  {
    "id": 175,
    "chinese": "阴",
    "pinyin": "yīn",
    "english": "overcast (weather); cloudy; shady",
    "pos": "adj"
  },
  {
    "id": 176,
    "chinese": "因为",
    "pinyin": "yīnwèi",
    "english": "because; owing to; on account of",
    "pos": "prep"
  },
  {
    "id": 177,
    "chinese": "游",
    "pinyin": "yóu",
    "english": "to swim",
    "pos": "v"
  },
  {
    "id": 178,
    "chinese": "游泳",
    "pinyin": "yóuyǒng",
    "english": "swimming; to swim",
    "pos": "v"
  },
  {
    "id": 179,
    "chinese": "有意思",
    "pinyin": "yǒu yìsi",
    "english": "interesting; meaningful; enjoyable",
    "pos": "n"
  },
  {
    "id": 180,
    "chinese": "有时",
    "pinyin": "yǒushí",
    "english": "sometimes; now and then",
    "pos": "adv"
  },
  {
    "id": 181,
    "chinese": "右",
    "pinyin": "yòu",
    "english": "(bound form) right; right-hand side; (bound form) (politics) right of center",
    "pos": "n"
  },
  {
    "id": 182,
    "chinese": "右边",
    "pinyin": "yòubian",
    "english": "right side; right, to the right",
    "pos": "n"
  },
  {
    "id": 183,
    "chinese": "鱼",
    "pinyin": "yú",
    "english": "fish (CL:条,尾); used in the names of various aquatic animals that are not fish (including abalone 鲍鱼[bao4 yu2], alligators and crocodiles 鳄鱼[e4 yu2] and octopi 章鱼[zhang1 yu2])",
    "pos": "n"
  },
  {
    "id": 184,
    "chinese": "远",
    "pinyin": "yuǎn",
    "english": "far; distant; remote",
    "pos": "adj"
  },
  {
    "id": 185,
    "chinese": "运动",
    "pinyin": "yùndòng",
    "english": "to move; to exercise; sports",
    "pos": "v"
  },
  {
    "id": 186,
    "chinese": "站",
    "pinyin": "zhàn",
    "english": "station; to stand; to halt",
    "pos": "n"
  },
  {
    "id": 187,
    "chinese": "丈夫",
    "pinyin": "zhàngfu",
    "english": "husband",
    "pos": "n"
  },
  {
    "id": 188,
    "chinese": "这么",
    "pinyin": "zhème",
    "english": "so much; this much; how much?",
    "pos": "pron"
  },
  {
    "id": 189,
    "chinese": "这样",
    "pinyin": "zhèyàng",
    "english": "this way; like this; so",
    "pos": "pron"
  },
  {
    "id": 190,
    "chinese": "着",
    "pinyin": "zhe",
    "english": "(aspect particle indicating action in progress or continuous state)",
    "pos": "part"
  },
  {
    "id": 191,
    "chinese": "正",
    "pinyin": "zhèng",
    "english": "first month of the lunar year",
    "pos": "adv"
  },
  {
    "id": 192,
    "chinese": "周",
    "pinyin": "zhōu",
    "english": "to make a circuit; to circle; circle",
    "pos": "n"
  },
  {
    "id": 193,
    "chinese": "准备",
    "pinyin": "zhǔnbèi",
    "english": "preparation; to prepare; to intend",
    "pos": "v"
  },
  {
    "id": 194,
    "chinese": "自己",
    "pinyin": "zìjǐ",
    "english": "oneself; (attributive) one's own",
    "pos": "pron"
  },
  {
    "id": 195,
    "chinese": "走",
    "pinyin": "zǒu",
    "english": "to walk; to go; to run",
    "pos": "v"
  },
  {
    "id": 196,
    "chinese": "走路",
    "pinyin": "zǒulù",
    "english": "to walk; to go on foot; to leave",
    "pos": "v"
  },
  {
    "id": 197,
    "chinese": "足球",
    "pinyin": "zúqiú",
    "english": "soccer; football; a soccer ball",
    "pos": "n"
  },
  {
    "id": 198,
    "chinese": "最",
    "pinyin": "zuì",
    "english": "most; -est (superlative prefix); best",
    "pos": "adv"
  },
  {
    "id": 199,
    "chinese": "左",
    "pinyin": "zuǒ",
    "english": "left; the Left (politics); east",
    "pos": "n"
  },
  {
    "id": 200,
    "chinese": "左边",
    "pinyin": "zuǒbian",
    "english": "left; the left side; to the left of",
    "pos": "n"
  }
];
