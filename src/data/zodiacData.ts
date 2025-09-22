import { ZodiacSign } from '@/types/iching';

export const zodiacSigns: ZodiacSign[] = [
  {
    animal: "Rat",
    element: "Water",
    personality: "Quick-witted, resourceful, versatile, kind. Rats tend to be clever and successful, but can be timid and restless.",
    years: [1900, 1912, 1924, 1936, 1948, 1960, 1972, 1984, 1996, 2008, 2020, 2032],
    compatibility: ["Dragon", "Monkey", "Ox"],
    incompatibility: ["Horse", "Rooster", "Rabbit"],
    luckyNumbers: [2, 3, 6, 8],
    luckyColors: ["Blue", "Gold", "Green"]
  },
  {
    animal: "Ox",
    element: "Earth",
    personality: "Diligent, dependable, strong, determined. Oxen are known for their patience and tireless work, but can be stubborn.",
    years: [1901, 1913, 1925, 1937, 1949, 1961, 1973, 1985, 1997, 2009, 2021, 2033],
    compatibility: ["Snake", "Rooster", "Rat"],
    incompatibility: ["Goat", "Horse", "Dog"],
    luckyNumbers: [1, 4, 9],
    luckyColors: ["White", "Yellow", "Green"]
  },
  {
    animal: "Tiger",
    element: "Wood",
    personality: "Brave, confident, competitive, unpredictable. Tigers are courageous and active people who love a challenge and adventure.",
    years: [1902, 1914, 1926, 1938, 1950, 1962, 1974, 1986, 1998, 2010, 2022, 2034],
    compatibility: ["Horse", "Dog", "Pig"],
    incompatibility: ["Monkey", "Snake", "Snake"],
    luckyNumbers: [1, 3, 4],
    luckyColors: ["Blue", "Grey", "Orange"]
  },
  // Add more zodiac signs as needed
];
