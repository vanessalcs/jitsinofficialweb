import React, { useState, useEffect } from 'react';
import { INITIAL_NEWS } from '../constants';
import { NewsItem } from '../types';
import { subscribeToNews } from '../services/firebaseService';
import { SchoolLogo } from './SchoolLogo';
import { Newspaper, Calendar, ArrowRight, Tag, X, Share2, BookmarkCheck, ExternalLink } from 'lucide-react';

export const NewsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [activeNews, setActiveNews] = useState<NewsItem | null>(null);

  // 新闻由管理后台维护；后台尚未接管时，沿用网站内置的新闻。
  const [allNews, setAllNews] = useState<NewsItem[]>(INITIAL_NEWS);
  useEffect(() => {
    const unsubscribe = subscribeToNews((items) => setAllNews(items === null ? INITIAL_NEWS : items));
    return unsubscribe;
  }, []);

  const categories = ['全部', '学术成就', '校务公告', '学生活动', '文娱体育', '外界交流'];

  const filteredNews = selectedCategory === '全部'
    ? allNews
    : allNews.filter(n => n.category === selectedCategory);

  return (
    <section id="news" className="relative overflow-hidden pt-16 bg-white">
      <div className="relative container mx-auto px-4 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-jitsin-blue text-xs font-bold tracking-wider uppercase mb-2">
              <Newspaper className="w-4 h-4" />
              <span>Campus News & Updates</span>
            </div>
            <h2 className="text-3xl font-bold font-serif text-stone-900">
              校内最新新闻与动态
            </h2>
            <p className="text-stone-500 text-sm mt-1 max-w-xl">
              展示日新学子学术风采、校园文化艺术、重大校政举措与社会各界互动交流。
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-jitsin-red text-white shadow-sm'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredNews.length === 0 && (
          <div className="text-center text-sm text-stone-500 py-12 bg-white/60 backdrop-blur-[1px] rounded-2xl border border-stone-200">
            暂无相关新闻，敬请期待。
          </div>
        )}

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNews.map((news) => (
            <article
              key={news.id}
              onClick={() => setActiveNews(news)}
              className="group bg-stone-50 rounded-2xl overflow-hidden border border-stone-200/80 hover:shadow-xl hover:border-amber-300 transition-all duration-300 flex flex-col cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-stone-200">
                {news.image ? (
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-stone-100 to-stone-300">
                    <SchoolLogo size="xl" className="opacity-70" />
                  </div>
                )}
                <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-jitsin-red text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
                  <Tag className="w-3 h-3 text-amber-500" />
                  {news.category}
                </span>
                {news.featured && (
                  <span className="absolute top-3 right-3 bg-amber-500 text-stone-950 font-bold text-[10px] px-2 py-0.5 rounded shadow">
                    焦点要闻
                  </span>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-stone-400 mb-2.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{news.date}</span>
                  </div>
                  <h3 className="font-bold font-serif text-lg text-stone-900 group-hover:text-jitsin-red transition-colors line-clamp-2 leading-snug mb-3">
                    {news.title}
                  </h3>
                  <p className="text-stone-600 text-sm line-clamp-3 leading-relaxed mb-4">
                    {news.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-200/60 flex items-center justify-between text-xs font-semibold text-jitsin-red">
                  <span>查看完整报道</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* News Detail Modal */}
        {activeNews && (
          <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-200 border border-stone-100">
              <div className="relative aspect-video w-full overflow-hidden bg-stone-900">
                {activeNews.image ? (
                  <img
                    src={activeNews.image}
                    alt={activeNews.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-stone-700 to-stone-900">
                    <SchoolLogo size="xl" />
                  </div>
                )}
                <button
                  onClick={() => setActiveNews(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-amber-400 text-stone-950 text-xs font-bold px-3 py-1 rounded-full">
                    {activeNews.category}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs text-stone-400 mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>发布日期: {activeNews.date}</span>
                  <span>·</span>
                  <span>大山脚日新独立中学校务处</span>
                </div>

                <h2 className="text-2xl font-bold font-serif text-stone-900 leading-snug mb-4">
                  {activeNews.title}
                </h2>

                <div className="prose prose-stone text-stone-700 leading-relaxed text-sm sm:text-base space-y-4 border-t border-stone-100 pt-4">
                  <p className="font-semibold text-stone-800 bg-stone-50 p-4 rounded-xl border-l-4 border-jitsin-red">
                    {activeNews.summary}
                  </p>
                  <p className="whitespace-pre-line">{activeNews.content}</p>
                </div>

                {activeNews.facebookUrl && (
                  <div className="mt-6">
                    <div className="flex justify-center overflow-hidden rounded-xl bg-stone-50 border border-stone-200">
                      <iframe
                        title="Facebook 帖子"
                        src={`https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(activeNews.facebookUrl)}&show_text=true&width=500`}
                        width="500"
                        height="500"
                        style={{ border: 'none', overflow: 'hidden', maxWidth: '100%' }}
                        scrolling="no"
                        loading="lazy"
                        allow="encrypted-media; picture-in-picture; web-share"
                        referrerPolicy="origin-when-cross-origin"
                      />
                    </div>
                    <a
                      href={activeNews.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1877F2] text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                    >
                      <ExternalLink className="w-4 h-4" />
                      在 Facebook 查看
                    </a>
                  </div>
                )}

                <div className="mt-8 pt-6 border-t border-stone-200 flex items-center justify-between">
                  <span className="text-xs text-stone-400">大山脚日新独立中学 宣</span>
                  <button
                    onClick={() => setActiveNews(null)}
                    className="px-5 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 transition-colors"
                  >
                    关闭视窗
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Campus illustration band, faded into the page */}
      <div className="mt-6 flex justify-center pointer-events-none" aria-hidden="true">
        <img
          src="/campus-illustration.jpg"
          alt=""
          loading="lazy"
          className="w-full max-w-3xl h-auto mix-blend-multiply select-none"
          style={{
            WebkitMaskImage: 'radial-gradient(ellipse 50% 50% at 50% 50%, #000 55%, transparent 100%)',
            maskImage: 'radial-gradient(ellipse 50% 50% at 50% 50%, #000 55%, transparent 100%)',
          }}
        />
      </div>
    </section>
  );
};
