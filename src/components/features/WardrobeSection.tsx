import { useState } from "react";
import { 
  Plus, 
  Trash2, 
  Shirt, 
  Sparkles, 
  Layers, 
  Zap,
  AlertTriangle,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { MOCK_WARDROBE } from "@/lib/mockData";
import { WardrobeItem } from "@/lib/types";
import { toast } from "sonner";

function WardrobeItemCard({ item, index, isSelected, onToggle, onRemove }: { 
  item: WardrobeItem; 
  index: number; 
  isSelected: boolean;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
}) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = item.gallery || [item.image];

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ delay: index * 0.05 }}
      className="group relative"
    >
      <Card 
        onClick={() => onToggle(item.id)}
        className={`overflow-hidden border-2 rounded-[32px] transition-all duration-500 cursor-pointer ${
          isSelected 
            ? 'border-blue-500 bg-blue-500/5 shadow-[0_0_40px_rgba(59,130,246,0.2)]' 
            : 'border-border bg-card hover:border-accent'
        }`}
      >
        <div className="relative aspect-square overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img 
              key={currentImageIndex}
              src={images[currentImageIndex]} 
              alt={item.name} 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={`w-full h-full object-cover transition-transform duration-700 ${
                isSelected ? 'scale-110' : 'group-hover:scale-105'
              }`}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          
          {images.length > 1 && (
            <Button 
              size="icon" 
              variant="ghost" 
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity z-20"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}

          <div className="absolute top-4 right-4 flex gap-2 z-30">
            <Button 
              size="icon" 
              variant="destructive" 
              className="w-10 h-10 rounded-xl opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0"
              onClick={(e) => {
                e.stopPropagation();
                onRemove(item.id);
              }}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>

          {isSelected && (
            <div className="absolute top-4 left-4 z-30">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center shadow-lg">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
            </div>
          )}
        </div>
        
        <div className="p-6 space-y-2">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{item.category}</p>
          <h3 className="text-lg font-bold tracking-tight">{item.name}</h3>
        </div>
      </Card>
    </motion.div>
  );
}

export default function WardrobeSection() {
  const [items, setItems] = useState<WardrobeItem[]>(MOCK_WARDROBE);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [isMixing, setIsMixing] = useState(false);

  const toggleSelect = (id: string) => {
    setSelectedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
    setSelectedItems(prev => prev.filter(i => i !== id));
  };

  const handleMixMatch = () => {
    if (selectedItems.length < 2) return;
    setIsMixing(true);
    setTimeout(() => setIsMixing(false), 2000);
  };

  return (
    <div className="space-y-16">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8">
        <div className="space-y-4">
          <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
            Heritage Archive
          </Badge>
          <h2 className="text-6xl md:text-8xl font-black tracking-tightest uppercase">Your Wardrobe</h2>
          <p className="text-muted-foreground text-xl max-w-xl font-medium">Manage your personal collection and synthesize new combinations with Heritage AI.</p>
        </div>
        
        <div className="flex gap-4">
          <Button 
            onClick={handleMixMatch}
            disabled={selectedItems.length < 2 || isMixing}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white h-16 px-10 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-blue-500/20 disabled:opacity-50"
          >
            {isMixing ? (
              <Zap className="w-5 h-5 animate-pulse" />
            ) : (
              <>
                <Layers className="mr-3 w-5 h-5" />
                Mix & Match ({selectedItems.length})
              </>
            )}
          </Button>
          <Button 
            onClick={() => toast.info("Archive Expansion", { description: "The digital loom is preparing to scan your new garment. Feature coming soon!" })}
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-16 w-16 rounded-2xl shadow-xl cursor-pointer"
          >
            <Plus className="w-6 h-6" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        <AnimatePresence mode="popLayout">
          {items.map((item, index) => (
            <WardrobeItemCard 
              key={item.id}
              item={item}
              index={index}
              isSelected={selectedItems.includes(item.id)}
              onToggle={toggleSelect}
              onRemove={removeItem}
            />
          ))}
        </AnimatePresence>
      </div>

      {isMixing && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-2xl flex items-center justify-center p-6"
        >
          <div className="max-w-4xl w-full space-y-12 text-center">
            <div className="relative mx-auto w-32 h-32">
              <Zap className="w-full h-full text-blue-500 animate-pulse" />
              <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-20 animate-pulse" />
            </div>
            <div className="space-y-4">
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tightest">Neural Synthesis</h2>
              <p className="text-muted-foreground text-xl font-medium">Calculating optimal style pairings for your selected items...</p>
            </div>
            <div className="flex justify-center gap-8">
              {selectedItems.map((id, i) => (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="w-32 h-32 rounded-3xl overflow-hidden border-2 border-white/20"
                >
                  <img src={items.find(item => item.id === id)?.image} className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {items.length === 0 && (
        <div className="text-center py-32 space-y-8 bg-card rounded-[40px] border border-border">
          <div className="w-24 h-24 bg-secondary rounded-[32px] flex items-center justify-center mx-auto border border-border">
            <Shirt className="w-10 h-10 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl font-black uppercase tracking-tighter">Archive Empty</h3>
            <p className="text-muted-foreground max-w-md mx-auto font-medium">Your digital wardrobe is currently empty. Start by adding your favorite pieces.</p>
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 rounded-2xl font-bold">
            Add First Item
          </Button>
        </div>
      )}
    </div>
  );
}
