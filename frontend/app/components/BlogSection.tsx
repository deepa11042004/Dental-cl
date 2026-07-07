"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, User, ArrowRight, X, Clock } from "lucide-react";
import { usePublicDataStore } from "@/store/publicDataStore";
import { resolveImageUrl } from "@/lib/imageUrl";

function estimateReadTime(content: string) {
  const words = content.trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

export default function BlogSection() {
  const { blogs: posts, loading } = usePublicDataStore();
  const [selectedPost, setSelectedPost] = useState<typeof posts[0] | null>(null);

  if (!loading && posts.length === 0) return null;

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
          {loading &&
            Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="h-[380px] rounded-[24px] bg-white border border-slate-200/60 animate-pulse" />
            ))}

          {!loading &&
            posts.map((post, idx) => {
              const imgUrl = resolveImageUrl(post.featured_image);
              return (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  onClick={() => setSelectedPost(post)}
                  className="bg-white rounded-[24px] overflow-hidden border border-slate-200/60 hover:border-slate-350 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col group cursor-pointer"
                >
                  {/* Image */}
                  <div className="relative h-[200px] w-full overflow-hidden bg-slate-100">
                    {imgUrl && (
                      // eslint-disable-next-line @next/next/no-img-element -- backend-uploaded image, not next/image (see next.config.ts)
                      <img
                        src={imgUrl}
                        alt={post.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      />
                    )}
                    <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-white font-sans text-[10px] font-semibold flex items-center gap-1 shadow-sm">
                      <Clock className="w-3 h-3 text-accent" /> {estimateReadTime(post.content)}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Meta */}
                      <div className="flex items-center gap-4 text-slate-500 text-[11px] font-sans font-medium mb-3">
                        {post.publish_date && (
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" /> {post.publish_date}
                          </span>
                        )}
                        {post.author && (
                          <span className="flex items-center gap-1">
                            <User className="w-3.5 h-3.5" /> By {post.author.full_name}
                          </span>
                        )}
                      </div>

                      <h3 className="font-poppins font-bold text-base md:text-[17px] leading-snug text-text-primary group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>

                      {post.short_description && (
                        <p className="font-sans text-xs text-text-secondary mt-3 leading-relaxed line-clamp-3">
                          {post.short_description}
                        </p>
                      )}
                    </div>

                    {/* Read Link */}
                    <div className="mt-6 pt-4 border-t border-slate-100">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPost(post);
                        }}
                        className="font-poppins font-bold text-xs text-primary hover:text-primary-dark flex items-center gap-1 group/btn w-full justify-between"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>

                </motion.article>
              );
            })}
        </div>

      </div>

      {/* Article Detail Modal Overlay */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          >
            <div className="absolute inset-0 cursor-pointer" onClick={() => setSelectedPost(null)} />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-3xl max-h-[85vh] bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col z-10"
            >
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-black/85 text-white rounded-full transition-colors z-20"
                aria-label="Close article"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-y-auto flex-1 custom-scrollbar">
                {/* Header Image */}
                <div className="relative h-[280px] w-full bg-slate-100">
                  {resolveImageUrl(selectedPost.featured_image) && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={resolveImageUrl(selectedPost.featured_image)!}
                      alt={selectedPost.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <h3 className="font-poppins font-bold text-xl md:text-2xl mt-3 leading-snug">
                      {selectedPost.title}
                    </h3>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 md:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-150">
                    <div>
                      <h4 className="font-poppins font-bold text-[15px] text-text-primary">
                        {selectedPost.author?.full_name || "Aura Dental Editorial Team"}
                      </h4>
                    </div>

                    <div className="flex items-center gap-4 text-slate-500 text-xs font-sans">
                      {selectedPost.publish_date && (
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-slate-400" /> {selectedPost.publish_date}
                        </span>
                      )}
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-slate-400" /> {estimateReadTime(selectedPost.content)}
                      </span>
                    </div>
                  </div>

                  {/* Body Text */}
                  <div className="mt-6 font-sans text-sm text-text-secondary leading-relaxed space-y-4">
                    {selectedPost.content.split("\n\n").map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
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
