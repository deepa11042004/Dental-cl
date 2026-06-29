"use client";

import { motion } from "framer-motion";
import { Calendar, User, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function BlogSection() {
  const posts = [
    {
      title: "Understanding Dental Implants: Procedure, Timeline, and Costs",
      category: "Implants",
      date: "June 24, 2026",
      author: "Dr. Rohan Chandra",
      excerpt: "Thinking about dental implants? Learn what to expect during the implant surgery, the osseointegration timeline, and average costs in Delhi NCR.",
      img: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=400",
      tips: [
        "Avoid biting extremely hard foods directly with implant crowns.",
        "Clean around the implant crown using a soft interdental brush.",
        "Schedule clinical checks every 6 months to verify bone fusion."
      ]
    },
    {
      title: "Why Clear Aligners Are Replacing Traditional Metal Braces",
      category: "Aligners",
      date: "June 18, 2026",
      author: "Dr. Ananya Sharma",
      excerpt: "Discover how digital scans and customized thermoplastic alignment sheets allow you to straighten crooked teeth invisibly and comfortably.",
      img: "https://images.unsplash.com/photo-1513224502586-d1e602410265?auto=format&fit=crop&q=80&w=400",
      tips: [
        "Wear aligner trays for at least 20–22 hours daily.",
        "Rinse aligners under lukewarm water, never hot water.",
        "Always brush and floss before putting aligners back in."
      ]
    },
    {
      title: "Daily Oral Hygiene Practices to Prevent Cavities and Gum Diseases",
      category: "Oral Care",
      date: "June 10, 2026",
      author: "Dr. Kabir Malhotra",
      excerpt: "Expert clinical tips on correct brushing motions, clinical flossing, interdental cleaning, and how dietary sugar influences oral microflora.",
      img: "https://images.unsplash.com/photo-1447433589675-4adf5662007a?auto=format&fit=crop&q=80&w=400",
      tips: [
        "Brush twice daily using circular motions for 2 full minutes.",
        "Floss dental gaps daily to prevent interproximal decay.",
        "Use an alcohol-free mouthwash for gum line sterilization."
      ]
    },
  ];

  return (
    <section id="blog" className="py-24 bg-bg-alt">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs uppercase tracking-widest font-bold text-secondary">
            Insights & Guides
          </span>
          <h2 className="font-poppins font-bold text-3xl md:text-[40px] leading-tight text-text-primary mt-2">
            Latest Articles & Oral Tips
          </h2>
          <p className="font-sans text-text-secondary text-base mt-4">
            Stay updated with clinical insights, hygiene tips, and treatment breakthroughs written by our MDS dental specialists.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-[24px] overflow-hidden border border-slate-200/60 hover:border-slate-350 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col group"
            >
              {/* Image */}
              <div className="relative h-[200px] w-full overflow-hidden bg-slate-50">
                <Image
                  src={post.img}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-103 transition-transform duration-500"
                />
                {/* Category Tag */}
                <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-md px-3.5 py-1 rounded-lg text-white font-poppins text-xs font-bold shadow-sm">
                  {post.category}
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Meta */}
                  <div className="flex items-center gap-4 text-slate-500 text-[11px] font-sans font-medium mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5" /> By {post.author}
                    </span>
                  </div>

                  <h3 className="font-poppins font-bold text-base md:text-[17px] leading-snug text-text-primary group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="font-sans text-xs text-text-secondary mt-3 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Doctor's Oral Tips */}
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <span className="text-[10px] uppercase tracking-wider font-extrabold text-secondary font-sans block mb-2">
                      Doctor&apos;s Recommended Oral Tips:
                    </span>
                    <ul className="flex flex-col gap-1.5">
                      {post.tips.map((tip, tIdx) => (
                        <li key={tIdx} className="flex items-start gap-2 text-[11px] font-sans text-text-secondary leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-success mt-1.5 shrink-0" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Read Link */}
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <a
                    href="#blog"
                    className="font-poppins font-bold text-xs text-primary hover:text-primary-dark flex items-center gap-1 group/btn"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>

            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
