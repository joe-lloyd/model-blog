export interface Figure {
  slug: string;
  image: string;
  width: number;
  height: number;
  x: number;
  floor: number;
  scale: number;
  hit: string;
}

export const FIGURES: Figure[] = [
  { slug: "40k-tyranids-red-terror", image: "red-terror", width: 745, height: 700, x: 5, floor: 25, scale: 46, hit: "70% 5%, 99% 83%, 96% 91%, 87% 95%, 77% 98%, 67% 99%, 53% 99%, 26% 94%, 17% 91%, 7% 87%, 1% 81%, 8% 37%, 39% 1%" },
  { slug: "40k-tyranids-lictor", image: "lictor", width: 512, height: 820, x: 17, floor: 21, scale: 58, hit: "95% 8%, 100% 82%, 93% 91%, 78% 96%, 60% 99%, 36% 99%, 21% 97%, 7% 92%, 0% 65%, 15% 14%, 21% 5%, 33% 0%, 88% 2%" },
  { slug: "40k-tyranids-hive-tyrant", image: "hive-tyrant", width: 772, height: 900, x: 31, floor: 20, scale: 64, hit: "1% 74%, 41% 8%, 53% 0%, 97% 12%, 100% 84%, 91% 95%, 79% 98%, 49% 100%, 36% 98%, 21% 95%, 12% 89%, 4% 80%" },
  { slug: "40k-tyranids-trygon", image: "trygon", width: 804, height: 1100, x: 50, floor: 17, scale: 82, hit: "7% 2%, 88% 0%, 100% 66%, 95% 75%, 79% 89%, 69% 95%, 57% 100%, 38% 100%, 2% 92%, 2% 27%, 6% 3%" },
  { slug: "40k-tyranids-zoanthrope-station-forge", image: "zoanthrope", width: 441, height: 820, x: 66, floor: 22, scale: 60, hit: "99% 92%, 85% 98%, 68% 100%, 46% 100%, 29% 97%, 0% 57%, 25% 14%, 52% 2%, 78% 9%, 89% 17%, 99% 33%" },
  { slug: "40k-tyranids-old-one-eye", image: "old-one-eye", width: 733, height: 720, x: 80, floor: 21, scale: 50, hit: "95% 38%, 100% 71%, 96% 81%, 87% 89%, 76% 94%, 68% 97%, 57% 99%, 34% 99%, 21% 97%, 12% 94%, 4% 87%, 1% 75%, 17% 18%, 21% 8%, 29% 1%, 71% 15%, 94% 36%" },
  { slug: "40k-tyranids-warriors-old-school", image: "warrior-old", width: 489, height: 680, x: 94, floor: 24, scale: 48, hit: "42% 1%, 56% 1%, 67% 6%, 77% 20%, 100% 88%, 91% 95%, 76% 99%, 53% 99%, 38% 98%, 26% 93%, 0% 33%, 7% 24%" },
  { slug: "40k-darkelves-nightmares", image: "nightmare", width: 299, height: 520, x: 26, floor: 9, scale: 32, hit: "1% 92%, 0% 1%, 52% 19%, 99% 52%, 75% 95%, 45% 99%, 22% 98%, 4% 95%" },
  { slug: "bloodbowl-blackorcs", image: "black-orc", width: 271, height: 540, x: 57.5, floor: 9, scale: 33, hit: "53% 1%, 78% 39%, 100% 94%, 80% 99%, 39% 99%, 20% 96%, 10% 73%, 0% 7%, 37% 0%" },
  { slug: "bloodbowl-woodelves", image: "wood-elf", width: 255, height: 480, x: 87.5, floor: 9, scale: 30, hit: "64% 9%, 100% 70%, 98% 86%, 86% 93%, 67% 98%, 35% 99%, 16% 96%, 1% 88%, 2% 74%, 19% 7%, 51% 0%, 64% 8%" },
  { slug: "bloodbowl-ogers", image: "ogre", width: 342, height: 540, x: 7, floor: 4, scale: 36, hit: "96% 23%, 98% 93%, 84% 97%, 69% 99%, 13% 99%, 5% 53%, 18% 19%, 36% 3%, 77% 0%, 90% 5%" },
  { slug: "40k-darkelves-archon", image: "archon", width: 593, height: 520, x: 17, floor: 2, scale: 34, hit: "0% 45%, 57% 1%, 67% 1%, 100% 56%, 75% 95%, 63% 99%, 52% 99%, 37% 91%, 5% 53%" },
  { slug: "bloodbowl-goblins", image: "troll", width: 412, height: 580, x: 36.5, floor: 3, scale: 40, hit: "45% 0%, 98% 44%, 91% 86%, 84% 94%, 71% 98%, 55% 99%, 21% 99%, 6% 97%, 0% 41%, 10% 25%, 35% 3%" },
  { slug: "bloodbowl-tombkings", image: "tomb-guardian", width: 346, height: 460, x: 47.5, floor: 1, scale: 28, hit: "7% 92%, 0% 44%, 8% 16%, 35% 1%, 49% 3%, 70% 12%, 83% 32%, 88% 49%, 100% 92%, 89% 97%, 74% 99%, 35% 99%, 20% 97%, 8% 94%" },
  { slug: "40k-orcs-warboss", image: "warboss", width: 518, height: 580, x: 67, floor: 2, scale: 39, hit: "36% 0%, 98% 32%, 61% 90%, 53% 97%, 43% 99%, 28% 99%, 17% 96%, 9% 89%, 3% 42%, 0% 15%, 6% 7%, 23% 3%" },
  { slug: "opr-havoc-brothers", image: "havoc", width: 546, height: 640, x: 79, floor: 3, scale: 40, hit: "0% 74%, 0% 58%, 37% 5%, 84% 9%, 100% 51%, 79% 94%, 66% 99%, 44% 99%, 32% 98%" },
  { slug: "bloodbowl-nobility", image: "nobility-ogre", width: 363, height: 520, x: 94, floor: 3, scale: 35, hit: "63% 2%, 94% 31%, 97% 42%, 99% 92%, 84% 98%, 69% 99%, 37% 99%, 24% 98%, 1% 23%, 7% 14%, 43% 0%" },
];
