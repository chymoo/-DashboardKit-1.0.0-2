import { useState } from "react";
import { Search, ShoppingCart, Star } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ScrollToTop } from "../components/ScrollToTop";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

type MenuItem = {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  rating: number;
  image: string;
};

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Couscous with Seafood",
    description: "Fluffy semolina couscous with fresh shrimp, mussels, clams, and fish in a fragrant Tunisian spiced broth. ",
    price: "29.99",
    category: "Plate",
    rating: 4.8,
    image: "https://www.giallozafferano.fr/images/255-25557/couscous-aux-fruits-de-mer_1200x800.jpg",
  },
  {
    id: 2,
    name: "Kafteji with Liver",
    description: "Fried peppers, tomatoes, pumpkin, and tender spiced liver in traditional Tunisian style, served with harissa. ",
    price: "18.99",
    category: "Plate",
    rating: 4.5,
    image: "https://cuisine.nessma.tv/uploads/2/2026-03/f155ae344810f2730e894a0e24bc6248.png",
  },
  {
    id: 3,
    name: "Mloukhia",
    description: "Tender meat stewed with dried jute leaves, garlic, coriander, and harissa in a rich, aromatic Tunisian broth, traditionally served with bread.",
    price: "14.99",
    category: "Plate",
    rating: 4.7,
    image: "https://lh7-us.googleusercontent.com/l5BpnnqH0fjeUxwibCOGujcnmlIwdfZm9CvIA26rrm21tvrbE4mA1pEqOzD4vwRI-lWNTPWEKIoszcv-Vwlma41PgGH2WoTwVXFV137PeDdieuVo3dsW0HldL87G8kE6P7uHGXPZKfoCvZliHpbVTEU",
  },
  {
    id: 4,
    name: "Rouz Jerbi",
    description: "Fragrant rice cooked with vermicelli noodles, tomatoes, onions, and aromatic spices, traditionally topped with fish, shrimp, or lamb in Djerba style.",
    price: "12.99",
    category: "Plate",
    rating: 4.6,
    image: "https://www.treatshomemade.com/fr/recipes/djerbian-rice/featured_1.jpg",
  },
  {
    id: 5,
    name: "Tajine",
    description: "Eggs, chicken or lamb, potatoes, cheese, and parsley baked into a savory golden cake, Tunisian style.",
    price: "5.49",
    category: "Starter",
    rating: 4.1,
    image: "https://www.diversivore.com/wp-content/uploads/2020/09/Tajine-Maadnous-mobile-banner.jpg",
  },
  {
    id: 6,
    name: "Chorba Frik",
    description: "Spicy tomato-based soup with tender lamb or chicken, vermicelli, onions, and aromatic Tunisian spices, finished with fresh cilantro and a dash of harissa.",
    price: "9.99",
    category: "Starter",
    rating: 4.3,
    image: "https://mamanguide.com/wp-content/uploads/2026/02/Chorba-Frik.webp",
  },
  {
    id: 7,
    name: "Tuna Brik",
    description: "Crispy golden pastry filled with tuna, egg, capers, and parsley, fried to perfection in traditional Tunisian style.",
    price: "5.99",
    category: "Starter",
    rating: 4.9,
    image: "https://zwitafoods.com/cdn/shop/articles/Brik_4_1024x1024.png?v=1679956471",
  },
  {
    id: 8,
    name: "Assida zgougou",
    description: "Creamy pine nut pudding topped with whipped cream, almonds, pistachios, and colorful candied fruits, traditionally served for celebrations in Tunisia. ",
    price: "9.99",
    category: "Sweets",
    rating: 4.75,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4RSXFl5dA5Gnag-XlBQhvhJbOtHLULSu2jw&s",
  },
  {
    id: 9,
    name: "Masfouf",
    description: "Fluffy steamed couscous tossed with butter, sugar, raisins, almonds, and pistachios, often served with fresh fruits or milk",
    price: "5.99",
    category: "Sweets",
    rating: 4.15,
    image: "https://olyfo.com/wp-content/uploads/2026/02/23-1024x858.png",
  },
  {
    id: 10,
    name: "Tiramisu",
    description: "Creamy layers of coffee-soaked ladyfingers, rich mascarpone cheese, cocoa powder, and a hint of marsala wine — the classic Italian dessert.",
    price: "12.99",
    category: "Sweets",
    rating: 4.0,
    image: "https://www.bunsenburnerbakery.com/wp-content/uploads/2016/06/easy-tiramisu-square-29-735x735.jpg",
  },
  {
    id: 11,
    name: "Chapati Mahdia",
    description: "Soft, thin Tunisian flatbread from Mahdia, stuffed with tuna, boiled potatoes, hard-boiled eggs, olives, harissa, and drizzled with olive oil — a popular Tunisian street food sandwich.",
    price: "9.99",
    category: "Sandwiches",
    rating: 4.4,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0KjEcxc3E0QLfdoZM5Yhe7KlpVALfg3xOCA&s",
  },
  {
    id: 12,
    name: "Mlewi Wrap with Grilled Chicken",
    description: "Folded, pan-fried Mlewi bread filled with grilled chicken or beef escalope, melted cheese, harissa, and fresh salad — a savory Tunisian street food favorite. ",
    price: "11.99",
    category: "Sandwiches",
    rating: 4.9,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu3YH-WvLmMygYjW1ZlkxBuu--4cYmLn2G8A&s",
  },
];

const categories = ["All", "Plate", "Starter", "Sweets", "Sandwiches"];

export function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="relative bg-[#2d5016] text-white pt-32 pb-20 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Our Menu</h1>
          <p className="text-xl text-gray-200">
            Explore our delicious selection of dishes
          </p>
        </div>
      </section>

      {/* Filter and Search Section */}
      <section className="bg-white shadow-md sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-3 mb-6 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-full transition-all duration-200 ${
                  selectedCategory === category
                    ? "bg-[#2d5016] text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2d5016] focus:border-transparent shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Menu Items Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredItems.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No dishes found matching your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
                >
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-md">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                        <span className="text-sm font-semibold">{item.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {item.name}
                    </h3>
                    <p className="text-gray-600 mb-4 text-sm">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-[#2d5016]">
                        {item.price}
                      </span>
                      {/* Add to Cart Button
                      <button className="bg-[#2d5016] text-white p-3 rounded-full hover:bg-[#234012] transition-colors duration-200 shadow-md hover:shadow-lg">
                        <ShoppingCart size={20} />
                      </button>
                       */}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}