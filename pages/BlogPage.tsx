
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Clock, ChevronLeft, Feather, X, Hash, ArrowUpDown, ExternalLink, Rss, Sparkles } from 'lucide-react';
import { ARTICLES } from '../constants';

const BlogPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest'>('newest');
  const [visibleCount, setVisibleCount] = useState(4);

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = ARTICLES.map(a => a.category);
    return Array.from(new Set(cats));
  }, []);

  // Filter & Sort Logic
  const filteredArticles = useMemo(() => {
    let result = ARTICLES.filter(article => {
      const matchesSearch = 
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.summary.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedCategory || article.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    return result.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortBy === 'newest' ? dateB - dateA : dateA - dateB;
    });
  }, [searchQuery, selectedCategory, sortBy]);

  const displayedArticles = filteredArticles.slice(0, visibleCount);
  
  const getCategoryTheme = (cat: string) => {
    switch(cat) {
      case 'تكنولوجيا': return 'text-brand-emerald bg-brand-emerald/10 border-brand-emerald/20';
      case 'نقد أدبي': return 'text-brand-burgundy bg-brand-burgundy/10 border-brand-burgundy/20';
      case 'فكر': return 'text-brand-amethyst bg-brand-amethyst/10 border-brand-amethyst/20';
      default: return 'text-brand-gold bg-brand-gold/10 border-brand-gold/20';
    }
  };

  return (
    <div className="bg-brand-light bg-paper-texture min-h-screen pt-40 pb-24">
      <div className="max-w-7xl mx-auto px-6 animate-in fade-in duration-700">
        
        {/* Colorful Header Section */}
        <div className="text-center space-y-10 mb-32">
           <div className="inline-flex items-center gap-3 px-8 py-3 bg-brand-navy text-brand-gold rounded-full text-[10px] font-bold uppercase tracking-[0.5em] shadow-premium relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-brand-emerald/20 via-transparent to-brand-burgundy/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <Sparkles size={16} className="relative z-10" />
              <span className="relative z-10">مدونة الفكر والتكنولوجيا</span>
           </div>
           <h1 className="text-8xl md:text-9xl font-bold font-reem text-brand-navy tracking-tighter leading-none">
              أوراق <span className="text-brand-emerald">نقدية</span>
           </h1>
           <p className="text-gray-500 max-w-3xl mx-auto text-2xl font-light leading-relaxed font-amiri italic">
             "بين حبر القلم وشفرات البرمجة، نسعى لصياغة رؤية عربية معاصرة تفهم لغة العصر دون أن تفقد هويتها."
           </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
           {/* Main Blog Content Area */}
           <div className="lg:col-span-8 space-y-16">
              {displayedArticles.length > 0 ? (
                <>
                  {displayedArticles.map((article, idx) => {
                    const theme = getCategoryTheme(article.category);
                    const isEven = idx % 2 === 0;
                    
                    return (
                      <article 
                        key={article.id} 
                        className={`group relative bg-white rounded-[3rem] shadow-premium border border-gray-100 overflow-hidden transition-all duration-700 hover:shadow-2xl hover:-translate-y-3 animate-slide-in`}
                        style={{ animationDelay: `${idx * 0.1}s` }}
                      >
                         <div className={`row g-0 h-full ${isEven ? 'flex-row' : 'flex-row-reverse'}`}>
                            <div className="col-md-5 relative overflow-hidden bg-brand-navy min-h-[300px]">
                               <img 
                                src={article.image} 
                                alt={article.title} 
                                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100 grayscale-[40%] group-hover:grayscale-0" 
                               />
                               <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 to-transparent"></div>
                               <button 
                                 onClick={() => setSelectedCategory(article.category)}
                                 className={`absolute top-8 right-8 px-6 py-2 text-[10px] font-bold rounded-full shadow-2xl transition-all uppercase tracking-widest border backdrop-blur-md ${theme}`}
                               >
                                 {article.category}
                               </button>
                            </div>
                            <div className="col-md-7 p-12 md:p-16 flex flex-col justify-center space-y-8 text-right">
                               <div className="flex items-center gap-8 text-[11px] text-gray-400 font-bold uppercase tracking-[0.25em]">
                                  <div className="flex items-center gap-3">
                                     <Calendar size={18} className="text-brand-gold" />
                                     <span>{article.date}</span>
                                  </div>
                                  <div className="flex items-center gap-3">
                                     <Clock size={18} className="text-brand-emerald" />
                                     <span>{article.readTime}</span>
                                  </div>
                               </div>
                               
                               <h2 className="text-4xl md:text-5xl font-bold font-reem text-brand-navy leading-tight group-hover:text-brand-emerald transition-colors">
                                 {article.title}
                               </h2>
                               
                               <p className="text-gray-500 leading-loose text-lg font-amiri italic border-r-4 border-gray-100 pr-6">
                                 "{article.summary}"
                               </p>
                               
                               <div className="pt-8">
                                  <Link to={`/blog/${article.id}`} className="inline-flex items-center gap-6 text-brand-navy font-bold group/btn transition-all">
                                     <span className="text-[12px] uppercase tracking-[0.3em] border-b-2 border-brand-gold pb-1 group-hover/btn:text-brand-emerald group-hover/btn:border-brand-emerald">
                                        استكمال القراءة
                                     </span>
                                     <ChevronLeft size={20} className="transition-transform group-hover/btn:-translate-x-3 text-brand-emerald" />
                                  </Link>
                               </div>
                            </div>
                         </div>
                      </article>
                    );
                  })}
                  
                  {visibleCount < filteredArticles.length && (
                    <div className="text-center pt-10">
                       <button 
                        onClick={() => setVisibleCount(v => v + 4)}
                        className="bg-brand-navy text-white px-20 py-5 rounded-full font-bold text-xs uppercase tracking-[0.3em] hover:bg-brand-emerald transition-all shadow-premium"
                       >تحميل المزيد من الأوراق</button>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-gray-100 shadow-inner">
                   <div className="mb-10 text-gray-200">
                      <Search size={80} className="mx-auto" />
                   </div>
                   <h3 className="text-4xl font-bold font-reem text-brand-navy">لم نجد أي مقالات</h3>
                   <p className="text-gray-400 mt-4 text-lg">جرب البحث بكلمات أخرى أو تصفح كل الأقسام.</p>
                   <button 
                    onClick={() => {setSearchQuery(''); setSelectedCategory(null);}}
                    className="mt-12 px-12 py-5 bg-brand-navy text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-brand-emerald transition-all"
                   >
                     إظهار كل المحتوى
                   </button>
                </div>
              )}
           </div>

           {/* Sidebar Component Area */}
           <div className="lg:col-span-4 space-y-12">
              {/* External Technical Feed with Sunset Gradient */}
              <div className="grad-sunset text-brand-navy p-12 rounded-[2.5rem] shadow-premium relative overflow-hidden group border border-white/20">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                 <h3 className="font-bold text-brand-navy text-2xl font-reem mb-8 border-r-6 border-brand-navy pr-6 relative z-10">النبض التقني</h3>
                 <p className="text-lg leading-relaxed mb-10 relative z-10 font-medium font-amiri italic">
                    تابعوا آخر التدوينات التقنية العميقة عبر مدونتنا الخارجية المخصصة للتكنولوجيا والابتكار الرقمي.
                 </p>
                 <div className="space-y-6 relative z-10">
                    <a 
                       href="https://ansarifortech.blogspot.com" 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="flex items-center justify-between w-full bg-brand-navy text-white px-10 py-5 rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-brand-navy transition-all shadow-premium"
                    >
                       <span>زيارة "الأنصاري فور تك"</span>
                       <ExternalLink size={20} />
                    </a>
                    
                    <div className="pt-6 space-y-4">
                       <span className="text-[11px] font-bold uppercase tracking-widest text-brand-navy/50 block mb-4">خلاصات RSS:</span>
                       <div className="grid grid-cols-1 gap-3">
                          {[
                            { name: 'الخلاصة الافتراضية', url: 'https://ansarifortech.blogspot.com/feeds/posts/default' },
                            { name: 'خلاصة Blogger', url: 'https://www.blogger.com/feeds/1634746375804005276/posts/default' }
                          ].map((rss, i) => (
                            <a key={i} href={rss.url} target="_blank" className="flex items-center gap-4 text-xs hover:text-white font-bold bg-white/10 p-4 rounded-xl transition-all border border-white/10">
                               <Rss size={18} className="text-brand-navy" />
                               <span>{rss.name}</span>
                            </a>
                          ))}
                       </div>
                    </div>
                 </div>
              </div>

              {/* Category Search with colorful hashes */}
              <div className="bg-white p-12 rounded-[2.5rem] shadow-premium border border-gray-100">
                 <h3 className="font-bold text-brand-navy text-2xl font-reem mb-10 border-r-6 border-brand-emerald pr-6">التصنيفات الفكرية</h3>
                 <div className="flex flex-col gap-4">
                   <button 
                      onClick={() => setSelectedCategory(null)}
                      className={`flex justify-between items-center px-8 py-5 rounded-2xl text-[12px] font-bold uppercase tracking-widest transition-all ${!selectedCategory ? 'bg-brand-navy text-white shadow-xl scale-105' : 'bg-gray-50 text-gray-500 hover:bg-brand-emerald/10 hover:text-brand-emerald'}`}
                   >
                     <span>جميع الأوراق</span>
                     <Hash size={18} className={!selectedCategory ? 'text-brand-gold' : 'text-gray-300'} />
                   </button>
                   {categories.map(cat => {
                     const isSelected = selectedCategory === cat;
                     return (
                       <button 
                         key={cat} 
                         onClick={() => setSelectedCategory(cat)}
                         className={`flex justify-between items-center px-8 py-5 rounded-2xl text-[12px] font-bold uppercase tracking-widest transition-all ${isSelected ? 'bg-brand-navy text-white shadow-xl scale-105' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
                       >
                         <span>{cat}</span>
                         <Hash size={18} className={isSelected ? 'text-brand-gold' : 'text-gray-300'} />
                       </button>
                     );
                   })}
                 </div>
              </div>

              {/* Most Read with colored indices */}
              <div className="bg-white p-12 rounded-[2.5rem] shadow-premium border border-gray-100">
                 <h3 className="font-bold text-brand-navy text-2xl font-reem mb-12 border-r-6 border-brand-burgundy pr-6">الأكثر قراءة وتفاعلاً</h3>
                 <div className="space-y-12">
                    {displayedArticles.slice(0, 3).map((a, i) => {
                      const colorClass = i === 0 ? 'text-brand-emerald' : i === 1 ? 'text-brand-sunset' : 'text-brand-burgundy';
                      return (
                        <Link key={a.id} to={`/blog/${a.id}`} className="group block space-y-4">
                          <div className="flex items-center gap-6">
                             <span className={`text-5xl font-bold font-reem transition-all group-hover:scale-110 ${colorClass}`}>0{i+1}</span>
                             <div className="h-[2px] flex-grow bg-gray-50 group-hover:bg-brand-gold/20 transition-all"></div>
                          </div>
                          <h4 className="text-xl font-bold leading-snug text-brand-navy group-hover:text-brand-emerald transition-colors line-clamp-2">
                             {a.title}
                          </h4>
                          <div className="flex items-center gap-5 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                             <span className="flex items-center gap-2"><Calendar size={12} /> {a.date}</span>
                             <span className="w-2 h-2 bg-gray-100 rounded-full"></span>
                             <span className="flex items-center gap-2"><Clock size={12} /> {a.readTime}</span>
                          </div>
                        </Link>
                      );
                    })}
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
