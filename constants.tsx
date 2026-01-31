
import { Chapter, Question, QuestionType } from './types';

export const CHAPTERS: Chapter[] = [
  { id: '1', title: 'Life of Ghanshyam', description: 'Early life and childhood of Maharaj.', color: 'bg-orange-100' },
  { id: '2', title: 'Hindu Dharma & Karma', description: 'Vedas, rebirth, and the laws of karma.', color: 'bg-red-100' },
  { id: '3', title: 'Guru Parampara', description: 'The lineage of spiritual successors.', color: 'bg-amber-100' },
  { id: '4', title: 'Niyam & Upasana', description: 'Daily rituals, puja, and beliefs.', color: 'bg-yellow-100' }
];

export const QUESTIONS: Question[] = [
  // --- PAPER 12 QUESTIONS ---
  {
    id: 'p12q1',
    chapterId: '4',
    type: QuestionType.MCQ,
    question: "How often does Ekadashi come?",
    answer: "Every 15 days",
    options: ["Every 60 days", "Every 15 days", "Once a week"]
  },
  {
    id: 'p12q2',
    chapterId: '4',
    type: QuestionType.MCQ,
    question: "What was the question Swami Bapa asked in London?",
    answer: "What’s Arti?",
    options: ["What’s Thal?", "What’s Arti?", "What’s Puja?"]
  },
  {
    id: 'p12q3',
    chapterId: '2',
    type: QuestionType.MCQ,
    question: "What are the most ancient of all sacred texts?",
    answer: "Vedas",
    options: ["Bhagvat Gita", "Vedas", "Shikshapatri"]
  },
  {
    id: 'p12q4',
    chapterId: '1',
    type: QuestionType.MCQ,
    question: "What was the age of Nilkanth Varni when he received diksha?",
    answer: "19",
    options: ["11", "20", "19"]
  },
  {
    id: 'p12q5',
    chapterId: '3',
    type: QuestionType.MCQ,
    question: "What was the name of Gunatitanand Swami’s mother and father?",
    answer: "Sakarba-Bholanath",
    options: ["Sakarba-Bholanath", "Bhaktimata-Dharmadev", "Diwaliba-Motibhai"]
  },
  {
    id: 'p12q10',
    chapterId: '4',
    type: QuestionType.MCQ,
    question: "Who wrote: 'Bandh kidhā bijā bāranā re, veheti kidhi askharvāt Purushottam pragati re'?",
    answer: "Nishkulanand Swami",
    options: ["Muktanand Swami", "Maharaj", "Nishkulanand Swami"]
  },
  {
    id: 'p12q13',
    chapterId: '3',
    type: QuestionType.MCQ,
    question: "What is the name of the ceremony for appointing a new successor?",
    answer: "Pattabhishek",
    options: ["Pattabhishek", "Yagna", "Puja"]
  },
  {
    id: 'p12q16',
    chapterId: '2',
    type: QuestionType.MCQ,
    question: "What is the original name of the Hindu religion?",
    answer: "Sanatan Dharma",
    options: ["Bhagwat Dharma", "Ekantik Dharma", "Sanatan Dharma"]
  },
  {
    id: 'p12q17',
    chapterId: '2',
    type: QuestionType.MCQ,
    question: "What is the atma like?",
    answer: "eternal",
    options: ["vikari (spoiled)", "eternal", "perishable"]
  },
  {
    id: 'p12q21',
    chapterId: '1',
    type: QuestionType.MCQ,
    question: "Which was the first boon among the two boons Shriji Maharaj asked?",
    answer: "That I suffer millions of scorpion bites in every pore of my body.",
    options: ["The bhakta’s begging bowl come to me.", "That I suffer millions of scorpion bites in every pore of my body.", "My devotees get car and bungalows."]
  },
  {
    id: 'p12q23',
    chapterId: '2',
    type: QuestionType.MCQ,
    question: "Whom did Bhagwan Ramchandra take to Vaikunth?",
    answer: "all the citizens of Ayodhya",
    options: ["squirrels", "all the citizens of Ayodhya", "Sri Lanka"]
  },

  // --- PAPER 13 QUESTIONS ---
  {
    id: 'p13q2',
    chapterId: '4',
    type: QuestionType.MCQ,
    question: "What verse comes after 'mukt anant supujit'?",
    answer: "Sundar Sakaram",
    options: ["Darshan Sarvottam", "Sundar Sakaram", "Aksharbrahm Anadi"]
  },
  {
    id: 'p13q9',
    chapterId: '1',
    type: QuestionType.MCQ,
    question: "What was King Vajesinh’s reaction when Ladudanji sang in his court?",
    answer: "Very Impressed and wanted to dress him in gold ornaments",
    options: ["Not Impressed", "Very Impressed and gave him lots of money", "Very Impressed and wanted to dress him in gold ornaments"]
  },
  {
    id: 'p13q11',
    chapterId: '3',
    type: QuestionType.MCQ,
    question: "In 1988, Pramukh Swami Maharaj was honored in the parliament of which country?",
    answer: "Canada",
    options: ["America", "Canada", "London"]
  },
  {
    id: 'p13q12',
    chapterId: '4',
    type: QuestionType.MCQ,
    question: "What is the first Arti called that is performed at a shikharbhaddh mandir?",
    answer: "Mangala",
    options: ["Mangala", "Shayan", "Rajbhog"]
  },
  {
    id: 'p13q14',
    chapterId: '3',
    type: QuestionType.MCQ,
    question: "What was founded by Yogiji Maharaj?",
    answer: "Bal Mandal",
    options: ["The light bulb", "Bal Mandal", "Discourses"]
  },

  // --- PAPER 14 QUESTIONS ---
  {
    id: 'p14q1',
    chapterId: '1',
    type: QuestionType.MCQ,
    question: "For how many days did the calves not receive food to eat?",
    answer: "2-3",
    options: ["1-4", "1", "2-3"]
  },
  {
    id: 'p14q6',
    chapterId: '3',
    type: QuestionType.MCQ,
    question: "Vagha Khachar’s desires dissolved and he was blessed with which state?",
    answer: "niravaran state",
    options: ["niravaran state", "brahmi", "Gunatit"]
  },
  {
    id: 'p14q8',
    chapterId: '1',
    type: QuestionType.MCQ,
    question: "What lies in every karma of Shriji Maharaj?",
    answer: "Meaning",
    options: ["Religion", "Akarma", "Meaning"]
  },
  {
    id: 'p14q16',
    chapterId: '3',
    type: QuestionType.MCQ,
    question: "Gunatitanand Swami wished for Satsang to spread to what in the world?",
    answer: "every leaf of every tree",
    options: ["every leaf of every tree", "every continent", "every house"]
  },
  {
    id: 'p14q18',
    chapterId: '2',
    type: QuestionType.MCQ,
    question: "What did rishis experience in the jungles, caves or on mountains?",
    answer: "inner peace",
    options: ["devotion", "moksha", "inner peace"]
  },
  {
    id: 'p14q21',
    chapterId: '3',
    type: QuestionType.MCQ,
    question: "What is disservice?",
    answer: "to perceive faults in others",
    options: ["improper service", "service as per our wish", "to perceive faults in others"]
  },

  // --- TRUE / FALSE SECTION (Derived from all papers) ---
  {
    id: 'tf_p12_1',
    chapterId: '1',
    type: QuestionType.TRUE_FALSE,
    question: "Joban Pagi decided to steal Rojho ghodo in Gadhada.",
    answer: "False",
    options: ["True", "False"]
  },
  {
    id: 'tf_p12_3',
    chapterId: '4',
    type: QuestionType.TRUE_FALSE,
    question: "Observing Ekadashi helps you avoid stomach disease and makes your body fit and fine.",
    answer: "True",
    options: ["True", "False"]
  },
  {
    id: 'tf_p12_5',
    chapterId: '4',
    type: QuestionType.TRUE_FALSE,
    question: "One of four principles in the Upasana states that God is the gateway to moksha.",
    answer: "False",
    options: ["True", "False"]
  },
  {
    id: 'tf_p12_8',
    chapterId: '2',
    type: QuestionType.TRUE_FALSE,
    question: "Sanatana means that which has beginning but no end.",
    answer: "False",
    options: ["True", "False"]
  },
  {
    id: 'tf_p13_10',
    chapterId: '3',
    type: QuestionType.TRUE_FALSE,
    question: "Gunatitanand Swami was born in Bhadra, Jamnagar district.",
    answer: "True",
    options: ["True", "False"]
  },
  {
    id: 'tf_p14_1',
    chapterId: '1',
    type: QuestionType.TRUE_FALSE,
    question: "Non-violence or Ahimsa is one of the many moral principles in Hinduism.",
    answer: "True",
    options: ["True", "False"]
  },
  {
    id: 'tf_p14_10',
    chapterId: '4',
    type: QuestionType.TRUE_FALSE,
    question: "In Puja, we sit facing in the south direction.",
    answer: "False",
    options: ["True", "False"]
  },

  // --- REPEAT ESSENTIALS FOR CHAPTER 1-4 COMPLETENESS ---
  {
    id: 'p11q1_r',
    chapterId: '4',
    type: QuestionType.MCQ,
    question: "How many times do you circle the flame after finishing Arti?",
    answer: "Three",
    options: ["Two", "Three", "Four"]
  },
  {
    id: 'p11q4_r',
    chapterId: '4',
    type: QuestionType.MCQ,
    question: "How many elements are used to worship God in arti?",
    answer: "Five elements",
    options: ["Two elements", "Five elements", "Four elements"]
  },
  {
    id: 'p11q9_r',
    chapterId: '1',
    type: QuestionType.MCQ,
    question: "What is Ghanshyam’s mother’s name?",
    answer: "Bhakti devi",
    options: ["Bhakti devi", "Sharda devi", "Suvasini"]
  },
  {
    id: 'p11q6_r',
    chapterId: '3',
    type: QuestionType.MCQ,
    question: "Who is the Satpurush?",
    answer: "Gateway to moksha",
    options: ["Sadguru", "Sant", "Gateway to moksha"]
  }
];
