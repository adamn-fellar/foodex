// Foodex restaurant list

const restaurants = [
  // ===== Mexican =====
  {
    id: 1,
    name: "Flying Iguana Taqueria & Tequila Bar",
    cuisine: "Mexican",
    neighborhood: "Neptune Beach",
    address: "207 Atlantic Blvd",
    note: "An exciting fusion of Latin American cuisine, bold flavors, and creative cocktails, from eclectic tacos and unique entrées to an extensive additive-free tequila selection.",
    recipeSearch: "enchilada"
  },
  {
    id: 2,
    name: "Taco Libre",
    cuisine: "Mexican",
    neighborhood: "Jacksonville Beach",
    address: "14286 Beach Blvd",
    note: "Classic Mexican plates, drinks, & desserts with colorful murals & vibrant cantina-style interiors.",
    recipeSearch: "burrito"
  },
  {
    id: 3,
    name: "Casa Leon",
    cuisine: "Mexican",
    neighborhood: "Mayport Road",
    address: "2260 Mayport Rd",
    note: "Family-owned Mexican restaurant serving authentic cuisine and generous portions.",
    recipeSearch: "taco"
  },
  {
    id: 4,
    name: "1810 Tacos y Tequila",
    cuisine: "Mexican",
    neighborhood: "Jacksonville Beach (Marsh Landing)",
    address: "950 Marsh Landing Pkwy",
    note: "Authentic Mexican restaurant serving signature margaritas and specialty dishes like molcajete and tableside guacamole.",
    recipeSearch: "chilli"
  },

  // ===== Italian =====
  {
    id: 5,
    name: "Mezza Luna Ristorante",
    cuisine: "Italian",
    neighborhood: "Neptune Beach",
    address: "110 First St",
    note: "Italian seafood, wines & more in a woody, fireplace-adorned nook with a patio.",
    recipeSearch: "carbonara"
  },
  {
    id: 6,
    name: "Joseph's Pizza",
    cuisine: "Italian",
    neighborhood: "Atlantic Beach",
    address: "30 Ocean Blvd",
    note: "Longtime, family-friendly Italian joint popular for creative pies, pasta classics & gelato.",
    recipeSearch: "pizza"
  },
  {
    id: 7,
    name: "Catullo's Italian",
    cuisine: "Italian",
    neighborhood: "San Pablo",
    address: "1650-2 San Pablo Rd S",
    note: "Authentic Italian restaurant serving homemade pasta and signature pear fiocchi.",
    recipeSearch: "lasagne"
  },

  // ===== Japanese =====
  {
    id: 8,
    name: "Yamasaki Modern Sushi",
    cuisine: "Japanese",
    neighborhood: "Neptune Beach",
    address: "556 Atlantic Blvd",
    note: "Upscale Japanese restaurant offering creative sushi with premium fish imported from Japan.",
    recipeSearch: "teriyaki"
  },
  {
    id: 9,
    name: "Izakaya Ko",
    cuisine: "Japanese",
    neighborhood: "Jacksonville Beach",
    address: "1198 Beach Blvd, Unit 9",
    note: "Lively Japanese gastropub offering fresh sushi and charcoal-grilled yakitori.",
    recipeSearch: "katsu"
  },
  {
    id: 10,
    name: "O-Ku",
    cuisine: "Japanese",
    neighborhood: "Jacksonville Beach",
    address: "502 1st St N",
    note: "Beachside Japanese restaurant featuring ocean-view rooftop dining and seasonal sushi.",
    recipeSearch: "sushi"
  },

  // ===== Thai =====
  {
    id: 11,
    name: "Buddha Thai Bistro",
    cuisine: "Thai",
    neighborhood: "Jacksonville Beach",
    address: "301 10th Ave N",
    note: "Innovative presentations of Thai standards in inviting digs with exposed brick & hanging silks.",
    recipeSearch: "green curry"
  },
  {
    id: 12,
    name: "Simply Tasty Thai",
    cuisine: "Thai",
    neighborhood: "Mayport Road",
    address: "2292 Mayport Rd, Suite 8",
    note: "Thai & Filipino dishes & imported beer, served in a serene, sit-down setting with tables & booths.",
    recipeSearch: "massaman"
  },
  {
    id: 13,
    name: "Pinto Thai Bistro",
    cuisine: "Thai",
    neighborhood: "Jacksonville Beach",
    address: "756 3rd St S",
    note: "Cozy Thai bistro serving flavorful curries and noodle dishes.",
    recipeSearch: "pad see ew"
  },

  // ===== Indian =====
  {
    id: 14,
    name: "JaxSpice",
    cuisine: "Indian",
    neighborhood: "Jacksonville Beach",
    address: "311 3rd St N",
    note: "Popular outpost serving up curries & other familiar Indian dishes in a spacious, airy dining room.",
    recipeSearch: "chicken handi"
  },
  {
    id: 15,
    name: "Karma Indian Bistro",
    cuisine: "Indian",
    neighborhood: "Jacksonville Beach",
    address: "1708 3rd St N",
    note: "Punjabi-style curries, samosa chaat and kofta.",
    recipeSearch: "dal"
  },

  // ===== Chinese =====
  {
    id: 16,
    name: "Choi's Chinese Food",
    cuisine: "Chinese",
    neighborhood: "Atlantic Beach",
    address: "499 Mayport Rd",
    note: "Casual Chinese takeout spot known for generous portions and signature egg rolls.",
    recipeSearch: "kung pao"
  },
  {
    id: 17,
    name: "Chan's Chinese Restaurant",
    cuisine: "Chinese",
    neighborhood: "Jacksonville Beach",
    address: "35 11th St N",
    note: "Longtime beach takeout spot for combos and wonton soup.",
    recipeSearch: "wonton"
  },

  // ===== Greek =====
  {
    id: 18,
    name: "Olympia Cafe",
    cuisine: "Greek",
    neighborhood: "Atlantic Beach",
    address: "2550 Mayport Rd, Suite 5",
    note: "Family-run spot for gyros, spinach pie and Greek salad, plus pizza.",
    recipeSearch: "moussaka"
  },

  // ===== Vietnamese =====
  {
    id: 19,
    name: "Pho Viet",
    cuisine: "Vietnamese",
    neighborhood: "Atlantic Beach",
    address: "1447 Mayport Rd, Suite 5",
    note: "Family-owned pho shop with a slow-simmered bone broth.",
    recipeSearch: "vietnamese"
  },

  // ===== Irish =====
  {
    id: 20,
    name: "Culhane's Irish Pub",
    cuisine: "Irish",
    neighborhood: "Atlantic Beach",
    address: "967 Atlantic Blvd",
    note: "Irish pub classics like Dingle fish pie, Scotch eggs and shepherd's pie.",
    recipeSearch: "fish pie"
  },
  {
    id: 21,
    name: "Lynch's Irish Pub",
    cuisine: "Irish",
    neighborhood: "Jacksonville Beach",
    address: "514 1st St N",
    note: "Oceanfront-block pub with shepherd's pie, brisket and fish and chips.",
    recipeSearch: "irish stew"
  },

  // ===== American (burgers and seafood) =====
  {
    id: 22,
    name: "Poe's Tavern",
    cuisine: "American",
    neighborhood: "Atlantic Beach",
    address: "363 Atlantic Blvd",
    note: "Edgar Allan Poe-themed tavern known for its burgers.",
    recipeSearch: "burger"
  },
  {
    id: 23,
    name: "North Beach Fish Camp",
    cuisine: "American",
    neighborhood: "Neptune Beach",
    address: "100 First St",
    note: "Fresh seafood and crab cakes with Southern sides like collard greens.",
    recipeSearch: "clam chowder"
  },
  {
    id: 24,
    name: "Seafood Kitchen",
    cuisine: "American",
    neighborhood: "Atlantic Beach",
    address: "31 Royal Palms Dr",
    note: "Long-running family seafood house. Try the fried flounder or blackened fish.",
    recipeSearch: "fish"
  },
  {
    id: 25,
    name: "The Fish Company",
    cuisine: "American",
    neighborhood: "Atlantic Beach",
    address: "725-12 Atlantic Blvd",
    note: "Oysters, peel-and-eat shrimp, crab and house-made key lime pie.",
    recipeSearch: "prawn"
  }
];
