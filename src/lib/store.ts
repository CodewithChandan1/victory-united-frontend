export interface Player {
  id: string;
  name: string;
  ageGroup: string;
  position: string;
  imageUrl: string;
}

export interface Coach {
  id: string;
  name: string;
  role: string;
  experienceYears: number;
  description: string;
  imageUrl: string;
  isHeadCoach: boolean;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  isPinned: boolean;
  createdAt: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  childAge: string;
  message: string;
  status: "new" | "read" | "resolved";
  createdAt: string;
}

function readKey<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeKey<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

const KEYS = {
  players: "vusa_players",
  coaches: "vusa_coaches",
  notices: "vusa_notices",
  enquiries: "vusa_enquiries",
};

const DEFAULT_PLAYERS: Player[] = [
  { id: "p1", name: "Arjun Singh", ageGroup: "U-16", position: "Striker", imageUrl: "" },
  { id: "p2", name: "Rohit Sharma", ageGroup: "U-14", position: "Midfielder", imageUrl: "" },
  { id: "p3", name: "Harpreet Kaur", ageGroup: "U-13", position: "Goalkeeper", imageUrl: "" },
  { id: "p4", name: "Manpreet Gill", ageGroup: "U-16", position: "Defender", imageUrl: "" },
];

const DEFAULT_COACHES: Coach[] = [
  {
    id: "c1",
    name: "Coach Rajesh Kumar",
    role: "Head Coach & Academy Director",
    experienceYears: 15,
    description: "Former state-level player with 15+ years of coaching experience.",
    imageUrl: "/coach-rajesh.png",
    isHeadCoach: true,
  },
  {
    id: "c2",
    name: "Coach Suraj",
    role: "Assistant Coach – Youth Development",
    experienceYears: 6,
    description: "Specialist in U-10 and U-13 youth development.",
    imageUrl: "/coach-suraj.png",
    isHeadCoach: false,
  },
  {
    id: "c3",
    name: "Coach Ashu",
    role: "Assistant Coach – Fitness & Conditioning",
    experienceYears: 5,
    description: "Sports science expert focused on strength and agility.",
    imageUrl: "/coach-ashu.png",
    isHeadCoach: false,
  },
];

const DEFAULT_NOTICES: Notice[] = [
  {
    id: "n1",
    title: "Summer Camp Registrations Open!",
    content: `Registrations for the Summer Intensive Camp ${new Date().getFullYear()} are now open. Limited seats available. Contact us to enroll your child today.`,
    isPinned: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "n2",
    title: "Inter-Academy Tournament – June 15",
    content: "Victory United will be participating in the Punjab Inter-Academy Tournament on June 15. Come support our players!",
    isPinned: false,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
];

export const store = {
  getPlayers(): Player[] {
    const stored = readKey<Player[] | null>(KEYS.players, null);
    if (!stored) {
      writeKey(KEYS.players, DEFAULT_PLAYERS);
      return DEFAULT_PLAYERS;
    }
    return stored;
  },
  savePlayers(players: Player[]) {
    writeKey(KEYS.players, players);
  },

  getCoaches(): Coach[] {
    const stored = readKey<Coach[] | null>(KEYS.coaches, null);
    if (!stored) {
      writeKey(KEYS.coaches, DEFAULT_COACHES);
      return DEFAULT_COACHES;
    }
    return stored;
  },
  saveCoaches(coaches: Coach[]) {
    writeKey(KEYS.coaches, coaches);
  },

  getNotices(): Notice[] {
    const stored = readKey<Notice[] | null>(KEYS.notices, null);
    if (!stored) {
      writeKey(KEYS.notices, DEFAULT_NOTICES);
      return DEFAULT_NOTICES;
    }
    return stored;
  },
  saveNotices(notices: Notice[]) {
    writeKey(KEYS.notices, notices);
  },

  getEnquiries(): Enquiry[] {
    const stored = readKey<Enquiry[] | null>(KEYS.enquiries, null);
    if (!stored) {
      const defaults: Enquiry[] = [
        {
          id: "eq1",
          name: "Gurpreet Singh",
          email: "gurpreet@example.com",
          phone: "9876543210",
          childAge: "11",
          message: "My son is very interested in football. Can you please share the trial schedule?",
          status: "new",
          createdAt: new Date(Date.now() - 86400000 * 0.5).toISOString(),
        },
        {
          id: "eq2",
          name: "Pooja Sharma",
          email: "pooja.sharma@example.com",
          phone: "9812345678",
          childAge: "9",
          message: "Looking for U-10 batch timings and fees structure.",
          status: "new",
          createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
        },
        {
          id: "eq3",
          name: "Harjit Kaur",
          email: "harjit.kaur@example.com",
          phone: "9988776655",
          childAge: "13",
          message: "",
          status: "read",
          createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
        },
        {
          id: "eq4",
          name: "Rajinder Verma",
          email: "rajinder.verma@example.com",
          phone: "8765432109",
          childAge: "15",
          message: "Is there a senior academy batch available for 15 year olds preparing for state trials?",
          status: "resolved",
          createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
        },
      ];
      writeKey(KEYS.enquiries, defaults);
      return defaults;
    }
    return stored;
  },
  saveEnquiry(enquiry: Omit<Enquiry, "id" | "status" | "createdAt">) {
    const all = store.getEnquiries();
    const newOne: Enquiry = {
      ...enquiry,
      id: genId(),
      status: "new",
      createdAt: new Date().toISOString(),
    };
    writeKey(KEYS.enquiries, [newOne, ...all]);
  },
  saveEnquiries(enquiries: Enquiry[]) {
    writeKey(KEYS.enquiries, enquiries);
  },
};

export function genId(): string {
  return Math.random().toString(36).slice(2, 10);
}
