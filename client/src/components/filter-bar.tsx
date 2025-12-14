import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FilterBarProps {
  search: string;
  setSearch: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  priceRange: string;
  setPriceRange: (value: string) => void;
  categories: string[];
}

export function FilterBar({ 
  search, 
  setSearch, 
  category, 
  setCategory,
  priceRange,
  setPriceRange,
  categories 
}: FilterBarProps) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8 bg-card p-4 rounded-2xl shadow-sm border border-border/50">
      <div className="relative flex-grow">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder="Search for sweets..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 bg-muted/30 border-none focus-visible:ring-1 focus-visible:ring-primary rounded-xl"
        />
      </div>
      
      <div className="flex gap-2">
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-[160px] rounded-xl border-none bg-muted/30 focus:ring-1 focus:ring-primary">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map(c => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={priceRange} onValueChange={setPriceRange}>
          <SelectTrigger className="w-[160px] rounded-xl border-none bg-muted/30 focus:ring-1 focus:ring-primary">
            <SelectValue placeholder="Price Range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Prices</SelectItem>
            <SelectItem value="under-5">Under $5</SelectItem>
            <SelectItem value="5-10">$5 - $10</SelectItem>
            <SelectItem value="over-10">Over $10</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
