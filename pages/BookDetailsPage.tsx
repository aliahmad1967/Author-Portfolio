
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Download, ShoppingBag, FileText, ArrowLeft, MessageSquare, User, Send, X, CheckCircle } from 'lucide-react';
import { BOOKS, REVIEWS } from '../constants';
import { Review } from '../types';

const BookDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const book = BOOKS.find(b => b.id === id);

  // State management for reviews
  const [localReviews, setLocalReviews] = useState<Review[]>(REVIEWS);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // New review form state
  const [newReview, setNewReview] = useState({
    author: '',
    rating: 5,
    comment: '',
    avatar: 'https://i.pravatar.cc/150?u=new'
  });

  const presetAvatars = [
    'https://i.pravatar.cc/150?u=user1',
    'https://i.pravatar.cc/150?u=user2',
    'https://i.pravatar.cc/150?u=user3',
    'https://i.pravatar.cc/150?u=user4',
    'https://i.pravatar.cc/150?u=user5',
  ];

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      const review: Review = {
        id: Date.now().toString(),
        author: newReview.author,
        date: new Intl.DateTimeFormat('ar-SA').format(new Date()),
        rating: newReview.rating,
        comment: newReview.comment,
        avatar: newReview.avatar
      };
      
      setLocalReviews([review, ...localReviews]);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Reset form after delay
      setTimeout(() => {
        setSubmitSuccess(false);
        setShowReviewForm(false);
        setNewReview({
          author: '',
          rating: 5,
          comment: '',
          avatar: 'https://i.pravatar.cc/150?u=new'
        });
      }, 2000);
    }, 1000);
  };

  if (!book) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-3xl font-bold font-amiri text-brand-navy">الكتاب غير موجود</h2>
        <Link to="/books" className="text-brand-gold mt-4 block hover:underline">العودة للمكتبة</Link>
      </div>
    );
  }

  return (
    <div className="pb-24 animate-in fade-in duration-700">
      {/* Header / Summary Section */}
      <section className="bg-brand-navy text-white pt-32 pb-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
             <div className="lg:col-span-4 flex justify-center">
                <div className="relative group">
                   <img 
                    src={book.coverImage} 
                    alt={book.title} 
                    className="w-full max-w-sm rounded-lg shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] border border-white/10 transition-transform group-hover:scale-[1.02]"
                   />
                   <div className="mt-8 grid grid-cols-2 gap-4">
                     <button className="flex items-center justify-center gap-2 bg-brand-gold text-brand-navy py-3 px-4 rounded font-bold text-sm hover:bg-white transition-all shadow-lg">
                       <ShoppingBag size={18} />
                       <span>اطلب مطبوعاً</span>
                     </button>
                     <button className="flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white py-3 px-4 rounded font-bold text-sm hover:bg-white/20 transition-all">
                       <Download size={18} />
                       <span>نسخة رقمية</span>
                     </button>
                   </div>
                </div>
             </div>

             <div className="lg:col-span-8 space-y-8 text-right">
                <div className="space-y-4">
                   <div className="flex items-center gap-3 justify-end">
                     <span className="text-gray-400 text-sm">({book.reviewCount} تقييم)</span>
                     <div className="flex items-center gap-1 text-brand-gold">
                       <Star size={14} fill="currentColor" />
                       <span className="text-sm font-bold">{book.rating}</span>
                     </div>
                     <span className="px-3 py-1 bg-brand-gold text-brand-navy text-[10px] font-bold rounded-sm uppercase tracking-widest">{book.category}</span>
                   </div>
                   <h1 className="text-5xl md:text-7xl font-bold font-reem leading-tight text-white">{book.title}</h1>
                   <p className="text-xl text-gray-300 font-light leading-relaxed max-w-3xl italic mr-auto">
                     "{book.description}"
                   </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white/5 p-8 rounded-2xl backdrop-blur-sm border border-white/10">
                   <div className="text-center">
                     <span className="block text-gray-400 text-[10px] uppercase tracking-widest mb-1">الناشر</span>
                     <span className="font-bold text-sm">{book.publisher}</span>
                   </div>
                   <div className="text-center">
                     <span className="block text-gray-400 text-[10px] uppercase tracking-widest mb-1">سنة النشر</span>
                     <span className="font-bold text-sm">{book.year}</span>
                   </div>
                   <div className="text-center">
                     <span className="block text-gray-400 text-[10px] uppercase tracking-widest mb-1">نوع الكتاب</span>
                     <span className="font-bold text-sm">{book.type === 'printed' ? 'مطبوع' : 'إلكتروني'}</span>
                   </div>
                   <div className="text-center">
                     <span className="block text-gray-400 text-[10px] uppercase tracking-widest mb-1">اللغة</span>
                     <span className="font-bold text-sm">العربية</span>
                   </div>
                </div>

                <div className="flex items-center gap-6 pt-4 justify-end">
                   <span className="text-sm text-gray-400 order-2">قرأه أكثر من 50 ألف قارئ حول العالم</span>
                   <div className="flex -space-x-reverse -space-x-4 order-1">
                      {[1,2,3,4].map(i => (
                        <img key={i} src={`https://i.pravatar.cc/100?u=${i+10}`} className="w-10 h-10 rounded-full border-2 border-brand-navy" alt="reader" />
                      ))}
                      <div className="w-10 h-10 rounded-full bg-brand-gold border-2 border-brand-navy flex items-center justify-center text-[10px] font-bold text-brand-navy z-10">+50</div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Reviews & More Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="bg-white rounded-3xl shadow-premium p-8 md:p-16 border border-gray-100">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-2/3 space-y-16">
               <div className="text-right">
                  <h3 className="text-3xl font-bold font-reem text-brand-navy mb-8 border-r-8 border-brand-gold pr-6">عن الكتاب</h3>
                  <div className="text-gray-600 leading-[2] space-y-6 text-lg font-light">
                    <p>هذا الكتاب يمثل نقلة نوعية في أسلوبي الأدبي، حيث حاولت من خلاله مزج الواقعية السحرية بالتراث العربي العريق. تدور أحداثه حول رحلة بحث عن الذات في زحام الحياة المعاصرة، مستعرضاً التحولات النفسية والفكرية التي يمر بها بطل القصة.</p>
                    <p>لقد استغرق العمل على هذا المؤلف أكثر من عامين من البحث والدراسة والتنقيح، ليكون بين أيديكم عملاً يستحق وقتكم وتفكيركم، ويفتح آفاقاً جديدة للنقاش حول الهوية والمستقبل.</p>
                  </div>
               </div>

               <div className="text-right">
                  <div className="flex justify-between items-center mb-10 border-r-8 border-brand-gold pr-6">
                    <button 
                      onClick={() => setShowReviewForm(!showReviewForm)}
                      className={`text-brand-gold font-bold text-xs uppercase tracking-widest hover:text-brand-navy transition-all px-4 py-2 border border-brand-gold/30 rounded-full ${showReviewForm ? 'bg-brand-navy text-white border-transparent' : ''}`}
                    >
                      {showReviewForm ? 'إلغاء' : 'أضف مراجعتك'}
                    </button>
                    <h3 className="text-3xl font-bold font-reem text-brand-navy">مراجعات القراء</h3>
                  </div>

                  {/* Add Review Form */}
                  {showReviewForm && (
                    <div className="mb-12 bg-gray-50 p-8 rounded-[2rem] border border-gray-100 animate-in slide-in-from-top-4 duration-500">
                       {submitSuccess ? (
                         <div className="py-12 flex flex-col items-center justify-center space-y-4">
                            <CheckCircle size={48} className="text-green-500" />
                            <h4 className="text-xl font-bold font-reem text-brand-navy">تمت إضافة مراجعتك بنجاح!</h4>
                            <p className="text-sm text-gray-400">شكراً لمشاركتك رأيك القوي معنا.</p>
                         </div>
                       ) : (
                         <form onSubmit={handleReviewSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                               <div className="space-y-2">
                                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">اختر صورتك الرمزية</label>
                                  <div className="flex gap-3 justify-end pt-2">
                                     {presetAvatars.map((av, idx) => (
                                       <button 
                                          key={idx} 
                                          type="button" 
                                          onClick={() => setNewReview({...newReview, avatar: av})}
                                          className={`w-10 h-10 rounded-full border-2 transition-all overflow-hidden ${newReview.avatar === av ? 'border-brand-gold scale-110 shadow-lg' : 'border-transparent opacity-50 hover:opacity-100'}`}
                                       >
                                          <img src={av} alt="avatar" />
                                       </button>
                                     ))}
                                  </div>
                               </div>
                               <div className="space-y-2">
                                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">الاسم الكامل</label>
                                  <input 
                                     required 
                                     type="text" 
                                     value={newReview.author}
                                     onChange={e => setNewReview({...newReview, author: e.target.value})}
                                     className="w-full bg-white border border-gray-200 rounded-xl px-5 py-3 text-sm text-right focus:outline-none focus:border-brand-gold transition-all" 
                                     placeholder="اسمك هنا..."
                                  />
                               </div>
                            </div>

                            <div className="space-y-2">
                               <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">التقييم</label>
                               <div className="flex gap-2 justify-end text-brand-gold pt-2">
                                  {[1,2,3,4,5].map(star => (
                                    <button 
                                       key={star} 
                                       type="button" 
                                       onClick={() => setNewReview({...newReview, rating: star})}
                                       className="transition-transform hover:scale-125"
                                    >
                                       <Star size={24} fill={star <= newReview.rating ? "currentColor" : "none"} />
                                    </button>
                                  ))}
                               </div>
                            </div>

                            <div className="space-y-2">
                               <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">مراجعتك</label>
                               <textarea 
                                  required 
                                  rows={4} 
                                  value={newReview.comment}
                                  onChange={e => setNewReview({...newReview, comment: e.target.value})}
                                  className="w-full bg-white border border-gray-200 rounded-xl px-5 py-4 text-sm text-right focus:outline-none focus:border-brand-gold transition-all leading-relaxed" 
                                  placeholder="ما هو انطباعك عن هذا العمل؟"
                               ></textarea>
                            </div>

                            <button 
                               disabled={isSubmitting}
                               className="w-full bg-brand-navy text-white font-bold py-4 rounded-xl hover:bg-brand-gold hover:text-brand-navy transition-all shadow-xl flex items-center justify-center gap-3 disabled:opacity-50"
                            >
                               {isSubmitting ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <><Send size={18} /><span>إرسال المراجعة</span></>}
                            </button>
                         </form>
                       )}
                    </div>
                  )}

                  <div className="space-y-8">
                    {localReviews.length > 0 ? localReviews.map(review => (
                      <div key={review.id} className="bg-brand-light bg-paper-texture p-8 rounded-2xl border border-gray-100 space-y-6 transition-all hover:shadow-lg">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center text-brand-gold">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} />
                            ))}
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                               <h4 className="font-bold text-brand-navy text-lg font-reem">{review.author}</h4>
                               <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{review.date}</span>
                            </div>
                            <img src={review.avatar} className="w-14 h-14 rounded-full border-2 border-white shadow-sm" alt={review.author} />
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed italic pr-6 border-r-2 border-brand-gold/20">
                          "{review.comment}"
                        </p>
                      </div>
                    )) : (
                      <div className="text-center py-10 text-gray-400 font-light">لا توجد مراجعات بعد. كن أول من يشارك رأيه!</div>
                    )}
                  </div>
               </div>
            </div>

            <div className="lg:w-1/3 space-y-10">
               <div className="bg-brand-navy text-white p-10 rounded-[2rem] shadow-2xl relative overflow-hidden group text-right">
                  <div className="absolute top-0 left-0 w-32 h-32 bg-brand-gold/10 rounded-full -ml-16 -mt-16 blur-3xl group-hover:bg-brand-gold/20 transition-all duration-700"></div>
                  <h4 className="text-2xl font-bold font-reem mb-6 text-brand-gold">تواصل مع المؤلف</h4>
                  <p className="text-white/50 text-xs mb-8 leading-relaxed">هل لديك سؤال حول الكتاب؟ يسعدني سماع رأيك مباشرة وتلقي ملاحظاتك القيمة.</p>
                  <form className="space-y-4">
                     <input type="text" placeholder="اسمك الكريم" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-xs text-right focus:outline-none focus:border-brand-gold" />
                     <textarea rows={4} placeholder="رسالتك للمؤلف..." className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-xs text-right focus:outline-none focus:border-brand-gold"></textarea>
                     <button className="w-full bg-brand-gold text-brand-navy font-bold py-4 rounded-xl hover:bg-white transition-all text-[11px] uppercase tracking-widest shadow-lg">إرسال الرسالة</button>
                  </form>
               </div>

               <div className="p-8 border border-gray-100 rounded-[2rem] space-y-8 bg-white text-right">
                  <h4 className="text-xl font-bold font-reem text-brand-navy border-r-6 border-brand-gold pr-4">إصدارات مختارة</h4>
                  <div className="space-y-6">
                    {BOOKS.slice(1, 5).filter(b => b.id !== id).slice(0, 3).map(b => (
                      <Link key={b.id} to={`/book/${b.id}`} className="flex gap-5 group items-center justify-end">
                         <div className="flex flex-col justify-center text-right">
                            <span className="font-bold text-sm text-brand-navy group-hover:text-brand-gold transition-colors">{b.title}</span>
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{b.category}</span>
                         </div>
                         <img src={b.coverImage} className="w-16 h-22 object-cover rounded shadow-md group-hover:shadow-xl transition-all group-hover:-translate-y-1" alt={b.title} />
                      </Link>
                    ))}
                  </div>
                  <Link to="/books" className="block text-center text-[10px] font-bold text-brand-gold uppercase tracking-widest pt-4 border-t border-gray-50 hover:text-brand-navy transition-colors">
                     عرض المكتبة الكاملة
                  </Link>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookDetailsPage;
