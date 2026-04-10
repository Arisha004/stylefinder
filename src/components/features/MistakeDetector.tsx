import { AlertTriangle, Info, CheckCircle2, ShieldAlert, Sparkles, Lightbulb } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function MistakeDetector() {
  const MISTAKES = [
    {
      title: "Dupatta Draping",
      description: "For formal events, avoid a messy dupatta drape. A neatly pinned shoulder drape or a 'seedha pallu' style adds instant sophistication to your shalwar kameez.",
      type: "warning",
      icon: ShieldAlert,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20"
    },
    {
      title: "Lawn Pattern Mixing",
      description: "Avoid pairing a heavily busy digital print kameez with a similarly loud printed trouser. Balance the look with a solid-colored bottom to let the shirt shine.",
      type: "info",
      icon: Info,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20"
    },
    {
      title: "Waistcoat Fit",
      description: "When wearing a waistcoat over a kurta, ensure the armholes aren't too tight. A well-fitted waistcoat should sit flat against your chest without pulling.",
      type: "tip",
      icon: Sparkles,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      border: "border-purple-500/20"
    }
  ];

  return (
    <div className="space-y-12">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Badge className="bg-purple-500/10 text-purple-500 border-purple-500/20 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
            Neural Guard
          </Badge>
          <h2 className="text-4xl font-black tracking-tighter uppercase">Style Insights</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {MISTAKES.map((mistake, index) => (
          <motion.div
            key={mistake.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className={`h-full p-8 rounded-[32px] border-2 ${mistake.border} ${mistake.bg} backdrop-blur-xl relative overflow-hidden group hover:scale-[1.02] transition-transform duration-500`}>
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <mistake.icon className="w-24 h-24" />
              </div>
              
              <div className="relative space-y-6">
                <div className={`w-14 h-14 rounded-2xl ${mistake.bg} border ${mistake.border} flex items-center justify-center`}>
                  <mistake.icon className={`w-7 h-7 ${mistake.color}`} />
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-xl font-black tracking-tight">{mistake.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed font-medium">
                    {mistake.description}
                  </p>
                </div>

                <div className="pt-4">
                  <Badge variant="outline" className={`${mistake.border} ${mistake.color} text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-lg`}>
                    {mistake.type}
                  </Badge>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
