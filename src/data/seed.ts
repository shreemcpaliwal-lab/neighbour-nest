export interface Message {
  id: string;
  senderId: string;
  text: string;
  time: string;
  translatedFrom?: string;
}

export interface Chat {
  id: string;
  kind: 'group' | 'direct';
  name: string;
  apartment?: string;
  language?: string;
  memberCount?: number;
  languageCount?: number;
  tag: string;
  unread: number;
  timestamp: string;
  messages: Message[];
}

export type EventStatus = 'going' | 'not-going';

export interface SocietyEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  host: string;
  attendees: number;
  status: EventStatus;
  past?: boolean;
}

export type MarketCategory = 'For Sale' | 'Share Shelf';

export interface Listing {
  id: string;
  title: string;
  price: number | null;
  seller: string;
  apartment: string;
  category: MarketCategory;
}

export interface Resident {
  id: string;
  name: string;
  apartment: string;
  languages: string[];
  interests: string[];
}

export const CURRENT_USER_ID = 'rohan';

export const currentUser = {
  id: CURRENT_USER_ID,
  name: 'Rohan Kapoor',
  apartment: 'B-402',
  society: 'Cedarwood Greens',
  societyDetail: 'Towers A & B · 48 residents',
  inviteCode: 'CEDAR-402',
  languages: [
    { name: 'English', level: 'Primary' },
    { name: 'Hindi', level: 'Fluent' },
  ],
  interests: ['Running', 'Chess', 'Cooking'],
};

export const residents: Resident[] = [
  {
    id: 'david',
    name: 'David Okafor',
    apartment: 'B-601',
    languages: ['English', 'Yoruba'],
    interests: ['Running', 'Cooking', 'Board Games'],
  },
  {
    id: 'elena',
    name: 'Elena Petrova',
    apartment: 'A-102',
    languages: ['Russian', 'English'],
    interests: ['Yoga', 'Gardening', 'Classical Music'],
  },
  {
    id: 'fatima',
    name: 'Fatima Al-Mansoor',
    apartment: 'A-501',
    languages: ['Arabic', 'English'],
    interests: ['Baking', 'Book Club', 'Yoga'],
  },
  {
    id: 'kenji',
    name: 'Kenji Takahashi',
    apartment: 'B-305',
    languages: ['Japanese', 'English'],
    interests: ['Chess', 'Photography', 'Cycling'],
  },
  {
    id: 'mateo',
    name: 'Mateo Silva',
    apartment: 'B-108',
    languages: ['Spanish', 'English'],
    interests: ['Running', 'Guitar', 'Coffee'],
  },
  {
    id: 'meiling',
    name: 'Mei-Ling Chen',
    apartment: 'A-204',
    languages: ['Mandarin', 'English'],
    interests: ['Gardening', 'Badminton', 'Tea'],
  },
];

export const allChats: Chat[] = [
  {
    id: 'chat-society',
    kind: 'group',
    name: 'Cedarwood Greens',
    memberCount: 48,
    languageCount: 4,
    tag: 'Auto-translating 4 languages',
    unread: 0,
    timestamp: 'Yesterday',
    messages: [
      {
        id: 'm1',
        senderId: 'meiling',
        text: 'Hello everyone! The rooftop garden is thriving — tomatoes and basil are ready to share.',
        time: 'Yesterday · 10:12 AM',
        translatedFrom: 'Mandarin',
      },
      {
        id: 'm2',
        senderId: 'elena',
        text: 'Beautiful! I will bring mint cuttings on Sunday.',
        time: 'Yesterday · 10:20 AM',
        translatedFrom: 'Russian',
      },
      {
        id: 'm3',
        senderId: 'mateo',
        text: 'Can we plan the watering rota for next week? I can take Monday and Thursday.',
        time: 'Yesterday · 11:05 AM',
        translatedFrom: 'Spanish',
      },
      {
        id: 'm4',
        senderId: 'fatima',
        text: 'I can help on Wednesday mornings before work.',
        time: 'Yesterday · 11:31 AM',
        translatedFrom: 'Arabic',
      },
      {
        id: 'm5',
        senderId: 'david',
        text: 'Count me in! I can bring extra potting soil.',
        time: 'Yesterday · 12:02 PM',
      },
    ],
  },
  {
    id: 'chat-meiling',
    kind: 'direct',
    name: 'Mei-Ling Chen',
    apartment: 'Apt A-204',
    language: 'Mandarin',
    tag: 'Translated from Mandarin',
    unread: 1,
    timestamp: 'Today',
    messages: [
      {
        id: 'm1',
        senderId: 'meiling',
        text: 'Hi Rohan! Did you see the balcony herb racks at the nursery?',
        time: 'Today · 9:14 AM',
        translatedFrom: 'Mandarin',
      },
      {
        id: 'm2',
        senderId: 'rohan',
        text: 'Not yet — are they the wooden ones near the entrance?',
        time: 'Today · 9:20 AM',
      },
      {
        id: 'm3',
        senderId: 'meiling',
        text: 'Yes! They fit narrow balconies perfectly.',
        time: 'Today · 9:22 AM',
        translatedFrom: 'Mandarin',
      },
      {
        id: 'm4',
        senderId: 'meiling',
        text: 'I brought extra jasmine cuttings for your balcony!',
        time: 'Today · 9:25 AM',
        translatedFrom: 'Mandarin',
      },
    ],
  },
  {
    id: 'chat-mateo',
    kind: 'direct',
    name: 'Mateo Silva',
    apartment: 'Apt B-108',
    language: 'Spanish',
    tag: 'Translated from Spanish',
    unread: 0,
    timestamp: 'Today',
    messages: [
      {
        id: 'm1',
        senderId: 'mateo',
        text: 'Rohan! Are you joining the run tomorrow?',
        time: 'Today · 7:02 AM',
        translatedFrom: 'Spanish',
      },
      {
        id: 'm2',
        senderId: 'rohan',
        text: 'Definitely. Same route as last week?',
        time: 'Today · 7:10 AM',
      },
      {
        id: 'm3',
        senderId: 'mateo',
        text: 'Same route. We keep a relaxed pace for the first two kilometres.',
        time: 'Today · 7:12 AM',
        translatedFrom: 'Spanish',
      },
      {
        id: 'm4',
        senderId: 'mateo',
        text: 'See you at the 6:30 AM run by the main gate.',
        time: 'Today · 7:15 AM',
        translatedFrom: 'Spanish',
      },
    ],
  },
  {
    id: 'chat-fatima',
    kind: 'direct',
    name: 'Fatima Al-Mansoor',
    apartment: 'Apt A-501',
    language: 'Arabic',
    tag: 'Translated from Arabic',
    unread: 0,
    timestamp: 'Wed',
    messages: [
      {
        id: 'm1',
        senderId: 'fatima',
        text: 'I baked cardamom buns for the clubhouse tea afternoon.',
        time: 'Wed · 4:12 PM',
        translatedFrom: 'Arabic',
      },
      {
        id: 'm2',
        senderId: 'rohan',
        text: 'They disappeared fast — everyone loved them!',
        time: 'Wed · 4:30 PM',
      },
      {
        id: 'm3',
        senderId: 'fatima',
        text: 'I will save you two from the next batch.',
        time: 'Wed · 4:35 PM',
        translatedFrom: 'Arabic',
      },
    ],
  },
  {
    id: 'chat-kenji',
    kind: 'direct',
    name: 'Kenji Takahashi',
    apartment: 'Apt B-305',
    language: 'Japanese',
    tag: 'Translated from Japanese',
    unread: 2,
    timestamp: 'Tue',
    messages: [
      {
        id: 'm1',
        senderId: 'kenji',
        text: 'Rohan, the chess board is set up in the clubhouse.',
        time: 'Tue · 6:40 PM',
        translatedFrom: 'Japanese',
      },
      {
        id: 'm2',
        senderId: 'kenji',
        text: 'Shall we continue our game this Saturday?',
        time: 'Tue · 6:45 PM',
        translatedFrom: 'Japanese',
      },
    ],
  },
];

export const upcomingEvents: SocietyEvent[] = [
  {
    id: 'ev1',
    title: 'Sunday Rooftop Gardening',
    date: 'Sun, Dec 27',
    time: '2:30 PM',
    location: 'Tower A Rooftop',
    host: 'Mei-Ling Chen',
    attendees: 14,
    status: 'going',
  },
  {
    id: 'ev2',
    title: 'Morning 5K Gate Run',
    date: 'Tue, Dec 29',
    time: '12:00 PM',
    location: 'Main Gate',
    host: 'Mateo Silva',
    attendees: 8,
    status: 'going',
  },
  {
    id: 'ev3',
    title: 'Clubhouse Chess & Chai',
    date: 'Sat, Jan 2',
    time: '12:30 AM',
    location: 'Society Clubhouse',
    host: 'Kenji Takahashi',
    attendees: 11,
    status: 'not-going',
  },
  {
    id: 'ev4',
    title: 'Multilingual Potluck Dinner',
    date: 'Sun, Jan 10',
    time: '1:00 AM',
    location: 'Courtyard Lawn',
    host: 'Fatima Al-Mansoor',
    attendees: 26,
    status: 'not-going',
  },
];

export const pastEvents: SocietyEvent[] = [
  {
    id: 'ev-p1',
    title: 'Spring Book Swap',
    date: 'Sat, Dec 12',
    time: '',
    location: 'Library Nook',
    host: '',
    attendees: 19,
    status: 'not-going',
    past: true,
  },
];

export const helpers = [
  { id: 'h1', name: 'Elena Petrova', topic: 'Pet Sitting & Errands' },
  { id: 'h2', name: 'Arjun Mehta', topic: 'Society Rules & Paperwork' },
  { id: 'h3', name: 'Priya', topic: 'Electrical & Appliances' },
];

export const listings: Listing[] = [
  {
    id: 'l1',
    title: 'Book',
    price: 200,
    seller: 'Rohan Kapoor',
    apartment: 'B-402',
    category: 'For Sale',
  },
  {
    id: 'l2',
    title: 'Folding Step Ladder (5-Step)',
    price: null,
    seller: 'Arjun Mehta',
    apartment: 'A-102',
    category: 'Share Shelf',
  },
  {
    id: 'l3',
    title: 'Cordless Drill & Bit Set',
    price: null,
    seller: 'Kenji Takahashi',
    apartment: 'A-501',
    category: 'Share Shelf',
  },
  {
    id: 'l4',
    title: '20-inch Kids Bicycle',
    price: 2200,
    seller: 'Mateo Silva',
    apartment: 'B-108',
    category: 'For Sale',
  },
  {
    id: 'l5',
    title: 'Solid Teak Study Desk',
    price: 4500,
    seller: '',
    apartment: '',
    category: 'For Sale',
  },
];
