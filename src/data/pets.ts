export type Category = "Dogs" | "Cats" | "Birds" | "Fish" | "Small Pets"

export type Pet = {
  id: string
  name: string
  species: Category
  breed: string
  age: string
  price: number
  rating: number
  reviews: number
  badge?: string
  badgeColor?: string
  description: string
  traits: string[]
  image: string
  accent: string
}

const photo = (id: string) => `https://images.unsplash.com/${id}?w=900&q=80&auto=format&fit=crop`

export const pets: Pet[] = [
  {
    id: "bella",
    name: "Bella",
    species: "Dogs",
    breed: "Golden Retriever",
    age: "3 months",
    price: 1290,
    rating: 4.9,
    reviews: 128,
    badge: "Vaccinated",
    badgeColor: "green",
    description:
      "A sunshine-with-a-tail. Bella is leash-trained, adores children and will happily spend the whole afternoon fetching tennis balls.",
    traits: ["Friendly", "Kid-friendly", "Leash trained"],
    image: photo("photo-1543466835-00a7907e9de1"),
    accent: "#fde8d7",
  },
  {
    id: "max",
    name: "Max",
    species: "Dogs",
    breed: "French Bulldog",
    age: "4 months",
    price: 1850,
    rating: 4.8,
    reviews: 96,
    badge: "Popular",
    badgeColor: "volcano",
    description:
      "Compact, curious and built for city living. Max loves short walks, long naps and being the centre of attention.",
    traits: ["Apartment friendly", "Calm", "Good with cats"],
    image: photo("photo-1583337130417-3346a1be7dee"),
    accent: "#e4eee2",
  },
  {
    id: "luna",
    name: "Luna",
    species: "Dogs",
    breed: "Pug",
    age: "2 months",
    price: 1150,
    rating: 4.9,
    reviews: 74,
    badge: "New litter",
    badgeColor: "blue",
    description:
      "A compact comedian with a curly tail and a snore you can hear from the next room. Luna is playful, food-motivated and already knows how to sit for a treat.",
    traits: ["Playful", "Apartment friendly", "Loves laps"],
    image: photo("photo-1517849845537-4d257902454a"),
    accent: "#fdf3cf",
  },
  {
    id: "cooper",
    name: "Cooper",
    species: "Dogs",
    breed: "Border Collie",
    age: "5 months",
    price: 950,
    rating: 4.7,
    reviews: 61,
    description:
      "A gentle explorer with a nose for adventure. Cooper is crate-trained, learns new tricks in a afternoon and gets along with everyone he meets.",
    traits: ["Energetic", "Crate trained", "Sociable"],
    image: photo("photo-1587300003388-59208cc962cb"),
    accent: "#fbe3d6",
  },
  {
    id: "milo",
    name: "Milo",
    species: "Cats",
    breed: "British Shorthair",
    age: "3 months",
    price: 980,
    rating: 4.9,
    reviews: 152,
    badge: "Vet checked",
    badgeColor: "green",
    description:
      "A plush little gentleman with a purr like a motorbike. Milo is litter-trained and happy with quiet company.",
    traits: ["Independent", "Litter trained", "Quiet"],
    image: photo("photo-1514888286974-6c03e2ca1dba"),
    accent: "#e8e4f3",
  },
  {
    id: "cleo",
    name: "Cleo",
    species: "Cats",
    breed: "Domestic Shorthair",
    age: "4 months",
    price: 640,
    rating: 4.8,
    reviews: 88,
    description:
      "Cleo goes completely limp when you pick her up — hence the name. She follows her humans from room to room like a shadow.",
    traits: ["Affectionate", "Lap cat", "Good with kids"],
    image: photo("photo-1573865526739-10659fec78a5"),
    accent: "#e6eef5",
  },
  {
    id: "nala",
    name: "Nala",
    species: "Cats",
    breed: "Bengal",
    age: "2 months",
    price: 1340,
    rating: 4.7,
    reviews: 63,
    badge: "Rare",
    badgeColor: "purple",
    description:
      "A tiny leopard with endless energy. Nala needs climbing space, puzzle toys and a human who enjoys a good game of chase.",
    traits: ["Energetic", "Curious", "Loves heights"],
    image: photo("photo-1495360010541-f48722b34f7d"),
    accent: "#f7e4d8",
  },
  {
    id: "simba",
    name: "Simba",
    species: "Cats",
    breed: "Domestic Longhair",
    age: "4 months",
    price: 520,
    rating: 4.9,
    reviews: 47,
    description:
      "A mellow sunbeam with a very loud purr. Simba loves brush time, warm laundry and a window seat with a view.",
    traits: ["Mellow", "Fluffy", "Window watcher"],
    image: photo("photo-1596854407944-bf87f6fdd49e"),
    accent: "#f0e6da",
  },
  {
    id: "kiwi",
    name: "Kiwi",
    species: "Birds",
    breed: "Green-cheeked Conure",
    age: "5 months",
    price: 180,
    rating: 4.8,
    reviews: 41,
    badge: "Hand-tamed",
    badgeColor: "lime",
    description:
      "Kiwi whistles the first line of your favourite song and will happily perch on your shoulder while you work.",
    traits: ["Hand-tamed", "Whistles", "Social"],
    image: photo("photo-1552728089-57bdde30beb3"),
    accent: "#e9f2d9",
  },
  {
    id: "rio",
    name: "Rio",
    species: "Birds",
    breed: "Blue & Gold Macaw",
    age: "1 year",
    price: 1950,
    rating: 4.7,
    reviews: 29,
    description:
      "A showstopper with a heart as big as his wingspan. Rio is clever, loving and endlessly entertaining — best suited to a home that enjoys a little noise.",
    traits: ["Vocal", "Clever", "Bonded"],
    image: photo("photo-1452570053594-1b985d6ea890"),
    accent: "#fbe8cf",
  },
  {
    id: "finn",
    name: "Finn",
    species: "Fish",
    breed: "Fantail Goldfish",
    age: "4 months",
    price: 24,
    rating: 4.6,
    reviews: 57,
    badge: "Easy care",
    badgeColor: "cyan",
    description:
      "A cheerful little swimmer with a dramatic tail. Finn needs a spacious tank and a friend, and rewards you with a fluttery dance at feeding time.",
    traits: ["Beginner friendly", "Coldwater", "Active"],
    image: photo("photo-1522069169874-c58ec4b76be5"),
    accent: "#dceff2",
  },
  {
    id: "pearl",
    name: "Pearl",
    species: "Fish",
    breed: "Clownfish Pair",
    age: "3 months",
    price: 120,
    rating: 4.5,
    reviews: 34,
    description:
      "Two bright clownfish that bring instant life to a reef tank. Peaceful, curious and endlessly watchable as they dart between the anemones.",
    traits: ["Reef safe", "Peaceful", "Active"],
    image: photo("photo-1535591273668-578e31182c4f"),
    accent: "#dfeaf7",
  },
  {
    id: "thumper",
    name: "Thumper",
    species: "Small Pets",
    breed: "Holland Lop",
    age: "3 months",
    price: 160,
    rating: 4.9,
    reviews: 66,
    badge: "Bonded pair",
    badgeColor: "magenta",
    description:
      "Soft ears, soft heart. Thumper is litter-trained, loves parsley and will flop over beside you when he feels safe.",
    traits: ["Litter trained", "Gentle", "Indoor"],
    image: photo("photo-1585110396000-c9ffd4e4b308"),
    accent: "#f6e5ea",
  },
  {
    id: "peanut",
    name: "Peanut",
    species: "Small Pets",
    breed: "Syrian Hamster",
    age: "2 months",
    price: 45,
    rating: 4.7,
    reviews: 48,
    description:
      "A tiny night owl with very full cheeks. Peanut is used to handling and comes with a starter care guide.",
    traits: ["Handleable", "Nocturnal", "Independent"],
    image: photo("photo-1425082661705-1834bfd09dca"),
    accent: "#f7ecd8",
  },
]

export const categories: Category[] = ["Dogs", "Cats", "Birds", "Fish", "Small Pets"]
