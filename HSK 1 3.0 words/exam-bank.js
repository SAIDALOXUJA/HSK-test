// Official HSK 3.0 Curated Question Bank for Sections D, E, F
// Strictly aligned with HSK 3.0 Vocabulary Syllabus (Levels 1 to 4)
const HSK_EXAM_BANK = {
  // Section D: Sentence Completion (fill in the blank)
  sentenceCompletion: [
    // HSK 1
    {
      level: 1,
      section: "Section D: Sentence Completion",
      sentence: "我每天早上八点去学校______。",
      pinyinPrompt: "Wǒ měitiān zǎoshang bādiǎn qù xuéxiào ______.",
      english: "I go to school to study every morning at 8 o'clock.",
      correct: "读书",
      pinyin: "dúshū",
      options: ["读书", "包子", "睡觉", "飞机"],
      explanation: "读书 (dúshū, to study / to read books) grammatically and contextually fits going to school."
    },
    {
      level: 1,
      section: "Section D: Sentence Completion",
      sentence: "桌子上有两______水，你想喝吗？",
      pinyinPrompt: "Zhuōzi shàng yǒu liǎng ______ shuǐ, nǐ xiǎng hē ma?",
      english: "There are two cups of water on the table, would you like to drink?",
      correct: "杯",
      pinyin: "bēi",
      options: ["杯", "个", "本", "天"],
      explanation: "杯 (bēi, cup/glass) is the correct measure word for water (水)."
    },
    {
      level: 1,
      section: "Section D: Sentence Completion",
      sentence: "太冷了，你出门要多______衣服。",
      pinyinPrompt: "Tài lěng le, nǐ chūmén yào duō ______ yīfu.",
      english: "It's too cold, you need to wear more clothes when going out.",
      correct: "穿",
      pinyin: "chuān",
      options: ["穿", "吃", "买", "看"],
      explanation: "穿 (chuān, to wear / put on) is the verb paired with 衣服 (clothes)."
    },
    {
      level: 1,
      section: "Section D: Sentence Completion",
      sentence: "对不起，我今天没有______去超市。",
      pinyinPrompt: "Duìbuqǐ, wǒ jīntiān méiyǒu ______ qù chāoshì.",
      english: "Sorry, I don't have time to go to the supermarket today.",
      correct: "时间",
      pinyin: "shíjiān",
      options: ["时间", "名字", "车站", "电视"],
      explanation: "没有时间 (méiyǒu shíjiān, have no time) fits expressing inability due to schedule."
    },
    // HSK 2
    {
      level: 2,
      section: "Section D: Sentence Completion",
      sentence: "医生说我感冒了，需要在家多______。",
      pinyinPrompt: "Yīshēng shuō wǒ gǎnmào le, xūyào zài jiā duō ______.",
      english: "The doctor said I caught a cold and need to rest more at home.",
      correct: "休息",
      pinyin: "xiūxi",
      options: ["休息", "打扫", "迟到", "跑步"],
      explanation: "休息 (xiūxi, to rest) is medically appropriate when sick with a cold."
    },
    {
      level: 2,
      section: "Section D: Sentence Completion",
      sentence: "外边雨下得很大，你出门记得带______。",
      pinyinPrompt: "Wàibian yǔ xià de hěn dà, nǐ chūmén jìde dài ______.",
      english: "It's raining heavily outside, remember to bring an umbrella.",
      correct: "雨伞",
      pinyin: "yǔsǎn",
      options: ["雨伞", "报纸", "铅笔", "照片"],
      explanation: "雨伞 (yǔsǎn, umbrella) is needed when raining (下雨)."
    },
    {
      level: 2,
      section: "Section D: Sentence Completion",
      sentence: "快要考试了，我们要认真______课文。",
      pinyinPrompt: "Kuàiyào kǎoshì le, wǒmen yào rènzhēn ______ kèwén.",
      english: "The exam is coming soon, we must review the lessons diligently.",
      correct: "复习",
      pinyin: "fùxí",
      options: ["复习", "散步", "旅游", "搬家"],
      explanation: "复习 (fùxí, to review / revise) is paired with exams (考试) and lessons (课文)."
    },
    {
      level: 2,
      section: "Section D: Sentence Completion",
      sentence: "这里的西瓜不仅很甜，而且很______。",
      pinyinPrompt: "Zhèlǐ de xīguā bùjǐn hěn tián, érqiě hěn ______.",
      english: "The watermelons here are not only very sweet, but also very cheap.",
      correct: "便宜",
      pinyin: "piányi",
      options: ["便宜", "聪明", "危险", "特别"],
      explanation: "便宜 (piányi, cheap/inexpensive) naturally pairs with food quality and shopping."
    },
    // HSK 3
    {
      level: 3,
      section: "Section D: Sentence Completion",
      sentence: "图书馆里请保持______，不要大声说话。",
      pinyinPrompt: "Túshūguǎn lǐ qǐng bǎochí ______, bú yào dà shēng shuōhuà.",
      english: "Please keep quiet in the library and do not speak loudly.",
      correct: "安静",
      pinyin: "ānjìng",
      options: ["安静", "热情", "复杂", "诚实"],
      explanation: "保持安静 (bǎochí ānjìng, keep quiet) is a standard idiom for libraries and study areas."
    },
    {
      level: 3,
      section: "Section D: Sentence Completion",
      sentence: "遇到困难时不要放弃，一定要对自己有______。",
      pinyinPrompt: "Yùdào kùnnan shí bú yào fàngqì, yídìng yào duì zìjǐ yǒu ______.",
      english: "When facing difficulties do not give up, you must have confidence in yourself.",
      correct: "信心",
      pinyin: "xìnxīn",
      options: ["信心", "礼貌", "意见", "脾气"],
      explanation: "有信心 (yǒu xìnxīn, to have confidence) is the set collocation with 对自己 (in oneself)."
    },
    {
      level: 3,
      section: "Section D: Sentence Completion",
      sentence: "他每天坚持跑步，所以身体非常______。",
      pinyinPrompt: "Tā měitiān jiānchí pǎobù, suǒyǐ shēntǐ fēicháng ______.",
      english: "He persists in running every day, so his health is very robust.",
      correct: "健康",
      pinyin: "jiànkāng",
      options: ["健康", "孤单", "骄傲", "害羞"],
      explanation: "身体健康 (shēntǐ jiànkāng, healthy body) describes physical fitness resulting from running."
    },
    {
      level: 3,
      section: "Section D: Sentence Completion",
      sentence: "这个问题很复杂，我们下周开会再深入______。",
      pinyinPrompt: "Zhège wèntí hěn fùzá, wǒmen xiàzhōu kāihuì zài shēnrù ______.",
      english: "This question is complicated, let's discuss it thoroughly in next week's meeting.",
      correct: "讨论",
      pinyin: "tǎolùn",
      options: ["讨论", "表扬", "后悔", "迷路"],
      explanation: "深入讨论 (shēnrù tǎolùn, discuss deeply / thoroughly) is the standard professional phrase."
    },
    // HSK 4
    {
      level: 4,
      section: "Section D: Sentence Completion",
      sentence: "经理把这次展会的组织工作______给了小李。",
      pinyinPrompt: "Jīnglǐ bǎ zhè cì zhǎnhuì de zǔzhī gōngzuò ______ gěi le Xiǎo Lǐ.",
      english: "The manager arranged/assigned the exhibition organization work to Xiao Li.",
      correct: "安排",
      pinyin: "ānpái",
      options: ["安排", "暴露", "耽误", "否认"],
      explanation: "安排 (ānpái, to arrange / assign) collocate with task assignments in workplace contexts."
    },
    {
      level: 4,
      section: "Section D: Sentence Completion",
      sentence: "面对激烈的市场竞争，企业必须不断______。",
      pinyinPrompt: "Miànduì jīliè de shìchǎng jìngzhēng, qǐyè bìxū bùduàn ______.",
      english: "Facing fierce market competition, enterprises must constantly innovate.",
      correct: "创新",
      pinyin: "chuàngxīn",
      options: ["创新", "倒霉", "撤退", "犹豫"],
      explanation: "创新 (chuàngxīn, to innovate / innovation) is the key business strategy in market competition."
    },
    {
      level: 4,
      section: "Section D: Sentence Completion",
      sentence: "经过多年的努力，中国的高铁技术已经达到国际领先______。",
      pinyinPrompt: "Jīngguò duō nián de nǔlì, Zhōngguó de gāotiě jìshù yǐjīng dádào guójì lǐngxiān ______.",
      english: "After years of efforts, China's high-speed rail technology has reached international leading level.",
      correct: "水平",
      pinyin: "shuǐpíng",
      options: ["水平", "代价", "比例", "核心"],
      explanation: "达到...水平 (dádào... shuǐpíng, reach ... level) is the standard grammatical collocation."
    },
    {
      level: 4,
      section: "Section D: Sentence Completion",
      sentence: "吸烟不仅危害自己的健康，还会对他人造成负面______。",
      pinyinPrompt: "Xīyān bùjǐn wēihài zìjǐ de jiànkāng, hái huì duì tārén zàochéng fùmiàn ______.",
      english: "Smoking not only harms one's own health, but also causes negative influence on others.",
      correct: "影响",
      pinyin: "yǐngxiǎng",
      options: ["影响", "贡献", "资格", "结论"],
      explanation: "造成负面影响 (zàochéng fùmiàn yǐngxiǎng, cause a negative impact/influence) is a formal set phrase."
    }
  ],

  // Section E: Practical Chinese & Dialogues
  dialogues: [
    // HSK 1
    {
      level: 1,
      section: "Section E: Practical Chinese",
      dialogue: "甲：请问，苹果多少钱一斤？\n乙：三块钱一斤，很甜的！\n问：甲和乙可能在什么地方？",
      pinyinPrompt: "Jiǎ: Qǐngwèn, píngguǒ duōshao qián yì jīn?\nYǐ: Sān kuài qián yì jīn, hěn tián de!\nWèn: Jiǎ hé Yǐ kěnéng zài shénme dìfang?",
      english: "A: Excuse me, how much is half a kilo of apples?\nB: 3 yuan a jin, very sweet!\nQ: Where are A and B likely located?",
      correct: "商店 / 超市",
      options: ["商店 / 超市", "医院", "电影院", "学校"],
      explanation: "Buying apples by weight (三块钱一斤) happens in a store or supermarket (商店 / 超市)."
    },
    {
      level: 1,
      section: "Section E: Practical Chinese",
      dialogue: "甲：先生，您好！去哪儿？\n乙：师傅，去北京火车站，谢谢。\n问：甲的职业最可能是什么？",
      pinyinPrompt: "Jiǎ: Xiānsheng, nǐ hǎo! Qù nǎr?\nYǐ: Shīfu, qù Běijīng huǒchēzhàn, xièxie.\nWèn: Jiǎ de zhíyè zuì kěnéng shì shénme?",
      english: "A: Hello sir! Where to?\nB: Master, to Beijing Railway Station, thanks.\nQ: What is A's most likely profession?",
      correct: "出租车司机",
      options: ["出租车司机", "老师", "医生", "服务员"],
      explanation: "Asking 'Where to?' and addressing as '师傅' is standard for a taxi driver (出租车司机)."
    },
    // HSK 2
    {
      level: 2,
      section: "Section E: Practical Chinese",
      dialogue: "甲：服务员，我们这桌的菜还没上齐呢。\n乙：先生真不好意思，厨师正在做，马上给您端来！\n问：乙对甲的态度是怎样的？",
      pinyinPrompt: "Jiǎ: Fúwùyuán, wǒmen zhè zhuō de cài hái méi shàng qí ne.\nYǐ: Xiānsheng zhēn bù hǎoyìsi, chúshī zhèngzài zuò, mǎshàng gěi nín duān lái!\nWèn: Yǐ duì Jiǎ de tàidù shì zěnyàng de?",
      english: "A: Waiter, the dishes for our table haven't arrived completely yet.\nB: Sir, I'm so sorry, the chef is cooking now, will bring them right away!\nQ: What is B's attitude towards A?",
      correct: "抱歉并迅速处理",
      options: ["抱歉并迅速处理", "不客气拒绝", "怀疑听错", "批评对方"],
      explanation: "乙 expresses apology ('真不好意思') and resolves the issue quickly ('马上给您端来')."
    },
    {
      level: 2,
      section: "Section E: Practical Chinese",
      dialogue: "甲：喂，王老师，小明今天发烧头痛，想请假一天。\n乙：好的，让他按时吃药，好好在家休息吧。\n问：小明今天为什么不去上学？",
      pinyinPrompt: "Jiǎ: Wèi, Wáng lǎoshī, Xiǎomíng jīntiān fāshāo tóutòng, xiǎng qǐngjià yì tiān.\nYǐ: Hǎo de, ràng tā ànshí chīyào, hǎohāo zài jiā xiūxi ba.\nWèn: Xiǎomíng jīntiān wèishénme bú qù shàngxué?",
      english: "A: Hello Teacher Wang, Xiaoming has a fever and headache today, wanting to ask for a day off.\nB: Sure, let him take medicine on time and rest well at home.\nQ: Why isn't Xiaoming going to school today?",
      correct: "因为生病了",
      options: ["因为生病了", "因为天气不好", "因为要搬家", "因为去旅游"],
      explanation: "发烧 (fever) and 头痛 (headache) mean he is sick (生病)."
    },
    // HSK 3
    {
      level: 3,
      section: "Section E: Practical Chinese",
      dialogue: "甲：李阿姨，您看这件外套版型挺适合您的，颜色也显年轻。\n乙：好看是好看，就是稍微贵了一点，能打折吗？\n问：根据对话，可以知道什么？",
      pinyinPrompt: "Jiǎ: Lǐ āyí, nín kàn zhè jiàn wàitào bǎnxíng tǐng shìhé nín de, yánsè yě xiǎn niánqīng.\nYǐ: Hǎokàn shì hǎokàn, jiùshì shāowēi guì le yì diǎn, néng dǎzhé ma?\nWèn: Gēnjù duìhuà, kěyǐ zhīdào shénme?",
      english: "A: Auntie Li, look at this coat, the cut suits you well and color makes you look young.\nB: It looks nice indeed, but it's slightly expensive, can I get a discount?\nQ: According to the dialogue, what can be inferred?",
      correct: "乙觉得外套价格偏高",
      options: ["乙觉得外套价格偏高", "外套颜色不好看", "外套尺寸太小", "甲是乙的亲戚"],
      explanation: "乙 states '就是稍微贵了一点' (just slightly expensive) and asks for a discount (打折)."
    },
    {
      level: 3,
      section: "Section E: Practical Chinese",
      dialogue: "甲：快看，登机牌上写的登机口是12号，还有半小时就要关闭了！\n乙：别着急，安检已经过了，12号登机口就在前面右转。\n问：他们目前正在做什么？",
      pinyinPrompt: "Jiǎ: Kuài kàn, dēngjīpái shàng xiě de dēngjīkǒu shì 12 hào, hái yǒu bàn xiǎoshí jiù yào guānbì le!\nYǐ: Bié zháojí, ānjiǎn yǐjīng guò le, 12 hào dēngjīkǒu jiù zài qiánmian yòuzhuǎn.\nWèn: Tāmen mùqián zhèngzài zuò shénme?",
      english: "A: Look quickly, the boarding pass says Gate 12, closing in half an hour!\nB: Don't worry, security check is already passed, Gate 12 is just ahead turn right.\nQ: What are they currently doing?",
      correct: "在机场准备登机",
      options: ["在机场准备登机", "在火车站买票", "在地铁站换乘", "在酒店退房"],
      explanation: "登机牌 (boarding pass), 登机口 (boarding gate), and 安检 (security check) indicate preparing to board a plane at the airport."
    },
    // HSK 4
    {
      level: 4,
      section: "Section E: Practical Chinese",
      dialogue: "甲：王总，这是我们团队根据您的意见修改后的策划方案，请您过目。\n乙：好的，辛苦了！我下午仔细审查一下，明天上午开会敲定最终细节。\n问：乙下午要做什么？",
      pinyinPrompt: "Jiǎ: Wáng zǒng, zhè shì wǒmen tuánduì gēnjù nín de yìjiàn xiūgǎi hòu de cèhuà fāng'àn, qǐng nín guòmù.\nYǐ: Hǎo de, xīnkǔ le! Wǒ xiàwǔ zǐxì shěnchá yíxià, míngtiān shàngwǔ kāihuì qiāodìng zuìzhōng xìjié.\nWèn: Yǐ xiàwǔ yào zuò shénme?",
      english: "A: President Wang, this is our revised proposal based on your feedback, please review it.\nB: Great, thank you for your hard work! I will inspect it carefully this afternoon and finalize details in tomorrow's meeting.\nQ: What will B do this afternoon?",
      correct: "审查策划方案",
      options: ["审查策划方案", "召开全体会议", "撰写市场报告", "出差拜访客户"],
      explanation: "乙 explicitly says '我下午仔细审查一下' (I will carefully inspect it this afternoon)."
    },
    {
      level: 4,
      section: "Section E: Practical Chinese",
      dialogue: "甲：张律师，对方公司单方面终止合同，我们是否能要求他们赔偿损失？\n乙：按照合同违约条款，他们必须承担相应的违约责任和经济赔偿。\n问：关于对方公司，下列哪项正确？",
      pinyinPrompt: "Jiǎ: Zhāng lǜshī, duìfāng gōngsī dān fāngmiàn zhōngzhǐ hétong, wǒmen shìfǒu néng yāoqiú tāmen péicháng sǔnshī?\nYǐ: Ànzhào hétong wéiyuē tiáokuǎn, tāmen bìxū chéngdān xiāngyìng de wéiyuē zérèn hé jīngjì péicháng.\nWèn: Guānyú duìfāng gōngsī, xiàliè nǎ xiàng zhèngquè?",
      english: "A: Lawyer Zhang, the other company unilaterally terminated the contract, can we claim compensation for losses?\nB: According to the breach of contract clause, they must bear breach of contract liability and financial compensation.\nQ: Regarding the other company, which statement is correct?",
      correct: "违反了合同约定",
      options: ["违反了合同约定", "获得了合法赔偿", "提出了修改方案", "遵守了协议程序"],
      explanation: "单方面终止合同 (unilaterally terminate contract) constitutes breach of contract (违反合同约定 / 违约)."
    }
  ],

  // Section F: Advanced Vocabulary Application (Word Distinctions, Synonyms, Collocations)
  advancedDistinctions: [
    // HSK 3
    {
      level: 3,
      section: "Section F: Advanced Vocabulary",
      title: "辨析：常常 vs. 往往",
      question: "请选择最恰当的词填空：\n“每当下雨天，这里的交通______会出现拥堵。”",
      pinyinPrompt: "Měidāng xiàyǔ tiān, zhèlǐ de jiāotōng ______ huì chūxiàn yōngdǔ.",
      english: "Whenever it rains, traffic congestion usually occurs here.",
      correct: "往往",
      options: ["往往", "常常", "忽然", "偶尔"],
      explanation: "‘往往’ (wǎngwǎng) indicates a regular tendency under specific conditions (每当下雨天). ‘常常’ simply denotes high frequency without conditionality."
    },
    {
      level: 3,
      section: "Section F: Advanced Vocabulary",
      title: "近义词与搭配：必须 vs. 必需",
      question: "请选择最恰当的词填空：\n“水和空气是人类生存所______的条件。”",
      pinyinPrompt: "Shuǐ hé kōngqì shì rénlèi shēngcún suǒ ______ de tiáojiàn.",
      english: "Water and air are indispensable conditions for human survival.",
      correct: "必需",
      options: ["必需", "必须", "必定", "必定是"],
      explanation: "‘必需’ (bìxū) is an adjective/verb meaning 'essential / indispensable', often in '所必需的'. ‘必须’ is an adverb meaning 'must / have to'."
    },
    // HSK 4
    {
      level: 4,
      section: "Section F: Advanced Vocabulary",
      title: "近义词辨析：反应 vs. 反映",
      question: "请选择最恰当的词填空：\n“职工代表在大会上向领导如实______了基层工人的实际困难。”",
      pinyinPrompt: "Zhígōng dàibiǎo zài dàhuì shàng xiàng lǐngdǎo rúshí ______ le jīcéng gōngrén de shíjì kùnnan.",
      english: "Employee representatives truthfully reported the frontline workers' practical difficulties to leadership.",
      correct: "反映",
      pinyin: "fǎnyìng",
      options: ["反映", "反应", "表达", "答应"],
      explanation: "‘反映’ (fǎnyìng) means to report situation or convey feedback to higher authorities. ‘反应’ denotes physical reaction or response."
    },
    {
      level: 4,
      section: "Section F: Advanced Vocabulary",
      title: "近义词辨析：考查 vs. 考察",
      question: "请选择最恰当的词填空：\n“代表团下周将前往上海______当地的高新技术产业园区。”",
      pinyinPrompt: "Dàibiǎotuán xiàzhōu jiāng qiánwǎng Shànghǎi ______ dāngdì de gāoxīnjìshù chǎnyè yuánqū.",
      english: "The delegation will travel to Shanghai next week to inspect on-site the local high-tech industrial park.",
      correct: "考察",
      pinyin: "kǎochá",
      options: ["考察", "考查", "核算", "估计"],
      explanation: "‘考察’ (kǎochá) means to inspect on-site or investigate field conditions. ‘考查’ refers to testing or examining knowledge/performance."
    },
    {
      level: 4,
      section: "Section F: Advanced Vocabulary",
      title: "反义词辨析：积极 vs. 反义词",
      question: "词语‘积极’ (positive/active) 在语境中的反义词是：",
      pinyinPrompt: "Cíyǔ 'jījí' (positive/active) zài yǔjìng zhōng de fǎnyìcí shì:",
      english: "What is the antonym of '积极' (positive/active) in context?",
      correct: "消极",
      options: ["消极", "复杂", "悲哀", "粗心"],
      explanation: "‘消极’ (xiāojí, negative/passive) is the direct official antonym of ‘积极’ (jījí, positive/active)."
    },
    {
      level: 4,
      section: "Section F: Advanced Vocabulary",
      title: "词语搭配：承担 vs. 适合搭配的宾语",
      question: "动词‘承担’ (to undertake / bear) 最适合与下列哪个名词搭配？",
      pinyinPrompt: "Dòngcí 'chéngdān' zuì shìhé yǔ xiàliè nǎge míngcí dāpèi?",
      english: "The verb '承担' is most appropriately paired with which noun?",
      correct: "责任与后果",
      options: ["责任与后果", "速度与方向", "水平与比例", "价格与折扣"],
      explanation: "‘承担责任’ (bear responsibility) and ‘承担后果’ (bear consequences) are standard fixed collocations."
    }
  ]
};
