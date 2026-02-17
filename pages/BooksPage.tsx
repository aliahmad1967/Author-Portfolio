
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Hash, Star } from 'lucide-react';
import { BOOKS } from '../constants';

const BooksPage: React.FC = () => {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBooks = BOOKS.filter(book => {
    const matchesFilter = filter === 'all' || book.category === filter;
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getCategoryColor = (cat: string) => {
    switch(cat) {
      case 'novel': return 'text-brand-burgundy bg-brand-burgundy/10 border-brand-burgundy/20 hover:bg-brand-burgundy hover:text-white';
      case 'philosophy': return 'text-brand-emerald bg-brand-emerald/10 border-brand-emerald/20 hover:bg-brand-emerald hover:text-white';
      case 'travel': return 'text-brand-sunset bg-brand-sunset/10 border-brand-sunset/20 hover:bg-brand-sunset hover:text-white';
      default: return 'text-brand-navy bg-gray-100 border-gray-200 hover:bg-brand-navy hover:text-white';
    }
  };

  const getCategoryBorder = (cat: string) => {
    switch(cat) {
      case 'novel': return 'border-brand-burgundy';
      case 'philosophy': return 'border-brand-emerald';
      case 'travel': return 'border-brand-sunset';
      default: return 'border-brand-gold';
    }
  };

  return (
    <div className="min-h-screen bg-brand-light bg-paper-texture pt-40 pb-24 animate-in fade-in duration-1000">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24 space-y-8">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-brand-navy text-brand-gold rounded-full text-[10px] font-bold uppercase tracking-[0.4em] shadow-xl">
            <Hash size={14} /> المكتبة الكاملة
          </div>
          <h1 className="text-7xl font-reem text-brand-navy font-bold uppercase tracking-tight">عالم من <span className="text-brand-emerald">الكلمات</span></h1>
          <div className="w-32 h-1.5 bg-brand-gold mx-auto rounded-full"></div>
          <p className="text-gray-500 font-light text-xl max-w-2xl mx-auto leading-relaxed">تصفح المجموعة الكاملة من روايات ومؤلفات علي الأنصاري، حيث يلتقي عمق الفلسفة بسحر السرد.</p>
        </div>

        {/* High-end Filter Bar */}
        <div className="bg-white p-6 rounded-[2.5rem] shadow-premium border border-gray-100 mb-24">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex flex-wrap gap-4 justify-center order-2 md:order-1">
              {['all', 'novel', 'philosophy', 'travel'].map(id => (
                <button 
                  key={id} 
                  onClick={() => setFilter(id)}
                  className={`text-[11px] font-bold uppercase tracking-widest px-8 py-3 rounded-full border transition-all duration-500 ${
                    filter === id 
                    ? 'bg-brand-navy text-white border-brand-navy shadow-lg scale-105' 
                    : 'bg-gray-50 text-gray-400 border-transparent hover:border-brand-gold hover:text-brand-navy'
                  }`}
                >
                  {id === 'all' ? 'الكل' : id === 'novel' ? 'روايات' : id === 'philosophy' ? 'فلسفة وفكر' : 'أدب رحلات'}
                </button>
              ))}
            </div>
            
            <div className="relative w-full max-w-sm group order-1 md:order-2">
              <input 
                type="text" 
                placeholder="ابحث عن عنوان كتاب..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-gray-50 text-xs w-full focus:outline-none pr-12 py-4 rounded-2xl border border-transparent focus:border-brand-gold focus:bg-white transition-all shadow-inner text-right" 
              />
              <Search size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-brand-gold" />
            </div>
          </div>
        </div>

        {/* Books Library Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-x-12 gap-y-24">
          {filteredBooks.map((book) => (
            <Link key={book.id} to={`/book/${book.id}`} className="group block text-center space-y-8 animate-in slide-in-from-bottom-4">
              <div className={`relative aspect-[2/3] overflow-hidden bg-brand-navy rounded-2xl shadow-premium group-hover:shadow-2xl group-hover:scale-[1.05] group-hover:-translate-y-4 transition-all duration-700 ease-out border-b-[12px] ${getCategoryBorder(book.category)}`}>
                <img 
                  src={book.coverImage} 
                  alt={book.title} 
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-110"
                />
                
                {/* Overlay with info on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 text-right">
                   <div className="flex items-center gap-1 text-brand-gold mb-2 justify-end">
                      <Star size={12} fill="currentColor" />
                      <span className="text-xs font-bold text-white">{book.rating}</span>
                   </div>
                   <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">{book.publisher}</span>
                </div>
                
                {book.isNew && (
                  <div className="absolute top-4 right-4 bg-brand-gold text-brand-navy text-[9px] font-bold px-4 py-1.5 rounded-full shadow-2xl z-10 animate-pulse uppercase tracking-widest">إصدار جديد</div>
                )}
              </div>
              
              <div className="space-y-4 px-2">
                <div className={`inline-block px-4 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest border transition-colors ${getCategoryColor(book.category)}`}>
                   {book.category === 'novel' ? 'رواية' : book.category === 'philosophy' ? 'فلسفة' : 'رحلات'}
                </div>
                <h3 className="text-2xl font-bold text-brand-navy font-reem group-hover:text-brand-emerald transition-colors leading-tight">
                  {book.title}
                </h3>
                <div className="flex items-center justify-center gap-4 text-gray-400 text-xs font-bold uppercase tracking-[0.2em]">
                   <span>{book.year}</span>
                   <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                   <span>{book.type === 'printed' ? 'مطبوع' : 'رقمي'}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredBooks.length === 0 && (
           <div className="text-center py-40 animate-in fade-in">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-8 text-gray-300">
                 <Search size={40} />
              </div>
              <h3 className="text-3xl font-bold font-reem text-brand-navy">لم نجد ما تبحث عنه</h3>
              <p className="text-gray-400 mt-4">حاول استخدام كلمات مفتاحية أخرى أو تغيير التصنيف.</p>
              <button 
                onClick={() => {setFilter('all'); setSearchQuery('');}}
                className="mt-10 px-12 py-4 bg-brand-navy text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-brand-emerald transition-all"
              >إظهار كل الكتب</button>
           </div>
        )}
      </div>
    </div>
  );
};

export default BooksPage;
