import { Sweet, useSweetStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

interface SweetCardProps {
  sweet: Sweet;
}

export function SweetCard({ sweet }: SweetCardProps) {
  const { purchaseSweet, user } = useSweetStore();
  const { toast } = useToast();

  const handlePurchase = () => {
    if (!user) {
      toast({
        title: "Please login",
        description: "You need to be logged in to make a purchase.",
        variant: "destructive",
      });
      return;
    }
    purchaseSweet(sweet.id);
    toast({
      title: "Sweet added!",
      description: `You purchased a ${sweet.name}.`,
      className: "bg-primary text-primary-foreground border-none",
    });
  };

  const isOutOfStock = sweet.quantity === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden border-none shadow-sm hover:shadow-lg transition-shadow duration-300 h-full flex flex-col bg-card/50 backdrop-blur-sm">
        <div className="aspect-square relative overflow-hidden bg-muted/20">
          <img 
            src={sweet.image} 
            alt={sweet.name} 
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
          />
          {!isOutOfStock && (
             <Badge className="absolute top-3 right-3 bg-white/90 text-foreground shadow-sm hover:bg-white">
               {sweet.quantity} left
             </Badge>
          )}
          {isOutOfStock && (
             <div className="absolute inset-0 bg-background/60 flex items-center justify-center backdrop-blur-[2px]">
               <Badge variant="destructive" className="text-lg px-4 py-1 rotate-[-12deg]">
                 SOLD OUT
               </Badge>
             </div>
          )}
        </div>
        
        <CardHeader className="p-4 pb-2">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-primary uppercase tracking-wider mb-1">{sweet.category}</p>
              <h3 className="font-display text-xl font-bold leading-tight text-foreground">{sweet.name}</h3>
            </div>
            <div className="font-display text-lg font-bold text-primary">
              ${sweet.price.toFixed(2)}
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-4 pt-0 flex-grow">
          <p className="text-sm text-muted-foreground line-clamp-2">
            {sweet.description}
          </p>
        </CardContent>
        
        <CardFooter className="p-4 pt-0 mt-auto">
          <Button 
            className="w-full rounded-full font-bold shadow-sm" 
            onClick={handlePurchase} 
            disabled={isOutOfStock}
            variant={isOutOfStock ? "outline" : "default"}
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            {isOutOfStock ? "Out of Stock" : "Purchase"}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
