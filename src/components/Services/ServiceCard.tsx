"use client";

import { LucideIcon } from "lucide-react";
import PastelCard from "../ui/PastelCard";
import PastelTag from "../ui/PastelTag";
import { motion } from "framer-motion";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  category: "pink" | "lavender" | "peach";
  categoryLabel: string;
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  category,
  categoryLabel,
}: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <PastelCard className="h-full flex flex-col space-y-4 hover:shadow-xl transition-shadow">
        <div className="flex items-start justify-between">
          <div className="bg-white p-3 rounded-xl shadow-sm">
            <Icon className="w-8 h-8 text-rose" />
          </div>
          <PastelTag variant={category}>{categoryLabel}</PastelTag>
        </div>
        
        <div className="flex-grow space-y-2">
          <h3 className="text-xl font-bold text-text-dark">{title}</h3>
          <p className="text-text-gray leading-relaxed">{description}</p>
        </div>
        
        <button className="text-rose font-semibold hover:underline text-left">
          Learn More →
        </button>
      </PastelCard>
    </motion.div>
  );
}



