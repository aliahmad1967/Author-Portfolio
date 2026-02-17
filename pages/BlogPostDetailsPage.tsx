
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, Share2, Facebook, Twitter, MessageSquare, Tag, Star, ArrowLeft } from 'lucide-react';
import { ARTICLES, BOOKS } from '../constants';

const BlogPostDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const article = ARTICLES.find(a => a.id === id);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Find featured book for promotion in header
  const featuredBook = BOOKS.find(b => b.isNew) || BOOKS[0];

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!article) return <div className="py-40 text-center font-bold">المقال غير موجود</div>;

  const related = ARTICLES.filter(a => a.id !== article.id).slice(0, 3);

  return (
    <div className="bg-brand-light min-h-screen animate-in fade-in duration-1000">
      {/* Progress Bar */}
      <div 
        className="fixed top-0 right-0 h-1 bg-brand-gold z-[100] transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Cinematic Header with Book Integration */}
      <header className="relative min-h-[85vh] flex items-center overflow-hidden py-24">
        {/* Background Layer */}
        <img 
          src={article.image} 
          className="absolute inset-0 w-full h-full object-cover grayscale-[40%] brightness-[0.25]" 
          alt={article.title} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-light via-brand-navy/60 to-transparent"></div>
        
        {/* Header Content Container */}
        <div className="container relative z-10 px-6">
           <div className="row align-items-center g-5">
              {/* Article Details Column */}
              <div className="col-lg-7 text-right space-y-10 order-2 lg:order-1">
                 <div className="space-y-6">
                    <Link to="/blog" className="inline-flex items-center gap-2 text-brand-gold font-bold text-[10px] uppercase tracking-widest hover:text-white transition-all group">
                       <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                       <span>العودة للمدونة</span>
                    </Link>
                    
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-reem text-white leading-tight drop-shadow-2xl">
                      {article.title}
                    </h1>

                    <div className="flex flex-wrap justify-end items-center gap-8 text-white/70 text-xs font-bold uppercase tracking-widest border-r-4 border-brand-gold pr-6">
                       <div className="flex items-center gap-2">
                          <Calendar size={16} className="text-brand-gold" />
                          <span>{article.date}</span>
                       </div>
                       <div className="flex items-center gap-2">
                          <Clock size={16} className="text-brand-gold" />
                          <span>{article.readTime}</span>
                       </div>
                       <div className="flex items-center gap-2">
                          <Tag size={16} className="text-brand-gold" />
                          <span className="bg-white/10 px-3 py-1 rounded-full">{article.category}</span>
                       </div>
                    </div>
                 </div>

                 <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed max-w-2xl ms-auto font-amiri italic">
                    {article.summary}
                 </p>
              </div>

              {/* Promotional Book Column */}
              <div className="col-lg-5 order-1 lg:order-2 flex justify-center">
                 <div className="relative group perspective-1000">
                    <div className="absolute -inset-10 bg-brand-gold/20 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                    
                    {/* Floating Book Badge */}
                    <div className="absolute -top-6 -right-6 bg-brand-gold text-brand-navy p-4 rounded-2xl shadow-2xl z-20 animate-bounce">
                       <div className="text-[10px] font-bold uppercase tracking-widest text-center">ترشيح الكاتب</div>
                       <div className="flex justify-center mt-1">
                          {[1,2,3,4,5].map(i => <Star key={i} size={10} fill="currentColor" />)}
                       </div>
                    </div>

                    <Link to={`/book/${featuredBook.id}`} className="block relative z-10">
                       <img 
                        src={featuredBook.coverImage} 
                        className="w-full max-w-[280px] rounded-lg shadow-[20px_20px_50px_rgba(0,0,0,0.6)] border border-white/10 transition-all duration-700 transform group-hover:scale-105 group-hover:-rotate-3" 
                        alt={featuredBook.title} 
                       />
                       
                       <div className="mt-8 text-center space-y-2 group-hover:translate-y-2 transition-transform">
                          <div className="text-white/50 text-[10px] font-bold uppercase tracking-[0.3em]">إصدار حديث</div>
                          <h4 className="text-xl font-bold font-reem text-brand-gold">{featuredBook.title}</h4>
                          <div className="flex items-center justify-center gap-2 text-white/80 text-[11px] font-bold group-hover:text-white transition-colors">
                             <span>استعرض الكتاب</span>
                             <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                          </div>
                       </div>
                    </Link>
                 </div>
              </div>
           </div>
        </div>
      </header>

      {/* Article Content */}
      <div className="container max-w-4xl px-6 -mt-24 relative z-20 pb-24">
         <div className="bg-white p-10 md:p-20 shadow-2xl rounded-sm border border-gray-100">
            <div className="prose prose-lg prose-brand max-w-none text-right font-amiri leading-[2.2] text-xl text-brand-navy/90">
               {article.content.split('\n\n').map((para, i) => (
                 <p key={i} className="mb-8 whitespace-pre-wrap">
                   {para}
                 </p>
               ))}
               
               <div className="my-16 flex justify-center">
                  <div className="h-[2px] w-24 bg-brand-gold/30"></div>
               </div>
               
               <p>لقد كان هذا المقال جزءاً من سلسلة "تحولات الكلمة" التي نستهدف بها تسليط الضوء على مستقبل المعرفة في العالم العربي.</p>
            </div>

            {/* Share & Social */}
            <div className="mt-20 pt-10 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
               <div className="flex items-center gap-4 text-brand-navy font-bold text-sm">
                  <Share2 size={20} className="text-brand-gold" />
                  شارك هذه المقالة:
               </div>
               <div className="flex gap-4">
                  <button className="w-10 h-10 rounded-full bg-brand-navy text-white flex items-center justify-center hover:bg-brand-gold transition-all"><Facebook size={18} /></button>
                  <button className="w-10 h-10 rounded-full bg-brand-navy text-white flex items-center justify-center hover:bg-brand-gold transition-all"><Twitter size={18} /></button>
                  <button className="w-10 h-10 rounded-full bg-brand-navy text-white flex items-center justify-center hover:bg-brand-gold transition-all"><MessageSquare size={18} /></button>
               </div>
            </div>
         </div>

         {/* Author Card */}
         <div className="mt-12 bg-brand-navy p-10 rounded-sm shadow-xl flex flex-col md:flex-row gap-8 items-center text-center md:text-right text-white border-r-8 border-brand-gold">
            <img src="https://i.pravatar.cc/200?u=ansari" className="w-24 h-24 rounded-full border-4 border-brand-gold shadow-lg" alt="Ali Al-Ansari" />
            <div className="space-y-3">
               <h3 className="text-2xl font-bold font-reem text-brand-gold">عن علي الأنصاري</h3>
               <p className="text-white/60 text-sm leading-relaxed max-w-xl">مؤلف وباحث مهتم بالتقاطعات بين الفلسفة والتكنولوجيا. يسعى من خلال تدويناته لتبسيط المفاهيم المعقدة وتقديم رؤى مستقبلية للأدب العربي.</p>
            </div>
         </div>

         {/* Related Posts */}
         <section className="mt-24 space-y-10">
            <h3 className="text-3xl font-bold font-reem text-brand-navy border-r-4 border-brand-gold pr-6">قد يهمك أيضاً</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {related.map(a => (
                 <Link key={a.id} to={`/blog/${a.id}`} className="group block bg-white rounded-sm overflow-hidden shadow-lg hover:shadow-2xl transition-all">
                    <div className="aspect-video overflow-hidden">
                       <img src={a.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" />
                    </div>
                    <div className="p-6 space-y-3 text-right">
                       <span className="text-[9px] font-bold text-brand-gold uppercase tracking-widest">{a.category}</span>
                       <h4 className="text-lg font-bold font-reem text-brand-navy group-hover:text-brand-gold transition-colors line-clamp-2 leading-snug">{a.title}</h4>
                    </div>
                 </Link>
               ))}
            </div>
         </section>
      </div>
    </div>
  );
};

export default BlogPostDetailsPage;
