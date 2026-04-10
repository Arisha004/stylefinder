import { useState, useMemo, useEffect } from "react";
import { 
  Filter, 
  Sparkles, 
  ChevronRight, 
  Heart, 
  ShoppingBag,
  Wind,
  Zap,
  AlertTriangle,
  ChevronLeft,
  X,
  CheckCircle2,
  Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { motion, AnimatePresence } from "framer-motion";
import { MOCK_OUTFITS } from "@/lib/mockData";
import { BodyType, SkinTone, Gender, Occasion, Outfit } from "@/lib/types";
import { toast } from "sonner";

interface RecommendationSectionProps {
  analysis: { bodyType: BodyType; skinTone: SkinTone; gender: Gender } | null;
}

function OutfitCard({ outfit, index, analysis, likedOutfits, onLike, onAddToCart, onViewDetails }: { 
  outfit: Outfit; 
  index: number; 
  analysis: any; 
  likedOutfits: string[];
  onLike: (id: string, name: string) => void;
  onAddToCart: (name: string) => void;
  onViewDetails: (outfit: Outfit) => void;
}) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = outfit.gallery || [outfit.image];

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
      className="group relative"
    >
      <Card className="overflow-hidden border-border bg-card rounded-[40px] border-2 transition-all duration-500 group-hover:border-blue-500/30 group-hover:shadow-[0_20px_80px_-20px_rgba(59,130,246,0.3)]">
        <div className="relative aspect-[4/5] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img 
              key={currentImageIndex}
              src={images[currentImageIndex]} 
              alt={outfit.name} 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
          
          {/* Slider Controls */}
          {images.length > 1 && (
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
              <Button 
                size="icon" 
                variant="ghost" 
                onClick={prevImage}
                className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-white/20"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
              <Button 
                size="icon" 
                variant="ghost" 
                onClick={nextImage}
                className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-white/20"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>
          )}

          {/* Slider Dots */}
          {images.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
              {images.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-1 rounded-full transition-all duration-300 ${
                    i === currentImageIndex ? 'w-6 bg-blue-500' : 'w-2 bg-white/30'
                  }`} 
                />
              ))}
            </div>
          )}
          
          {/* Badges */}
          <div className="absolute top-6 left-6 flex flex-col gap-2 z-20">
            <Badge className="bg-white/10 backdrop-blur-md border-white/20 text-white font-black uppercase tracking-widest text-[9px] px-3 py-1">
              {outfit.category}
            </Badge>
            {analysis && (
              <Badge className="bg-blue-500/20 backdrop-blur-md border-blue-500/30 text-blue-400 font-black uppercase tracking-widest text-[9px] px-3 py-1 flex items-center gap-1">
                <Zap className="w-2.5 h-2.5 fill-blue-400" />
                AI Match
              </Badge>
            )}
          </div>

          {/* Price Tag */}
          <div className="absolute top-6 right-6 bg-background/80 backdrop-blur-md px-4 py-2 rounded-2xl font-black text-sm shadow-xl z-20">
            Rs. {outfit.price.toLocaleString()}
          </div>

          {/* Hover Actions */}
          <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-10 group-hover:translate-y-0 z-20">
            <Button 
              size="icon" 
              onClick={() => onAddToCart(outfit.name)}
              className="w-14 h-14 rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 shadow-2xl cursor-pointer"
            >
              <ShoppingBag className="w-6 h-6" />
            </Button>
            <Button 
              size="icon" 
              variant="outline" 
              onClick={() => onLike(outfit.id, outfit.name)}
              className={`w-14 h-14 rounded-2xl border-white/20 backdrop-blur-md transition-colors cursor-pointer ${
                likedOutfits.includes(outfit.id) ? 'bg-pink-500 text-white border-pink-500' : 'bg-black/40 text-white hover:bg-white/10'
              }`}
            >
              <Heart className={`w-6 h-6 ${likedOutfits.includes(outfit.id) ? 'fill-current' : ''}`} />
            </Button>
          </div>
        </div>

        <div className="p-8 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-500">{outfit.brand}</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{outfit.pattern}</span>
            </div>
            <h3 className="text-2xl font-black tracking-tight group-hover:text-blue-400 transition-colors leading-tight">{outfit.name}</h3>
            <p className="text-muted-foreground text-sm font-medium leading-relaxed line-clamp-2">
              {outfit.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {outfit.tags.map((tag, i) => (
              <span key={i} className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground bg-secondary px-3 py-1.5 rounded-lg border border-border">
                {tag}
              </span>
            ))}
          </div>

          <div className="pt-6 border-t border-border flex items-center justify-between">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Wind className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">{outfit.suitableFor.weather.join(", ")}</span>
            </div>
            <Button 
              variant="ghost" 
              onClick={() => onViewDetails(outfit)}
              className="text-blue-500 hover:text-blue-600 hover:bg-transparent p-0 font-black uppercase tracking-widest text-[10px] group/btn cursor-pointer"
            >
              View Details
              <ChevronRight className="ml-1 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

export default function RecommendationSection({ analysis }: RecommendationSectionProps) {
  const [gender, setGender] = useState<Gender>(analysis?.gender || "unisex");
  const [occasion, setOccasion] = useState<Occasion>("casual");
  const [budget, setBudget] = useState<number[]>([15000]);
  const [likedOutfits, setLikedOutfits] = useState<string[]>([]);
  const [selectedOutfit, setSelectedOutfit] = useState<Outfit | null>(null);

  useEffect(() => {
    if (analysis?.gender) {
      setGender(analysis.gender);
    }
  }, [analysis]);

  const filteredOutfits = useMemo(() => {
    return MOCK_OUTFITS.filter(outfit => {
      const matchGender = gender === "unisex" || outfit.suitableFor.gender === gender || outfit.suitableFor.gender === "unisex";
      const matchOccasion = outfit.suitableFor.occasions.includes(occasion);
      const matchBudget = outfit.price <= budget[0];
      
      if (analysis) {
        const bodyMatch = outfit.suitableFor.bodyTypes.includes(analysis.bodyType);
        const skinMatch = outfit.suitableFor.skinTones.includes(analysis.skinTone);
        return matchGender && matchOccasion && matchBudget && bodyMatch && skinMatch;
      }
      
      return matchGender && matchOccasion && matchBudget;
    });
  }, [gender, occasion, budget, analysis]);

  const handleAddToCart = (name: string) => {
    toast.success("Added to Atelier", {
      description: `${name} has been added to your collection.`,
    });
  };

  const handleToggleLike = (id: string, name: string) => {
    setLikedOutfits(prev => {
      const isLiked = prev.includes(id);
      if (isLiked) {
        toast.info("Removed from Favorites", { description: `${name} removed.` });
        return prev.filter(item => item !== id);
      } else {
        toast.success("Added to Favorites", { description: `${name} saved.` });
        return [...prev, id];
      }
    });
  };

  return (
    <div className="space-y-16">
      {/* Filter Bar */}
      <div className="bg-card p-8 rounded-[32px] border border-border shadow-2xl">
        <div className="flex flex-col lg:flex-row gap-12 items-center justify-between">
          <div className="flex flex-wrap gap-8 items-center">
            <div className="space-y-3">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Identity</p>
              <Tabs value={gender} onValueChange={(v) => setGender(v as Gender)} className="bg-secondary p-1 rounded-2xl border border-border">
                <TabsList className="bg-transparent border-none">
                  <TabsTrigger value="male" className="rounded-xl px-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold uppercase tracking-widest text-[10px] cursor-pointer">Male</TabsTrigger>
                  <TabsTrigger value="female" className="rounded-xl px-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold uppercase tracking-widest text-[10px] cursor-pointer">Female</TabsTrigger>
                  <TabsTrigger value="unisex" className="rounded-xl px-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold uppercase tracking-widest text-[10px] cursor-pointer">Unisex</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Atmosphere</p>
              <div className="flex flex-wrap gap-2">
                {(["casual", "university", "wedding", "office", "party"] as Occasion[]).map((occ) => (
                  <Button
                    key={occ}
                    variant={occasion === occ ? "default" : "outline"}
                    onClick={() => setOccasion(occ)}
                    className={`rounded-xl px-6 h-10 font-bold uppercase tracking-widest text-[10px] transition-all cursor-pointer ${
                      occasion === occ ? 'bg-primary text-primary-foreground' : 'border-border bg-secondary text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                    }`}
                  >
                    {occ}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full lg:w-64 space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Investment (PKR)</p>
              <span className="text-sm font-black text-blue-500">Rs. {budget[0].toLocaleString()}</span>
            </div>
            <Slider
              value={budget}
              onValueChange={(v: number[]) => setBudget(v)}
              max={50000}
              step={500}
              className="py-4"
            />
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        <AnimatePresence mode="popLayout">
          {filteredOutfits.map((outfit, index) => (
            <OutfitCard 
              key={outfit.id}
              outfit={outfit}
              index={index}
              analysis={analysis}
              likedOutfits={likedOutfits}
              onLike={handleToggleLike}
              onAddToCart={handleAddToCart}
              onViewDetails={setSelectedOutfit}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Detailed View Modal */}
      <AnimatePresence>
        {selectedOutfit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
            onClick={() => setSelectedOutfit(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="max-w-5xl w-full bg-card rounded-[48px] overflow-hidden border border-border shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <Button 
                size="icon" 
                variant="ghost" 
                onClick={() => setSelectedOutfit(null)}
                className="absolute top-8 right-8 w-12 h-12 rounded-full bg-secondary hover:bg-accent z-50"
              >
                <X className="w-6 h-6" />
              </Button>

              <div className="grid lg:grid-cols-2 h-[80vh] overflow-y-auto lg:overflow-hidden">
                <div className="relative h-[50vh] lg:h-full">
                  <img src={selectedOutfit.image} className="w-full h-full object-cover" alt={selectedOutfit.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>

                <div className="p-12 space-y-10 overflow-y-auto">
                  <div className="space-y-4">
                    <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
                      {selectedOutfit.brand}
                    </Badge>
                    <h2 className="text-5xl font-black tracking-tightest leading-none uppercase">{selectedOutfit.name}</h2>
                    <div className="flex items-center gap-4">
                      <span className="text-3xl font-black text-blue-500">Rs. {selectedOutfit.price.toLocaleString()}</span>
                      <Badge className="bg-secondary border border-border text-muted-foreground px-3 py-1 rounded-lg">
                        {selectedOutfit.pattern}
                      </Badge>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                    {selectedOutfit.description}
                  </p>

                  <div className="space-y-6">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Neural Compatibility</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-secondary p-6 rounded-3xl border border-border space-y-2">
                        <p className="text-[10px] font-black uppercase tracking-widest text-blue-500">Body Type</p>
                        <p className="font-bold">{selectedOutfit.suitableFor.bodyTypes.join(", ")}</p>
                      </div>
                      <div className="bg-secondary p-6 rounded-3xl border border-border space-y-2">
                        <p className="text-[10px] font-black uppercase tracking-widest text-blue-500">Skin Tone</p>
                        <p className="font-bold">{selectedOutfit.suitableFor.skinTones.join(", ")}</p>
                      </div>
                    </div>
                    
                    {selectedOutfit.suitableFor.stylistTip && (
                      <div className="bg-blue-500/5 p-6 rounded-3xl border border-blue-500/20 space-y-3">
                        <div className="flex items-center gap-2 text-blue-500">
                          <Sparkles className="w-4 h-4" />
                          <p className="text-[10px] font-black uppercase tracking-widest">Heritage Stylist Tip</p>
                        </div>
                        <p className="text-sm font-medium leading-relaxed italic">
                          "{selectedOutfit.suitableFor.stylistTip}"
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-4 pt-8">
                    <Button 
                      onClick={() => {
                        handleAddToCart(selectedOutfit.name);
                        setSelectedOutfit(null);
                      }}
                      className="flex-1 h-16 rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 font-black uppercase tracking-widest text-xs"
                    >
                      Add to Atelier
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => handleToggleLike(selectedOutfit.id, selectedOutfit.name)}
                      className={`w-16 h-16 rounded-2xl border-border transition-colors ${
                        likedOutfits.includes(selectedOutfit.id) ? 'bg-pink-500 text-white border-pink-500' : 'bg-secondary hover:bg-accent'
                      }`}
                    >
                      <Heart className={`w-6 h-6 ${likedOutfits.includes(selectedOutfit.id) ? 'fill-current' : ''}`} />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {filteredOutfits.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-32 space-y-6"
        >
          <div className="w-24 h-24 bg-secondary rounded-[32px] flex items-center justify-center mx-auto border border-border">
            <AlertTriangle className="w-10 h-10 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl font-black uppercase tracking-tighter">No Synthesis Found</h3>
            <p className="text-muted-foreground max-w-md mx-auto font-medium">Try adjusting your identity or atmosphere filters to discover new style pairings.</p>
          </div>
          <Button 
            variant="outline" 
            onClick={() => {
              setGender("unisex");
              setOccasion("casual");
              setBudget([15000]);
            }}
            className="rounded-2xl px-8 h-12 border-border hover:bg-secondary font-bold uppercase tracking-widest text-[10px] cursor-pointer"
          >
            Reset Filters
          </Button>
        </motion.div>
      )}
    </div>
  );
}
