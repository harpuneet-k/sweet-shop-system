import { useState } from "react";
import { useSweetStore } from "@/lib/store";
import { SweetCard } from "@/components/sweet-card";
import { FilterBar } from "@/components/filter-bar";
import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/hero_background_of_a_whimsical_sweet_shop.png";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { sweets } = useSweetStore();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");

  const categories = Array.from(new Set(sweets.map((s) => s.category)));

  const filteredSweets = sweets.filter((sweet) => {
    const matchesSearch = sweet.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || sweet.category === category;
    
    let matchesPrice = true;
    if (priceRange === "under-5") matchesPrice = sweet.price < 5;
    if (priceRange === "5-10") matchesPrice = sweet.price >= 5 && sweet.price <= 10;
    if (priceRange === "over-10") matchesPrice = sweet.price > 10;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[500px] w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Sweet Shop Hero" 
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-display font-bold text-white mb-6 drop-shadow-lg"
          >
            Welcome to Sweet Dreams
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl md:text-2xl text-white/90 mb-8 font-light max-w-2xl mx-auto"
          >
            Handcrafted confections that bring joy to every bite. 
            From artisan chocolates to fluffy cupcakes.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Button size="lg" className="rounded-full text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground border-none shadow-xl transition-transform hover:scale-105" onClick={() => {
              document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              Explore Sweets <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Shop Section */}
      <section id="shop-section" className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold text-foreground mb-4">Our Sweet Selection</h2>
          <p className="text-muted-foreground">Find your favorite treat below.</p>
        </div>

        <FilterBar 
          search={search} 
          setSearch={setSearch} 
          category={category} 
          setCategory={setCategory}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          categories={categories}
        />

        {filteredSweets.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSweets.map((sweet) => (
              <SweetCard key={sweet.id} sweet={sweet} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-muted/20 rounded-3xl border border-dashed border-border">
            <p className="text-xl text-muted-foreground font-display">No sweets found matching your criteria 🍩</p>
            <Button 
              variant="link" 
              onClick={() => {setSearch(""); setCategory("all"); setPriceRange("all")}}
              className="mt-2 text-primary"
            >
              Clear filters
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}
