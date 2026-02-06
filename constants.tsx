
import { Scenario, Difficulty, Word } from './types';

export const SCENARIOS: Scenario[] = [
  // JUNIOR
  { id: 'travel', title: '日常出行', enTitle: 'Daily Travel', icon: 'commute', lessons: 12, color: 'text-emerald-500', difficulty: Difficulty.JUNIOR, rating: 4 },
  { id: 'dining', title: '餐饮', enTitle: 'Dining', icon: 'restaurant', lessons: 8, color: 'text-orange-500', difficulty: Difficulty.JUNIOR, rating: 5 },
  { id: 'shopping', title: '购物', enTitle: 'Shopping', icon: 'shopping_bag', lessons: 15, color: 'text-blue-500', difficulty: Difficulty.JUNIOR, rating: 3 },
  { id: 'housing', title: '住宿', enTitle: 'Housing', icon: 'hotel', lessons: 6, color: 'text-purple-500', difficulty: Difficulty.JUNIOR, rating: 2 },
  { id: 'home', title: '居家', enTitle: 'Home', icon: 'home', lessons: 20, color: 'text-teal-500', difficulty: Difficulty.JUNIOR, rating: 4 },
  
  // INTERMEDIATE
  { id: 'office', title: '职场办公', enTitle: 'Office Work', icon: 'work', lessons: 10, color: 'text-slate-600', difficulty: Difficulty.INTERMEDIATE, rating: 2 },
  { id: 'social', title: '社交聚会', enTitle: 'Social Party', icon: 'group', lessons: 14, color: 'text-pink-500', difficulty: Difficulty.INTERMEDIATE, rating: 0 },
  { id: 'edu', title: '学术校园', enTitle: 'Education', icon: 'school', lessons: 18, color: 'text-indigo-600', difficulty: Difficulty.INTERMEDIATE, rating: 1 },
  { id: 'health', title: '医疗健康', enTitle: 'Healthcare', icon: 'medical_services', lessons: 12, color: 'text-red-500', difficulty: Difficulty.INTERMEDIATE, rating: 0 },

  // ADVANCED
  { id: 'services', title: '政务法律', enTitle: 'Legal Services', icon: 'gavel', lessons: 5, color: 'text-indigo-500', difficulty: Difficulty.ADVANCED, rating: 0 },
  { id: 'culture', title: '文化艺术', enTitle: 'Culture & Arts', icon: 'palette', lessons: 8, color: 'text-amber-600', difficulty: Difficulty.ADVANCED, rating: 0 },
  { id: 'tech', title: '科技前沿', enTitle: 'Science & Tech', icon: 'biotech', lessons: 22, color: 'text-cyan-600', difficulty: Difficulty.ADVANCED, rating: 0 },
  { id: 'global', title: '全球议题', enTitle: 'Global Issues', icon: 'public', lessons: 15, color: 'text-emerald-700', difficulty: Difficulty.ADVANCED, rating: 0 },
];

export const SUB_SCENARIOS: Record<string, any[]> = {
  'travel': [
    { 
      id: 't1', 
      title: '询问路人如何去地铁站', 
      en: 'Asking for directions to the Subway', 
      diff: 'Easy',
      targetCount: 15,
      intro: '你现在在陌生的街头，需要前往最近的地铁站。请礼貌地向路人询问路线。',
      vocabulary: [
        { spelling: 'Directions', meaning: '方向；指示', phonetic: '/daɪˈrekʃnz/', partOfSpeech: 'n.' },
        { spelling: 'Subway', meaning: '地铁', phonetic: '/ˈsʌbweɪ/', partOfSpeech: 'n.' },
        { spelling: 'Excuse me', meaning: '打扰一下', phonetic: '/ɪkˈskjuːz mi/', partOfSpeech: 'phrase' },
      ],
      phases: [
        {
          keywords: ['Subway station', 'Excuse me', 'Looking for'],
          reference: "Excuse me, I'm looking for the nearest subway station."
        },
        {
          keywords: ['How far', 'On foot', 'Walk'],
          reference: "How far is it if I go on foot?"
        },
        {
          keywords: ['Turn left', 'Traffic light', 'Thank you'],
          reference: "Okay, so I turn left at the traffic light? Thank you so much!"
        }
      ],
      firstMsg: "Excuse me? Are you looking for help with directions?"
    },
    { 
      id: 't2', 
      title: '在火车站购买车票', 
      en: 'Buying train tickets', 
      diff: 'Normal',
      targetCount: 30,
      intro: '你在火车站售票窗口，需要购买一张去伦敦的单程票。',
      vocabulary: [
        { spelling: 'One-way', meaning: '单程的', phonetic: '/ˌwʌn ˈweɪ/', partOfSpeech: 'adj.' },
        { spelling: 'Platform', meaning: '站台', phonetic: '/ˈplætfɔːm/', partOfSpeech: 'n.' },
        { spelling: 'Standard', meaning: '标准的', phonetic: '/ˈstændəd/', partOfSpeech: 'adj.' },
      ],
      phases: [
        {
          keywords: ['One-way ticket', 'London', 'Available'],
          reference: "Hi, I'd like to buy a one-way ticket to London. Is there one available soon?"
        },
        {
          keywords: ['Platform', 'First class', 'Standard'],
          reference: "Standard class is fine. Which platform does it leave from?"
        },
        {
          keywords: ['Price', 'Credit card', 'Receipt'],
          reference: "How much is it? Can I pay by credit card?"
        }
      ],
      firstMsg: "Next! Hello, where are you traveling to today?"
    }
  ],
  'dining': [
    { 
      id: 'd1', 
      title: '星巴克点咖啡', 
      en: 'Ordering at Starbucks', 
      diff: 'Easy',
      targetCount: 15,
      intro: '你和朋友来到一家星巴克。你需要为自己点一杯卡布奇诺（Cappuccino），并为你的朋友点一杯榛子拿铁（Hazelnut Latte）。',
      vocabulary: [
        { spelling: 'Cappuccino', meaning: '卡布奇诺', phonetic: '/ˌkæpʊˈtʃiːnəʊ/', partOfSpeech: 'n.' },
        { spelling: 'Latte', meaning: '拿铁', phonetic: '/ˈlɑːteɪ/', partOfSpeech: 'n.' },
        { spelling: 'Hazelnut', meaning: '榛果', phonetic: '/ˈheɪzlnʌt/', partOfSpeech: 'n.' },
        { spelling: 'Whipped cream', meaning: '搅打奶油', phonetic: '/ˌwɪpt ˈkriːm/', partOfSpeech: 'n.' },
      ],
      phases: [
        {
          keywords: ['Cappuccino', 'Hazelnut Latte', 'For my friend'],
          reference: "I'd like a cappuccino for myself and a hazelnut latte for my friend."
        },
        {
          keywords: ['Tall', 'Grande', 'Size'],
          reference: "Make them both Grande, please."
        },
        {
          keywords: ['Whipped cream', 'To go', 'Take out'],
          reference: "No whipped cream, and we'll have them to go."
        }
      ],
      firstMsg: "Hello! Welcome to Starbucks. What can I get started for you today?"
    }
  ],
  'housing': [
    {
      id: 'h1',
      title: '预订伦敦酒店标准间',
      en: 'Booking a Hotel in London',
      diff: 'Normal',
      targetCount: 20,
      intro: '你计划下周去伦敦出差，需要致电伦敦大酒店 (The Grand London Hotel) 预订一间大床房。你的目标是询问房间空余情况、确认价格并留下你的联系姓名。',
      vocabulary: [
        { spelling: 'Reservation', meaning: '预订', phonetic: '/ˌrezəˈveɪʃn/', partOfSpeech: 'n.' },
        { spelling: 'Availability', meaning: '空房情况', phonetic: '/əˌveɪləˈbɪləti/', partOfSpeech: 'n.' },
        { spelling: 'Standard room', meaning: '标准间', phonetic: '/ˈstændəd ruːm/', partOfSpeech: 'n.' },
        { spelling: 'Business trip', meaning: '出差', phonetic: '/ˈbɪznəs trɪp/', partOfSpeech: 'n.' },
      ],
      phases: [
        { keywords: ['Standard room', 'Next week'], reference: "I'd like to book a standard room for next week." },
        { keywords: ['How much', 'Rate'], reference: "How much is the nightly rate?" },
        { keywords: ['Contact name', 'Confirm'], reference: "My name is Learner. Please confirm my booking." }
      ],
      firstMsg: "Thank you for calling The Grand London Hotel. How can I assist you today?"
    }
  ]
};

export const MOCK_WORDS: Word[] = [
  { id: 'w1', spelling: 'Itinerary', phonetic: '/aɪˈtɪnəreri/', partOfSpeech: 'n.', meaning: '旅程，路线；旅行日程', status: 'mastered', category: '出行' },
  { id: 'w2', spelling: 'Souvenir', phonetic: '/ˌsuːvəˈnɪə(r)/', partOfSpeech: 'n.', meaning: '纪念品，礼物', status: 'review', category: '生活' },
  { id: 'w3', spelling: 'Embarkation', phonetic: '/ˌembɑːˈkeɪʃn/', partOfSpeech: 'n.', meaning: '上船；登机；启程', status: 'new', category: '出行' },
  { id: 'w4', spelling: 'Customs', phonetic: '/ˈkʌstəmz/', partOfSpeech: 'n.', meaning: '海关；关税', status: 'wrong', category: '出行' },
  { id: 'w5', spelling: 'Negotiation', phonetic: '/nɪˌɡəʊʃiˈeɪʃn/', partOfSpeech: 'n.', meaning: '谈判，磋商', status: 'new', category: '办公' },
  { id: 'w6', spelling: 'Routine', phonetic: '/ruːˈtiːn/', partOfSpeech: 'n.', meaning: '常规，惯例', status: 'skipped', category: '生活' },
];
