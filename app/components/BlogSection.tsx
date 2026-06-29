"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, User, ArrowRight, X, Clock, Award, CheckCircle } from "lucide-react";
import Image from "next/image";

export default function BlogSection() {
  const [selectedPost, setSelectedPost] = useState<number | null>(null);

  const posts = [
    {
      title: "Understanding Dental Implants: Procedure, Timeline, and Costs",
      category: "Implants",
      date: "June 24, 2026",
      readTime: "5 min read",
      author: "Dr. Rohan Chandra",
      docImg: "/images/doctor-rohan.png",
      docQual: "MDS (Prosthodontics & Implantology)",
      docSpec: "Senior Maxillofacial Implantologist",
      excerpt: "Thinking about dental implants? Learn what to expect during the implant surgery, the osseointegration timeline, and average costs in Delhi NCR.",
      img: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=600",
      content: "Dental implants represent the gold standard in modern dentistry for replacing missing teeth. They are bio-compatible titanium posts surgically positioned into the jawbone beneath your gums. Over a period of 3 to 6 months, a natural process called osseointegration occurs, where the bone fuses directly with the titanium post, creating a foundation as strong as a natural tooth root.\n\nOnce the implant has successfully integrated, a custom-designed zirconium or ceramic crown is attached via an abutment. This restoration matches your natural teeth in color, shape, and strength, restoring 100% chewing efficiency and aesthetic appeal.\n\nWhile dental implants require a surgical procedure, modern techniques like computer-guided surgery and local anesthesia make the treatment virtually pain-free. Implants also prevent bone loss in the jaw, preserving your youthful facial structure, and unlike traditional bridges, do not require the grinding down of healthy adjacent teeth.",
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
      readTime: "4 min read",
      author: "Dr. Ananya Sharma",
      docImg: "/images/doctor-ananya.png",
      docQual: "MDS (Orthodontics & Dentofacial Orthopedics)",
      docSpec: "Certified Clear Aligners & Invisalign Specialist",
      excerpt: "Discover how digital scans and customized thermoplastic alignment sheets allow you to straighten crooked teeth invisibly and comfortably.",
      img: "https://images.unsplash.com/photo-1513224502586-d1e602410265?auto=format&fit=crop&q=80&w=600",
      content: "Clear aligners are a revolutionary orthodontic treatment that corrects crooked, crowded, or spaced teeth using a series of customized, transparent, medical-grade plastic trays. Using our advanced intraoral 3D scanner, we create a precise digital replica of your teeth and simulate the step-by-step movement of your teeth before treatment even begins.\n\nUnlike traditional metal braces with brackets and wires, clear aligners are completely transparent and virtually invisible. They are also fully removable, allowing you to eat your favorite foods, brush, and floss normally, leading to significantly better gum health during treatment.\n\nEach set of aligners is worn for 20 to 22 hours a day and swapped for the next set in the series every 1 to 2 weeks. The gentle, controlled forces slowly shift your teeth into their perfect alignment, making it a highly comfortable, convenient, and aesthetically pleasing alternative to classic braces.",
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
      readTime: "3 min read",
      author: "Dr. Kabir Malhotra",
      docImg: "/images/doctor-kabir.png",
      docQual: "MDS (Conservative Dentistry & Endodontics)",
      docSpec: "Root Canal Specialist & Micro-Endodontist",
      excerpt: "Expert clinical tips on correct brushing motions, clinical flossing, interdental cleaning, and how dietary sugar influences oral microflora.",
      img: "/images/daily-oral-hygiene.png",
      content: "A bright, healthy smile starts with consistent and correct daily oral hygiene. Many dental issues, such as tooth decay and gum disease (periodontitis), are entirely preventable with the right habits. While brushing twice a day is a great start, the technique you use is what truly makes a difference.\n\nYou should brush using circular or sweeping motions at a 45-degree angle toward the gum line, rather than scrubbing back and forth, which can damage enamel and recede gums. A soft-bristled brush is highly recommended to protect your gums.\n\nFlossing once a day is equally critical because toothbrush bristles cannot reach the tight spaces between your teeth. When plaque accumulates in these interdental areas, it releases acids that erode enamel, leading to cavities. Using an alcohol-free mouthwash sweeps away remaining bacteria and keeps your breath fresh without drying out the sensitive oral tissues.",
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
              onClick={() => setSelectedPost(idx)}
              className="bg-white rounded-[24px] overflow-hidden border border-slate-200/60 hover:border-slate-350 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col group cursor-pointer"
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
                {/* Read Time Tag */}
                <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-white font-sans text-[10px] font-semibold flex items-center gap-1 shadow-sm">
                  <Clock className="w-3 h-3 text-accent" /> {post.readTime}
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
                      {post.tips.slice(0, 2).map((tip, tIdx) => (
                        <li key={tIdx} className="flex items-start gap-2 text-[11px] font-sans text-text-secondary leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-success mt-1.5 shrink-0" />
                          <span className="line-clamp-1">{tip}</span>
                        </li>
                      ))}
                      {post.tips.length > 2 && (
                        <li className="text-[10px] text-primary font-bold font-sans mt-0.5">
                          + {post.tips.length - 2} more clinical tips
                        </li>
                      )}
                    </ul>
                  </div>
                </div>

                {/* Read Link */}
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPost(idx);
                    }}
                    className="font-poppins font-bold text-xs text-primary hover:text-primary-dark flex items-center gap-1 group/btn w-full justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <Image
                        src={post.docImg}
                        alt={post.author}
                        width={20}
                        height={20}
                        className="rounded-full object-cover w-5 h-5 border border-slate-200"
                      />
                      <span>Read Article</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

            </motion.article>
          ))}
        </div>

      </div>

      {/* Article Detail Modal Overlay */}
      <AnimatePresence>
        {selectedPost !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          >
            {/* Click backdrop to close */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setSelectedPost(null)} />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-3xl max-h-[85vh] bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-black/85 text-white rounded-full transition-colors z-20"
                aria-label="Close article"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Scrollable Container */}
              <div className="overflow-y-auto flex-1 custom-scrollbar">
                {/* Header Image */}
                <div className="relative h-[280px] w-full bg-slate-50">
                  <Image
                    src={posts[selectedPost].img}
                    alt={posts[selectedPost].title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Category and Read time on image */}
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="bg-primary/95 text-white font-poppins text-xs font-bold px-3 py-1 rounded-lg">
                      {posts[selectedPost].category}
                    </span>
                    <h3 className="font-poppins font-bold text-xl md:text-2xl mt-3 leading-snug">
                      {posts[selectedPost].title}
                    </h3>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 md:p-8">
                  {/* Meta and Author Row */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-150">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20">
                        <Image
                          src={posts[selectedPost].docImg}
                          alt={posts[selectedPost].author}
                          fill
                          className="object-cover object-top"
                        />
                      </div>
                      <div>
                        <h4 className="font-poppins font-bold text-[15px] text-text-primary">
                          {posts[selectedPost].author}
                        </h4>
                        <p className="font-sans text-[11px] text-secondary font-medium">
                          {posts[selectedPost].docSpec}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 text-slate-500 text-xs font-sans">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-slate-400" /> {posts[selectedPost].date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-slate-400" /> {posts[selectedPost].readTime}
                      </span>
                    </div>
                  </div>

                  {/* Body Text */}
                  <div className="mt-6 font-sans text-sm text-text-secondary leading-relaxed space-y-4">
                    {posts[selectedPost].content.split("\n\n").map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>

                  {/* Expert Advice / Oral Tips Highlight box */}
                  <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-2 mb-4">
                      <Award className="w-5 h-5 text-secondary" />
                      <h4 className="font-poppins font-bold text-[14px] text-text-primary uppercase tracking-wide">
                        Doctor&apos;s Recommended Daily Tips
                      </h4>
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {posts[selectedPost].tips.map((tip, tIdx) => (
                        <li key={tIdx} className="bg-white p-4 rounded-xl shadow-xs border border-slate-100 flex items-start gap-2.5">
                          <CheckCircle className="w-4 h-4 text-success mt-0.5 shrink-0" />
                          <span className="font-sans text-xs text-text-secondary leading-relaxed">
                            {tip}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Footer Modal Action */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-4">
                <span className="font-sans text-xs text-text-secondary">
                  Published by the Aura Dental Editorial Team
                </span>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="px-5 py-2 bg-primary hover:bg-primary-dark text-white rounded-xl font-poppins font-bold text-xs transition-colors"
                >
                  Close Article
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
