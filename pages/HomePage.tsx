
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Cpu, Feather, ArrowLeft, Sparkles, ExternalLink, BookOpen, Quote } from 'lucide-react';
import { BOOKS, ARTICLES } from '../constants';

const HomePage: React.FC = () => {
  const featuredBook = BOOKS.find(b => b.isNew) || BOOKS[0];

  return (
    <div className="animate-in fade-in duration-500 overflow-hidden">
      {/* 1. VIBRANT MODERN HERO SECTION */}
      <section className="relative h-screen bg-[#090E14] overflow-hidden flex items-center">
        {/* Luminous Background Layer */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Base Mesh */}
          <div className="absolute inset-0 opacity-[0.1] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
          
          {/* Intense Colorful Light Sources */}
          <div className="absolute top-[-10%] right-[-5%] w-[80%] h-[80%] bg-brand-gold/15 rounded-full blur-[140px] animate-pulse duration-[4000ms]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[70%] h-[70%] bg-brand-emerald/20 rounded-full blur-[160px]"></div>
          <div className="absolute top-[20%] left-[-10%] w-[50%] h-[50%] bg-brand-burgundy/15 rounded-full blur-[140px]"></div>
          
          {/* Central Highlight */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-white/5 rounded-full blur-[100px]"></div>

          {/* Background Book Covers (Realistic Grid) */}
          <div className="absolute inset-0 opacity-[0.1] grid grid-cols-4 md:grid-cols-6 lg:grid-cols-10 gap-2 blur-[2px] transform scale-110">
            {[...Array(30)].map((_, i) => (
              <img 
                key={i} 
                src={BOOKS[i % BOOKS.length].coverImage} 
                className="w-full h-full object-cover filter brightness-125 contrast-125 grayscale-[60%]" 
                alt="" 
              />
            ))}
          </div>
          
          <div className="absolute inset-0 bg-gradient-to-l from-[#090E14] via-[#090E14]/70 to-transparent"></div>
        </div>
        
        <div className="container relative z-10 px-6">
          <div className="row">
            {/* Title Content */}
            <div className="col-lg-8 ms-auto text-right space-y-10 animate-slide-in">
              <div className="flex items-center gap-4 text-brand-gold">
                 <div className="h-[2px] w-16 bg-gradient-to-l from-brand-gold to-transparent"></div>
                 <span className="text-[11px] font-bold uppercase tracking-[0.6em] flex items-center gap-2 drop-shadow-[0_0_10px_rgba(231,197,71,0.5)]">
                    <Sparkles size={16} />
                    المستقبل يبدأ من الكلمة
                 </span>
              </div>
              
              <div className="space-y-4">
                <h1 className="text-[5.5rem] md:text-[11rem] font-bold font-reem text-white leading-[0.85] tracking-tighter drop-shadow-2xl">
                  علي <span className="text-brand-gold drop-shadow-[0_0_35px_rgba(231,197,71,0.4)]">الأنصاري</span>
                </h1>
                <div className="flex items-center gap-6 mt-6">
                  <div className="h-px w-24 bg-brand-emerald"></div>
                  <p className="text-brand-emerald text-xl md:text-4xl font-light font-amiri tracking-wider italic">
                    جسور بين الفلسفة والتكنولوجيا
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-6 pt-12">
                <Link to="/books" className="group bg-brand-gold text-brand-navy px-14 py-5 rounded-full font-bold text-xs uppercase tracking-[0.2em] hover:bg-white transition-all shadow-gold-glow flex items-center gap-4">
                  تصفح المكتبة
                  <ArrowLeft size={18} className="group-hover:-translate-x-2 transition-transform" />
                </Link>
                <Link to="/contact" className="backdrop-blur-md bg-white/5 border border-white/20 text-white px-14 py-5 rounded-full font-bold text-xs uppercase tracking-[0.2em] hover:bg-brand-emerald/20 hover:border-brand-emerald transition-all flex items-center gap-4">
                  تواصل معنا
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Side Element */}
        <div className="absolute right-12 bottom-12 hidden lg:flex flex-col items-center gap-10">
           <div className="flex flex-col gap-6 text-white/40 text-[10px] font-bold vertical-text tracking-[0.8em] uppercase">
              <a href="#" className="hover:text-brand-gold transition-colors">FACEBOOK</a>
              <a href="#" className="hover:text-brand-emerald transition-colors">TWITTER</a>
              <a href="#" className="hover:text-brand-burgundy transition-colors">INSTAGRAM</a>
           </div>
           <div className="w-[2px] h-32 bg-gradient-to-t from-brand-gold via-brand-emerald/40 to-transparent"></div>
        </div>
        
        {/* Floating Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white/50 animate-bounce">
           <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-brand-emerald/80">اسحب للأسفل</span>
           <ChevronDown size={24} className="text-brand-emerald" />
        </div>
      </section>

      {/* 2. NEW RELEASE SECTION WITH COLORFUL ACCENT */}
      <section className="py-40 bg-brand-light bg-paper-texture relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-emerald/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="container relative z-10">
          <div className="row justify-content-center items-center g-5">
            {/* Info Section */}
            <div className="col-lg-6 space-y-8 text-right order-2 lg:order-1">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-brand-emerald font-bold text-[10px] tracking-[0.4em] uppercase">
                   <Feather size={14} /> الإصدار الأحدث والأكثر تميزاً
                </div>
                <h3 className="text-6xl font-bold font-reem text-brand-navy leading-tight">{featuredBook.title}</h3>
                <h4 className="text-brand-burgundy/60 font-bold text-lg uppercase tracking-widest font-amiri italic">تحفة فنية من علي الأنصاري</h4>
                <div className="pt-6 space-y-8">
                  <div className="relative">
                     <Quote size={48} className="absolute -top-6 -right-8 text-brand-gold/20 -scale-x-100" />
                     <p className="text-brand-navy/90 text-2xl leading-relaxed font-amiri border-r-4 border-brand-emerald pr-8 italic bg-white/40 p-6 rounded-l-3xl shadow-sm">
                       "{featuredBook.description}"
                     </p>
                  </div>
                  <p className="text-gray-500 text-lg leading-loose font-light pr-8">
                    يغوص هذا الكتاب في فلسفة "النانو بنانا" - رمزية الذكاء والسرعة في العصر الرقمي - وكيف يمكن للكلمة العربية أن تظل صامدة ومشرقة في وجه العولمة التقنية.
                  </p>
                </div>
              </div>

              <div className="pt-10 flex flex-wrap gap-4 justify-end">
                <button className="bg-brand-navy text-white px-12 py-5 font-bold text-[11px] uppercase tracking-widest shadow-premium hover:bg-brand-emerald transition-all flex items-center gap-4 rounded-full">
                  اطلب النسخة الورقية
                  <ChevronDown size={16} />
                </button>
                <button className="bg-white text-brand-emerald border-2 border-brand-emerald/20 px-12 py-5 font-bold text-[11px] uppercase tracking-widest shadow-premium hover:bg-brand-emerald hover:text-white transition-all flex items-center gap-4 rounded-full">
                  اقرأ مقتطفات
                  <BookOpen size={16} />
                </button>
              </div>
            </div>

            {/* Book Cover */}
            <div className="col-lg-5 order-1 lg:order-2 flex justify-center">
              <div className="relative max-w-sm group">
                <div className="absolute -inset-10 bg-brand-emerald/10 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-all duration-1000"></div>
                <div className="absolute -top-10 -left-10 w-24 h-24 bg-brand-sunset/20 rounded-full blur-2xl animate-pulse"></div>
                <img 
                  src={featuredBook.coverImage} 
                  className="w-full h-auto book-drop-shadow relative z-10 transition-all duration-700 group-hover:scale-[1.05] group-hover:-rotate-3 rounded-lg" 
                  alt={featuredBook.title} 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DISCOVER MORE grid WITH COLOR CATEGORIES */}
      <section className="py-32 bg-brand-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-burgundy/20 rounded-full blur-[150px] -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-emerald/20 rounded-full blur-[150px]"></div>
        
        <div className="container relative z-10">
          <div className="text-center mb-24 space-y-6">
            <div className="inline-block px-6 py-2 border border-white/10 rounded-full text-[10px] font-bold text-brand-gold uppercase tracking-[0.5em] backdrop-blur-md">Collections & Archives</div>
            <h2 className="text-6xl font-bold font-reem text-white">استكشف العوالم المختلفة</h2>
            <Link to="/books" className="inline-flex items-center gap-3 text-[14px] font-bold text-brand-gold hover:text-white transition-all group">
              <span>عرض المكتبة الكاملة</span>
              <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-12 gap-y-20 px-4">
            {BOOKS.map((book, i) => {
              const accentColor = i % 3 === 0 ? 'border-brand-gold' : i % 3 === 1 ? 'border-brand-emerald' : 'border-brand-burgundy';
              const glowColor = i % 3 === 0 ? 'group-hover:shadow-brand-gold/30' : i % 3 === 1 ? 'group-hover:shadow-brand-emerald/30' : 'group-hover:shadow-brand-burgundy/30';
              
              return (
                <Link key={book.id} to={`/book/${book.id}`} className="group block text-center space-y-6">
                  <div className={`relative aspect-[2/3] overflow-hidden rounded-xl bg-black shadow-2xl transition-all duration-700 transform group-hover:-translate-y-5 border-b-8 ${accentColor} ${glowColor}`}>
                    <img 
                      src={book.coverImage} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100" 
                      alt={book.title} 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-[14px] font-bold text-white font-reem line-clamp-1 group-hover:text-brand-gold transition-colors">{book.title}</h4>
                    <span className="text-[9px] text-white/40 font-bold uppercase tracking-widest">{book.category}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. NEWS/TECH UPDATES WITH COLORFUL CARDS */}
      <section className="py-40 bg-brand-light relative">
        <div className="container">
           <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
              <div className="text-right space-y-4">
                 <div className="flex items-center gap-3 justify-end text-brand-burgundy font-bold text-[10px] tracking-[0.4em] uppercase">
                    <Cpu size={14} /> النبض المعرفي
                 </div>
                 <h2 className="text-6xl font-bold font-reem text-brand-navy">مدونة التقنية والثقافة</h2>
                 <p className="text-gray-500 max-w-md font-light">نغوص في أعماق الأسئلة الوجودية التي يطرحها الذكاء الاصطناعي على الأدب العربي.</p>
              </div>
              <div className="flex flex-col items-end gap-4">
                <Link to="/blog" className="px-12 py-4 bg-brand-navy text-white text-[10px] font-bold uppercase tracking-widest hover:bg-brand-emerald transition-all shadow-premium rounded-full">
                  تصفح الأرشيف الفكري
                </Link>
                <a href="https://ansarifortech.blogspot.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[11px] text-brand-emerald font-bold uppercase tracking-widest hover:text-brand-burgundy transition-colors">
                  <ExternalLink size={16} />
                  منصة "الأنصاري فور تك"
                </a>
              </div>
           </div>
           
           <div className="row g-5">
             {ARTICLES.slice(0, 2).map((art, i) => (
               <div key={art.id} className="col-md-6">
                 <Link to={`/blog/${art.id}`} className="group block space-y-10 bg-white p-8 rounded-[3rem] shadow-premium hover:shadow-emerald-glow transition-all duration-700">
                   <div className="aspect-[21/10] overflow-hidden rounded-[2rem] bg-brand-navy relative shadow-inner">
                     <img src={art.image} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 grayscale-[40%] group-hover:grayscale-0" alt="" />
                     <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent"></div>
                     <div className={`absolute bottom-6 right-6 px-4 py-1.5 text-[9px] font-bold uppercase tracking-widest text-white rounded-full ${i === 0 ? 'bg-brand-emerald' : 'bg-brand-burgundy'}`}>
                        {art.category}
                     </div>
                   </div>
                   <div className="space-y-5 text-right px-4">
                      <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                         <span>{art.date}</span>
                         <span className="w-8 h-[1px] bg-brand-gold/30"></span>
                         <span>{art.readTime}</span>
                      </div>
                      <h3 className="text-4xl font-bold font-reem text-brand-navy group-hover:text-brand-emerald transition-colors leading-snug">{art.title}</h3>
                      <p className="text-gray-500 text-lg leading-relaxed line-clamp-2 font-amiri italic">"{art.summary}"</p>
                      <div className="flex items-center gap-3 justify-end pt-4 text-[11px] font-bold text-brand-gold uppercase tracking-[0.3em] group-hover:translate-x-[-10px] transition-transform">
                         اقرأ المقال الكامل <ArrowLeft size={16} />
                      </div>
                   </div>
                 </Link>
               </div>
             ))}
           </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
