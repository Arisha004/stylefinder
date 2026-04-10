import { Outfit } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Heart, Share2 } from "lucide-react";
import { motion } from "framer-motion";

interface OutfitCardProps {
  outfit: Outfit;
  index: number;
}

export default function OutfitCard({ outfit, index }: OutfitCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="group relative overflow-hidden border-zinc-800 bg-zinc-900/40 backdrop-blur-md hover:border-zinc-700 transition-all duration-500">
        <div className="relative aspect-[3/4] overflow-hidden">
          <img 
            src={outfit.image} 
            alt={outfit.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-500">
            <Button size="icon" variant="secondary" className="rounded-full bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white hover:text-black">
              <Heart className="w-4 h-4" />
            </Button>
            <Button size="icon" variant="secondary" className="rounded-full bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white hover:text-black">
              <Share2 className="w-4 h-4" />
            </Button>
          </div>

          <div className="absolute bottom-4 left-4 right-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <Button className="w-full bg-white text-black hover:bg-zinc-200 rounded-full flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              Shop the Look
            </Button>
          </div>
        </div>

        <div className="p-5 space-y-3">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="text-lg font-bold text-white leading-tight">{outfit.name}</h4>
              <p className="text-sm text-zinc-400">{outfit.category}</p>
            </div>
            <span className="text-lg font-mono font-bold text-blue-400">Rs. {outfit.price.toLocaleString()}</span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {outfit.tags.map(tag => (
              <Badge key={tag} variant="outline" className="bg-zinc-800/50 border-zinc-700 text-zinc-400 text-[10px] uppercase tracking-wider">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
