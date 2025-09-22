import { Trigram } from '@/types/iching';

export const trigrams: Trigram[] = [
  {
    id: 1,
    name: "Heaven",
    symbol: "☰",
    structure: [1, 1, 1],
    nature: "Creative",
    image: "Heaven",
    family: "Father",
    attribute: "Strong, creative, active"
  },
  {
    id: 2,
    name: "Lake",
    symbol: "☱",
    structure: [1, 1, 0], // yang, yang, yin
    nature: "Joyful",
    image: "Lake or Marsh",
    family: "Youngest Daughter",
    attribute: "Joy, pleasure, satisfaction"
  },
  {
    id: 3,
    name: "Fire",
    symbol: "☲",
    structure: [1, 0, 1], // yang, yin, yang
    nature: "Clinging",
    image: "Fire or Lightning",
    family: "Middle Daughter",
    attribute: "Clarity, dependence, intelligence"
  },
  {
    id: 4,
    name: "Thunder",
    symbol: "☳",
    structure: [1, 0, 0], // yang, yin, yin
    nature: "Arousing",
    image: "Thunder",
    family: "Eldest Son",
    attribute: "Initiative, action, stimulus"
  },
  {
    id: 5,
    name: "Wind",
    symbol: "☴",
    structure: [0, 1, 1], // yin, yang, yang
    nature: "Gentle",
    image: "Wind or Wood",
    family: "Eldest Daughter",
    attribute: "Penetrating, flexible, persistent"
  },
  {
    id: 6,
    name: "Water",
    symbol: "☵",
    structure: [0, 1, 0], // yin, yang, yin
    nature: "Dangerous",
    image: "Water",
    family: "Middle Son",
    attribute: "Danger, formlessness, depth"
  },
  {
    id: 7,
    name: "Mountain",
    symbol: "☶",
    structure: [0, 0, 1], // yin, yin, yang
    nature: "Keeping Still",
    image: "Mountain",
    family: "Youngest Son",
    attribute: "Stillness, steadiness, rest"
  },
  {
    id: 8,
    name: "Earth",
    symbol: "☷",
    structure: [0, 0, 0], // all yin lines
    nature: "Receptive",
    image: "Earth",
    family: "Mother",
    attribute: "Yielding, receptive, nurturing"
  }
];
