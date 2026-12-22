import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, X } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/products';
import type { BlogArticle } from '../types/store';

export function BlogSection() {
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  return (
    <section id="latest-blogs" className="bg-white py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-9 text-center">
          <div className="font-[family-name:var(--font-hand)] text-2xl sm:text-3xl font-bold text-[#6AAF50]">
            harvest guides &amp; insights
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#1F2021]">
            Latest Blogs
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {BLOG_ARTICLES.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#EFE8DC] bg-white shadow-2xs hover:border-[#6AAF50]/50 hover:shadow-md transition-all"
            >
              <div
                onClick={() => setActiveArticle(post)}
                className="relative aspect-[16/10] cursor-pointer overflow-hidden bg-[#F7F1E5]"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Exotic Crate Signature Date Stamp */}
                <div className="absolute top-3 left-3 flex flex-col items-center rounded-xl bg-white px-3 py-1.5 text-center shadow-sm">
                  <span className="font-[family-name:var(--font-display)] text-base font-extrabold leading-none text-[#1F2021]">
                    {post.day}
                  </span>
                  <span className="text-[10px] font-bold uppercase text-[#6AAF50]">
                    {post.month} {post.year}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-2.5 p-5">
                <div className="flex items-center justify-between text-[11px] font-bold tracking-wide text-[#3F730A] uppercase">
                  <span>{post.category}</span>
                  <span className="text-[#7A7A7A]">{post.readTime}</span>
                </div>

                <h3
                  onClick={() => setActiveArticle(post)}
                  className="m-0 cursor-pointer font-[family-name:var(--font-display)] text-lg font-bold leading-snug text-[#1F2021] group-hover:text-[#6AAF50] transition-colors"
                >
                  {post.title}
                </h3>

                <p className="text-xs sm:text-sm leading-relaxed text-[#7A7A7A]">
                  {post.excerpt}
                </p>

                <div className="mt-auto pt-2">
                  <button
                    onClick={() => setActiveArticle(post)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F2021] hover:text-[#6AAF50] transition-colors cursor-pointer"
                  >
                    Read more <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setActiveArticle(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#EFE8DC] pb-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6AAF50] uppercase">
                  <BookOpen size={13} /> {activeArticle.category} · {activeArticle.day}{' '}
                  {activeArticle.month} {activeArticle.year}
                </div>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#1F2021]">
                  {activeArticle.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#EFE8DC] text-[#1F2021] hover:bg-[#F8F9FA] cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              className="mt-5 aspect-[16/9] w-full rounded-2xl object-cover"
            />

            <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-[#414141]">
              {activeArticle.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
