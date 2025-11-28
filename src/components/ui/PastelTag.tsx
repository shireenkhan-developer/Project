interface PastelTagProps {
  children: React.ReactNode;
  variant?: "pink" | "lavender" | "peach";
}

export default function PastelTag({ children, variant = "pink" }: PastelTagProps) {
  const variants = {
    pink: "bg-pink text-rose",
    lavender: "bg-lavender text-purple-800",
    peach: "bg-peach text-orange-800",
  };

  return (
    <span className={`${variants[variant]} px-3 py-1 rounded-full text-sm font-medium`}>
      {children}
    </span>
  );
}



