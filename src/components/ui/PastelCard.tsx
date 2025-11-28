import { ReactNode } from "react";

interface PastelCardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "pink" | "lavender" | "peach";
}

export default function PastelCard({ 
  children, 
  className = "", 
  variant = "default" 
}: PastelCardProps) {
  const variants = {
    default: "bg-soft-card",
    pink: "bg-pastel-pink",
    lavender: "bg-pastel-lavender",
    peach: "bg-pastel-peach",
  };

  return (
    <div className={`${variants[variant]} rounded-2xl shadow-md p-6 ${className}`}>
      {children}
    </div>
  );
}



