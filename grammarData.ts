
export interface GrammarContent {
  definition: string;
  rules: string;
  keywords: string[];
  tips: string;
  examples: { en: string; zh: string }[];
}

export const GRAMMAR_STATIC_DATA: Record<string, GrammarContent> = {
  'past_simple': {
    definition: '表示过去某个时间发生的动作或存在的状态，或者过去习惯性、反复性的动作。',
    rules: '肯定句：主语 + 动词过去式 (did)\n否定句：主语 + didn\'t + 动词原形\n疑问句：Did + 主语 + 动词原形？',
    keywords: ['yesterday', 'last night', 'two days ago', 'in 2010', 'just now'],
    tips: '注意不规则动词的变化（如 go -> went, buy -> bought）。在否定句和疑问句中，动词必须还原为原形。',
    examples: [
      { en: 'I went to the cinema yesterday.', zh: '我昨天去了电影院。' },
      { en: 'She didn\'t finish her homework last night.', zh: '她昨晚没完成作业。' },
      { en: 'Did you see the news this morning?', zh: '你今天早上看新闻了吗？' }
    ]
  },
  'present_continuous': {
    definition: '表示现在正在进行的动作，或者现阶段正在进行但说话时刻不一定在进行的动作。',
    rules: '肯定句：主语 + am/is/are + 动词-ing\n否定句：主语 + am/is/are + not + 动词-ing\n疑问句：Am/Is/Are + 主语 + 动词-ing？',
    keywords: ['now', 'at the moment', 'Look!', 'Listen!', 'these days'],
    tips: '有些表示状态、情感或心理活动的动词（如 like, want, know, think）通常不用于进行时。',
    examples: [
      { en: 'I am writing an email now.', zh: '我正在写一封邮件。' },
      { en: 'Look! It is raining outside.', zh: '看！外面正在下雨。' },
      { en: 'Are you listening to me?', zh: '你在听我说话吗？' }
    ]
  },
  'future_simple': {
    definition: '表示将来某个时间要发生的动作或存在的状态，或打算、计划要做的事。',
    rules: '肯定句：主语 + will + 动词原形 / be going to + 动词原形\n否定句：主语 + will not (won\'t) + 动词原形\n疑问句：Will + 主语 + 动词原形？',
    keywords: ['tomorrow', 'next week', 'soon', 'in the future', 'tonight'],
    tips: 'will 多用于表示客观预见或临时决定；be going to 多用于表示主观打算或有迹象表明要发生某事。',
    examples: [
      { en: 'I will call you tomorrow.', zh: '我明天会给你打电话。' },
      { en: 'We are going to have a party tonight.', zh: '我们今晚打算举办一个聚会。' },
      { en: 'Will it be sunny next Monday?', zh: '下周一会是晴天吗？' }
    ]
  },
  'present_perfect': {
    definition: '表示过去发生的动作对现在造成的影响或结果，或从过去开始持续到现在的动作。',
    rules: '肯定句：主语 + have/has + 动词过去分词 (done)\n否定句：主语 + haven\'t/hasn\'t + 过去分词\n疑问句：Have/Has + 主语 + 过去分词？',
    keywords: ['already', 'yet', 'never', 'ever', 'since', 'for'],
    tips: 'has 用于第三人称单数，have 用于其余人称。since 后接时间点，for 后接时间段。',
    examples: [
      { en: 'I have already finished my work.', zh: '我已经完成工作了。' },
      { en: 'He has lived here since 2015.', zh: '他自2015年起就一直住在这里。' },
      { en: 'Have you ever been to Paris?', zh: '你以前去过巴黎吗？' }
    ]
  },
  'passive_voice': {
    definition: '表示主语是动作的承受者，即“某物被...”。用于强调动作的承受者或不知道执行者是谁的情况。',
    rules: '结构：主语 + be + 过去分词 (done)\n时态通过 be 动词变化体现（is done / was done / will be done）。',
    keywords: ['by', 'made of', 'written by', 'discovered'],
    tips: '只有及物动词才有被动语态。不及物动词（如 happen, arrive, die）没有被动形式。',
    examples: [
      { en: 'The book was written by Lu Xun.', zh: '这本书是鲁迅写的。' },
      { en: 'English is spoken all over the world.', zh: '英语在全世界范围内被使用。' },
      { en: 'This window was broken by the wind.', zh: '这扇窗户是被风吹坏的。' }
    ]
  },
  'relative_clauses': {
    definition: '在复合句中起形容词作用，修饰某一个名词或代词的从句，通常由关系代词引导。',
    rules: '先行词 + 关系代词 (who/whom/whose/which/that) + 从句',
    keywords: ['who', 'which', 'that', 'whose', 'whom'],
    tips: 'who 修饰人，which 修饰物，that 既可修饰人也可修饰物。whose 表示“...的”。',
    examples: [
      { en: 'The girl who is singing is my sister.', zh: '那个正在唱歌的女孩是我妹妹。' },
      { en: 'The movie that we watched was great.', zh: '我们看的那部电影非常棒。' },
      { en: 'I know the boy whose father is a pilot.', zh: '我认识那个父亲是飞行员的男孩。' }
    ]
  }
};
