import { useState, useRef } from "react";
import { Upload, Image as ImageIcon, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";

interface UploadSectionProps {
  onAnalyze: (image: string) => void;
}

export default function UploadSection({ onAnalyze }: UploadSectionProps) {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = () => {
    if (!image) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      onAnalyze(image);
    }, 3000);
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Card className="relative overflow-hidden border-border bg-card p-12 text-center border-2 shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)]">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
        
        <AnimatePresence mode="wait">
          {!image ? (
            <motion.div
              key="upload-prompt"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="space-y-8"
            >
              <div className="relative mx-auto w-24 h-24 bg-secondary rounded-3xl flex items-center justify-center shadow-inner group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                <Upload className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors group-hover:scale-110 duration-300" />
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-pink-500 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-500" />
              </div>
              
              <div>
                <h3 className="text-3xl font-black text-foreground mb-3 tracking-tightest uppercase">Heritage Silhouette</h3>
                <p className="text-muted-foreground text-lg max-w-md mx-auto font-medium leading-relaxed">Our neural engine will decode your silhouette and cultural context for a bespoke heritage experience.</p>
              </div>

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
              
              <Button 
                onClick={() => fileInputRef.current?.click()}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-10 py-7 rounded-2xl text-xl font-bold shadow-xl transition-all hover:scale-105 active:scale-95"
              >
                Select Portrait
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="preview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="relative mx-auto w-72 h-96 rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl group">
                <img src={image} alt="Preview" className="w-full h-full object-cover" />
                
                <AnimatePresence>
                  {isAnalyzing && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center text-white p-6"
                    >
                      <div className="relative">
                        <Loader2 className="w-16 h-16 animate-spin text-blue-500" />
                        <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-pink-500 animate-pulse" />
                      </div>
                      <div className="mt-6 space-y-2 text-center">
                        <p className="text-xl font-bold tracking-tight">Neural Scan Active</p>
                        <div className="flex gap-1 justify-center">
                          {[0, 1, 2].map(i => (
                            <motion.div 
                              key={i}
                              animate={{ opacity: [0.2, 1, 0.2] }}
                              transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                              className="w-1.5 h-1.5 bg-blue-400 rounded-full"
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <div className="flex gap-4 justify-center">
                <Button 
                  variant="outline" 
                  onClick={() => setImage(null)}
                  disabled={isAnalyzing}
                  className="border-border bg-secondary text-muted-foreground hover:bg-accent px-8 h-14 rounded-xl"
                >
                  Discard
                </Button>
                <Button 
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-10 h-14 rounded-xl font-bold shadow-lg shadow-blue-500/20"
                >
                  {isAnalyzing ? "Processing..." : "Generate Profile"}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
      
      <div className="mt-12 flex justify-center gap-12">
        {[
          { icon: ImageIcon, label: "Full Body" },
          { icon: CheckCircle2, label: "Clear Light" },
          { icon: Sparkles, label: "AI Ready" }
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-3 text-muted-foreground group">
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center border border-border group-hover:border-primary transition-colors">
              <item.icon className="w-4 h-4 group-hover:text-primary transition-colors" />
            </div>
            <span className="text-sm font-medium tracking-wide uppercase">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
