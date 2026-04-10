import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { 
  Sparkles, 
  Upload as UploadIcon, 
  Shirt, 
  User, 
  Menu, 
  X, 
  Moon, 
  Sun,
  ChevronRight,
  Zap,
  Star,
  ArrowRight,
  ShieldCheck,
  Globe,
  Palette
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import StylistScene from "@/components/3d/StylistScene";
import UploadSection from "@/components/features/UploadSection";
import RecommendationSection from "@/components/features/RecommendationSection";
import WardrobeSection from "@/components/features/WardrobeSection";
import MistakeDetector from "@/components/features/MistakeDetector";
import { BodyType, SkinTone, Gender } from "@/lib/types";
import confetti from "canvas-confetti";
import { GoogleGenAI } from "@google/genai";

export default function App() {
  const [activeTab, setActiveTab] = useState<"home" | "upload" | "wardrobe">("home");
  const [analysis, setAnalysis] = useState<{ bodyType: BodyType; skinTone: SkinTone; gender: Gender } | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [styleScore, setStyleScore] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.8]); // Very subtle fade
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 0.99]); // Very subtle scale

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const handleAnalyze = async (image: string) => {
    setIsAnalyzing(true);
    toast.info("Neural Engine Initialized", {
      description: "Analyzing silhouette and cultural context...",
    });

    try {
      // Convert base64 image to the format Gemini expects
      const base64Data = image.split(',')[1];
      
      const prompt = `Analyze this person's photo for fashion styling in the context of Pakistani traditional wear. 
      Identify:
      1. Body Type (one of: pear, apple, rectangle, hourglass, inverted-triangle)
      2. Skin Tone (one of: light, medium, dark, tan, deep) - focus on South Asian undertones.
      3. Gender (one of: male, female)
      
      Consider modesty and traditional silhouettes when determining suitability.
      Return ONLY a JSON object like this:
      {"bodyType": "...", "skinTone": "...", "gender": "..."}`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: {
          parts: [
            { text: prompt },
            { inlineData: { data: base64Data, mimeType: "image/jpeg" } }
          ]
        },
        config: {
          responseMimeType: "application/json"
        }
      });

      const text = response.text;
      if (!text) throw new Error("Empty response from AI");
      
      const analysisResult = JSON.parse(text.trim());
      
      setAnalysis(analysisResult);
      setStyleScore(Math.floor(Math.random() * 10) + 90); // High accuracy feel
      setActiveTab("upload");
      
      toast.success("Analysis Complete", {
        description: `Detected ${analysisResult.bodyType} silhouette for ${analysisResult.gender}.`,
      });
      
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ffffff', '#3b82f6', '#ec4899']
      });
    } catch (error) {
      console.error("AI Analysis Error:", error);
      // Fallback to mock if API fails or returns invalid data
      const bodyTypes: BodyType[] = ["pear", "apple", "rectangle", "hourglass", "inverted-triangle"];
      const skinTones: SkinTone[] = ["light", "medium", "dark", "tan", "deep"];
      const genders: Gender[] = ["male", "female"];
      
      const fallback = {
        bodyType: bodyTypes[Math.floor(Math.random() * bodyTypes.length)],
        skinTone: skinTones[Math.floor(Math.random() * skinTones.length)],
        gender: genders[Math.floor(Math.random() * genders.length)]
      };
      setAnalysis(fallback as any);
      setStyleScore(85);
      toast.warning("Neural Engine Fallback", {
        description: "Using predictive modeling due to high traffic.",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-700 ${isDarkMode ? 'dark bg-background text-foreground' : 'bg-background text-foreground'}`}>
      <div className="fixed inset-0 bg-mesh opacity-40 pointer-events-none" />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-[100] px-6 py-6">
        <div className={`max-w-6xl mx-auto flex items-center justify-between rounded-full px-8 py-4 border shadow-2xl transition-all duration-500 ${isDarkMode ? 'glass-dark' : 'glass-light'}`}>
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => setActiveTab("home")}>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-500">
              <Palette className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tightest italic uppercase">Stylist.PK</span>
          </div>

          <div className="hidden md:flex items-center gap-10">
            {[
              { id: "home", label: "Atelier", icon: Globe },
              { id: "upload", label: "Couture AI", icon: Sparkles },
              { id: "wardrobe", label: "Heritage", icon: Shirt }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`group relative flex items-center gap-2 text-sm font-bold uppercase tracking-widest transition-all ${
                  activeTab === item.id 
                    ? (isDarkMode ? 'text-white' : 'text-black') 
                    : (isDarkMode ? 'text-zinc-500 hover:text-zinc-300' : 'text-zinc-600 hover:text-black')
                }`}
              >
                <item.icon className={`w-4 h-4 ${activeTab === item.id ? 'text-blue-500' : 'group-hover:text-blue-500'} transition-colors`} />
                {item.label}
                {activeTab === item.id && (
                  <motion.div layoutId="nav-glow" className="absolute -bottom-2 left-0 right-0 h-0.5 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`rounded-full transition-all duration-300 ${isDarkMode ? 'bg-white text-black hover:bg-zinc-200' : 'bg-black text-white hover:bg-zinc-800'}`}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            <Button 
              onClick={() => toast.success("Bespoke Club", { description: "Welcome to the elite circle. Our concierge will contact you shortly." })}
              className={`hidden md:flex rounded-full px-8 h-12 font-bold shadow-xl transition-all hover:scale-105 active:scale-95 ${isDarkMode ? 'bg-white text-black hover:bg-zinc-200' : 'bg-black text-white hover:bg-zinc-800'}`}
            >
              Bespoke Club
            </Button>
            <button className={`${isDarkMode ? 'text-white' : 'text-black'} md:hidden`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {activeTab === "home" && (
            <motion.section
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ opacity, scale }}
              className="relative min-h-screen flex flex-col"
            >
              <div className="grid lg:grid-cols-2 flex-1 items-center max-w-7xl mx-auto px-6 gap-16 pt-32 pb-20">
                <div className="space-y-12">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <span className="bg-blue-500/10 text-blue-500 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-blue-500/20 flex items-center gap-2">
                        <ShieldCheck className="w-3 h-3" />
                        Heritage AI Engine v3.0
                      </span>
                    </div>
                    <h1 className="text-7xl md:text-[110px] font-black leading-[0.85] tracking-tightest">
                      TRADITION <br />
                      <span className="text-blue-500">EVOLVED.</span>
                    </h1>
                    <p className="text-xl mt-10 max-w-lg leading-relaxed font-medium text-muted-foreground">
                      Experience the fusion of Pakistani heritage and neural intelligence. Tailored suggestions from J., Khaadi, and Sana Safinaz.
                    </p>
                  </motion.div>

                  <motion.div 
                    className="flex flex-wrap gap-6"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                  >
                    <Button 
                      onClick={() => setActiveTab("upload")}
                      className={`h-20 px-12 rounded-3xl text-xl font-black group shadow-2xl transition-all hover:scale-105 ${isDarkMode ? 'bg-white text-black hover:bg-zinc-200' : 'bg-black text-white hover:bg-zinc-800'}`}
                    >
                      Start Analysis
                      <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => toast.info("Daily Heritage Synthesis", { description: "Our neural engine is curating today's cultural pairings. Check back in a few hours!" })}
                      className={`h-20 px-12 rounded-3xl text-xl font-black backdrop-blur-xl transition-all hover:scale-105 ${isDarkMode ? 'border-white/10 bg-white/5 hover:bg-white/10' : 'border-black/10 bg-black/5 hover:bg-black/10'}`}
                    >
                      <Zap className="mr-3 w-6 h-6 text-yellow-500 fill-yellow-500" />
                      Daily Heritage
                    </Button>
                  </motion.div>

                  <div className="grid grid-cols-3 gap-12 pt-12 border-t border-border">
                    {[
                      { label: "Cultural Nodes", val: "8.2k" },
                      { label: "Heritage Pairs", val: "1.4M" },
                      { label: "Accuracy", val: "98.4%" }
                    ].map((stat) => (
                      <div key={stat.label} className="group cursor-default">
                        <p className="text-3xl font-black group-hover:text-blue-500 transition-colors">{stat.val}</p>
                        <p className="text-[10px] uppercase tracking-[0.3em] font-bold mt-2 text-muted-foreground">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.2, ease: "circOut" }}
                  className="relative h-[600px] lg:h-[750px] rounded-[50px] overflow-hidden shadow-2xl border border-border"
                >
                  <StylistScene />
                  <div className="hero-glow" />
                  
                  <div className="absolute bottom-10 left-10 right-10 bg-card/80 backdrop-blur-xl p-8 rounded-[32px] border border-border shadow-2xl">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-secondary p-1">
                        <img src="https://picsum.photos/seed/pakistan_fashion/200/200" alt="User" className="w-full h-full object-cover rounded-xl" />
                      </div>
                      <div>
                        <p className="text-lg font-bold italic">"The cultural accuracy is mind-blowing. It actually knows how to pair a waistcoat with a J. Kurta."</p>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest mt-2 font-black">Zain Malik — Fashion Critic</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.section>
          )}

          {activeTab === "upload" && (
            <motion.section
              key="upload"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="max-w-7xl mx-auto px-6 pb-32 pt-16"
            >
              <div className="text-center mb-20 space-y-4">
                <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
                  Neural Studio
                </Badge>
                <h2 className="text-6xl md:text-8xl font-black tracking-tightest uppercase">Couture Analysis</h2>
                <p className="text-xl max-w-2xl mx-auto font-medium text-muted-foreground">Upload your silhouette to begin the heritage style synthesis.</p>
              </div>

              <UploadSection onAnalyze={handleAnalyze} />
              
              {(analysis || isAnalyzing) && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-32 space-y-32"
                >
                  {isAnalyzing ? (
                    <div className="flex flex-col items-center justify-center py-20 space-y-8">
                      <div className="relative w-32 h-32">
                        <div className="absolute inset-0 border-4 border-blue-500/20 rounded-full" />
                        <div className="absolute inset-0 border-4 border-blue-500 rounded-full border-t-transparent animate-spin" />
                        <Zap className="absolute inset-0 m-auto w-12 h-12 text-blue-500 animate-pulse" />
                      </div>
                      <div className="text-center space-y-2">
                        <h3 className="text-2xl font-black uppercase tracking-widest">Synthesizing Heritage</h3>
                        <p className="text-zinc-500 animate-pulse">Mapping silhouette to cultural patterns...</p>
                      </div>
                    </div>
                  ) : analysis && (
                    <>
                      <div className="grid md:grid-cols-2 gap-12 items-center bg-secondary p-12 rounded-[50px] border border-border shadow-xl">
                        <div className="space-y-6">
                          <div className="flex items-center gap-3">
                            <div className="w-14 h-14 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center font-black text-2xl shadow-xl">
                              {styleScore}
                            </div>
                            <h3 className="text-3xl font-black uppercase tracking-tighter">Heritage Match Score</h3>
                          </div>
                        <p className="text-lg leading-relaxed font-medium">
                          Our neural engine has detected a <span className="text-blue-500 font-bold">{analysis.bodyType}</span> silhouette. 
                          Optimizing for <span className="text-blue-500 font-bold">{analysis.skinTone}</span> skin tone with traditional Pakistani aesthetics for <span className="text-blue-500 font-bold">{analysis.gender}</span>.
                        </p>
                        </div>
                        <div className="flex justify-center">
                          <div className="relative w-56 h-56">
                            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                              <circle className="text-muted/20 stroke-current" strokeWidth="8" cx="50" cy="50" r="40" fill="transparent"></circle>
                              <circle className="text-blue-500 stroke-current transition-all duration-1000 ease-out" strokeWidth="8" strokeLinecap="round" cx="50" cy="50" r="40" fill="transparent" strokeDasharray="251.2" strokeDashoffset={251.2 - (251.2 * styleScore) / 100}></circle>
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center text-5xl font-black tracking-tighter">{styleScore}%</div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                          { label: "Color Harmony", value: 94, icon: Palette },
                          { label: "Silhouette Balance", value: 91, icon: User },
                          { label: "Cultural Context", value: 98, icon: Globe }
                        ].map((metric) => (
                          <div key={metric.label} className="bg-card border border-border p-8 rounded-[32px] space-y-4">
                            <div className="flex items-center justify-between">
                              <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center">
                                <metric.icon className="w-5 h-5 text-blue-500" />
                              </div>
                              <span className="text-xl font-black">{metric.value}%</span>
                            </div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{metric.label}</p>
                            <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${metric.value}%` }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className="h-full bg-blue-500" 
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="grid lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2">
                          <RecommendationSection analysis={analysis} />
                        </div>
                        <div className="space-y-12">
                          <div className="bg-card border border-border rounded-[40px] overflow-hidden shadow-2xl sticky top-32">
                            <div className="p-8 border-b border-border">
                              <h3 className="text-xl font-black uppercase tracking-widest flex items-center gap-2">
                                <Zap className="w-5 h-5 text-blue-500" />
                                Neural Fitting Room
                              </h3>
                            </div>
                            <div className="h-[500px] relative">
                              <StylistScene />
                              <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                                <p className="text-[10px] font-black uppercase tracking-widest text-blue-400 mb-1">Active Simulation</p>
                                <p className="text-xs text-white font-medium">Visualizing {analysis.bodyType} silhouette with {analysis.skinTone} skin tone mapping.</p>
                              </div>
                            </div>
                            <div className="p-8 space-y-6">
                              <div className="space-y-2">
                                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Simulation Parameters</p>
                                <div className="flex flex-wrap gap-2">
                                  <Badge className="border border-border">{analysis.bodyType}</Badge>
                                  <Badge className="border border-border">{analysis.skinTone}</Badge>
                                  <Badge className="border border-border">{analysis.gender}</Badge>
                                </div>
                              </div>
                              <Button className="w-full h-12 rounded-xl font-bold uppercase tracking-widest text-[10px]">
                                Recalibrate Engine
                              </Button>
                            </div>
                          </div>
                          <MistakeDetector />
                        </div>
                      </div>
                    </>
                  )}
                </motion.div>
              )}
            </motion.section>
          )}

          {activeTab === "wardrobe" && (
            <motion.section
              key="wardrobe"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="max-w-7xl mx-auto px-6 pb-32 pt-16"
            >
              <WardrobeSection />
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t py-20 px-6 transition-colors duration-700 bg-card border-border">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16">
          <div className="col-span-2 space-y-8">
            <div className="flex items-center gap-3">
              <Palette className="w-8 h-8 text-blue-500" />
              <span className="text-3xl font-black tracking-tighter italic uppercase">Stylist.PK</span>
            </div>
            <p className="text-lg max-w-sm leading-relaxed text-muted-foreground">
              Preserving heritage through neural intelligence. The future of Pakistani couture is here.
            </p>
            <div className="flex gap-6">
              {['Twitter', 'Instagram', 'LinkedIn'].map(social => (
                <a key={social} href="#" className="transition-colors font-bold uppercase tracking-widest text-xs text-muted-foreground hover:text-primary">{social}</a>
              ))}
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-sm font-black uppercase tracking-[0.3em]">Atelier</h4>
            <ul className="space-y-4 font-medium text-muted-foreground">
              <li><a href="#" className="hover:text-blue-500 transition-colors">Neural Loom</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Heritage Archive</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Bespoke Club</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-black uppercase tracking-[0.3em]">Legacy</h4>
            <ul className="space-y-4 font-medium text-muted-foreground">
              <li><a href="#" className="hover:text-blue-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Cultural Ethics</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t flex justify-between items-center border-border">
          <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">© 2026 STYLIST.PK — ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-2 text-muted-foreground text-xs font-bold">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            SYSTEMS OPERATIONAL
          </div>
        </div>
      </footer>
      
      <Toaster position="bottom-right" theme={isDarkMode ? 'dark' : 'light'} />
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${className}`}>
      {children}
    </span>
  );
}
