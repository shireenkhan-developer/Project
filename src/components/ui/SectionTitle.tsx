interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionTitle({ 
  title, 
  subtitle, 
  align = "center" 
}: SectionTitleProps) {
  const alignClass = align === "center" ? "text-center" : "text-left";

  return (
    <div className={`mb-12 ${alignClass}`}>
      <h2 className="text-4xl md:text-5xl font-bold text-text-dark mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-text-gray max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}



