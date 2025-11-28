"use client";

import { Calendar, ArrowRight } from "lucide-react";
import Section from "./ui/Section";
import SectionTitle from "./ui/SectionTitle";
import PastelCard from "./ui/PastelCard";
import PastelTag from "./ui/PastelTag";
import AnimatedContainer from "./ui/AnimatedContainer";
import { staggerChildren, staggerItem } from "@/lib/animations";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: "pink" | "lavender" | "peach";
  categoryLabel: string;
  readTime: string;
}

export default function BlogPreview() {
  const posts: BlogPost[] = [
    {
      id: 1,
      title: "Summer Skincare: Protecting Your Skin from UV Damage",
      excerpt: "Learn the essential steps to protect your skin during summer months and prevent long-term sun damage with expert-recommended products and practices.",
      date: "Nov 15, 2025",
      category: "pink",
      categoryLabel: "Skin Care",
      readTime: "5 min read",
    },
    {
      id: 2,
      title: "The Science Behind Chemical Peels: What You Need to Know",
      excerpt: "Discover how chemical peels work to rejuvenate your skin, what to expect during treatment, and why they're one of the most effective anti-aging solutions.",
      date: "Nov 10, 2025",
      category: "lavender",
      categoryLabel: "Treatments",
      readTime: "7 min read",
    },
    {
      id: 3,
      title: "Acne Myths Debunked: Separating Fact from Fiction",
      excerpt: "We're clearing up common misconceptions about acne causes and treatments. Learn what really works and what's just a myth in acne management.",
      date: "Nov 5, 2025",
      category: "peach",
      categoryLabel: "Education",
      readTime: "6 min read",
    },
  ];

  return (
    <Section className="bg-white" id="blog">
      <AnimatedContainer variants={staggerChildren}>
        <SectionTitle
          title="Latest from Our Blog"
          subtitle="Expert insights, skincare tips, and the latest in dermatology"
        />

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <AnimatedContainer key={post.id} variants={staggerItem}>
              <PastelCard className="h-full flex flex-col hover:scale-105 transition-transform cursor-pointer">
                {/* Image Placeholder */}
                <div className="bg-gradient-to-br from-pink via-lavender to-peach rounded-xl h-48 mb-4 flex items-center justify-center">
                  <span className="text-6xl">📝</span>
                </div>

                {/* Category Tag */}
                <div className="mb-3">
                  <PastelTag variant={post.category}>{post.categoryLabel}</PastelTag>
                </div>

                {/* Content */}
                <div className="flex-grow space-y-3">
                  <h3 className="text-xl font-bold text-text-dark leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-text-gray leading-relaxed">{post.excerpt}</p>
                </div>

                {/* Meta */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-pink">
                  <div className="flex items-center gap-2 text-sm text-text-gray">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <span className="text-sm text-text-gray">{post.readTime}</span>
                </div>

                {/* Read More Link */}
                <button className="mt-4 text-rose font-semibold hover:underline flex items-center gap-2 group">
                  Read More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </PastelCard>
            </AnimatedContainer>
          ))}
        </div>

        <AnimatedContainer variants={staggerItem}>
          <div className="text-center mt-12">
            <a
              href="#blog"
              className="inline-flex items-center gap-2 bg-rose text-white px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all hover:scale-105 shadow-md"
            >
              View All Articles
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </AnimatedContainer>
      </AnimatedContainer>
    </Section>
  );
}



