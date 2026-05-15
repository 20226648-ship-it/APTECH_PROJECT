import ZeldaImg from "../assets/Zelda.jpg";
import EldenRingImg from "../assets/Elden_Ring.jpg";
import GodOfWarImg from "../assets/God_of_War_4.jpg";
import CyberpunkImg from "../assets/Cyberpunk.jpg";
import HadesImg from "../assets/Hades.jpg";
import MinecraftImg from "../assets/Minecraft.jpg";

export const GAMES = [
  {
    id: 1,
    title: "The Legend of Zelda: Breath of the Wild",
    label: "Adventure",
    image: ZeldaImg,
    description: "Step into a world of discovery, exploration, and adventure in The Legend of Zelda: Breath of the Wild, a boundary-breaking new game in the acclaimed series. Travel across vast fields, through forests, and to mountain peaks as you discover what has become of the kingdom of Hyrule in this stunning Open-Air Adventure.",
    banner: ZeldaImg,
    additionalInfo: "Winner of multiple Game of the Year awards, BotW is praised for its emergent gameplay and physics-based puzzles.",
    developer: "Nintendo EPD",
    releaseDate: "March 3, 2017",
    platforms: "Nintendo Switch, Wii U",
    genre: "Action-adventure",
    featured: true,
    features: [
      "Vast open-air environment to explore at your own pace",
      "Dynamic weather and day/night cycle",
      "Over 100 Shrines of Trials to discover and solve",
      "Innovative physics and chemistry engine"
    ]
  },
  {
    id: 2,
    title: "Elden Ring",
    label: "Action RPG",
    image: EldenRingImg,
    description: "The Golden Order has been broken. Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between. Traverse the breathtaking world on foot or on horseback, alone or online with other players, and fully immerse yourself in the grassy plains, suffocating swamps, and spiraling mountains.",
    banner: EldenRingImg,
    additionalInfo: "A monumental achievement in game design, merging the challenging combat of Souls games with a massive open world.",
    developer: "FromSoftware Inc.",
    releaseDate: "February 25, 2022",
    platforms: "PC, PS4, PS5, Xbox One, Xbox Series X/S",
    genre: "Action RPG",
    top: true,
    features: [
      "A vast world full of excitement and hidden secrets",
      "Customizable character with various weapons and magic",
      "Epic boss battles that test your skill and determination",
      "Multiplayer elements to explore together"
    ]
  },
  {
    id: 3,
    title: "God of War Ragnarök",
    label: "Action",
    image: GodOfWarImg,
    description: "From Santa Monica Studio comes the sequel to the critically acclaimed God of War (2018). Fimbulwinter is well underway. Kratos and Atreus must journey to each of the Nine Realms in search of answers as Asgardian forces prepare for a prophesied battle that will end the world.",
    banner: GodOfWarImg,
    additionalInfo: "A deeply personal story about a father and son, set against the backdrop of Norse mythology's end.",
    developer: "Santa Monica Studio",
    releaseDate: "November 9, 2022",
    platforms: "PS4, PS5",
    genre: "Action-adventure",
    features: [
      "Explore all Nine Realms of Norse mythology",
      "Visceral and fluid combat with the Leviathan Axe",
      "Compelling narrative with high-quality voice acting",
      "Stunning visuals and zero-cut camera direction"
    ]
  },
  {
    id: 4,
    title: "Cyberpunk 2077",
    label: "Open World RPG",
    image: CyberpunkImg,
    description: "Cyberpunk 2077 is an open-world, action-adventure story set in Night City, a megalopolis obsessed with power, glamour and body modification. You play as V, a mercenary outlaw going after a one-of-a-kind implant that is the key to immortality.",
    banner: CyberpunkImg,
    additionalInfo: "After numerous updates, Night City has become one of the most immersive environments in gaming.",
    developer: "CD Projekt Red",
    releaseDate: "December 10, 2020",
    platforms: "PC, PS4, PS5, Xbox One, Xbox Series X/S",
    genre: "Action RPG",
    rating: "86/100",
    features: [
      "Customizable body, skillset, and playstyle",
      "A massive city where your choices matter",
      "Next-gen graphics with full Ray Tracing support",
      "Deep RPG systems and character progression"
    ]
  },
  {
    id: 5,
    title: "Hades",
    label: "Roguelike",
    image: HadesImg,
    description: "As the immortal Prince of the Underworld, you'll wield the powers and mythic weapons of Olympus to break free from the clutches of the god of the dead himself, while growing stronger and unraveling more of the story with each unique escape attempt.",
    banner: HadesImg,
    additionalInfo: "Hades successfully blends fast-paced action with a deep, character-driven story that rewards failure.",
    developer: "Supergiant Games",
    releaseDate: "September 17, 2020",
    platforms: "PC, Switch, PS4, PS5, Xbox One, Xbox Series X/S",
    genre: "Roguelike",
    rating: "93/100",
    features: [
      "Fast-paced, hack-and-slash combat",
      "Infinite replayability with randomized runs",
      "Beautiful hand-painted environments",
      "Fully voiced cast of Olympian gods"
    ]
  },
  {
    id: 6,
    title: "Minecraft",
    label: "Sandbox",
    image: MinecraftImg,
    description: "Prepare for an adventure of limitless possibilities as you build, mine, battle mobs, and explore the ever-changing Minecraft landscape. Survive the night or build a work of art—in Creative Mode, the possibilities are infinite.",
    banner: MinecraftImg,
    additionalInfo: "A global phenomenon that encourages creativity, problem-solving, and collaboration.",
    developer: "Mojang Studios",
    releaseDate: "November 18, 2011",
    platforms: "Almost everything",
    genre: "Sandbox, Survival",
    rating: "93/100",
    features: [
      "Procedurally generated worlds with infinite terrain",
      "Two main modes: Survival and Creative",
      "Robust crafting system with hundreds of items",
      "Cross-platform play with friends across devices"
    ]
  }
];
