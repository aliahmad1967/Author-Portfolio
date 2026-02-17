
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Feather, Award, BookOpen, Cpu, Sparkles, GraduationCap, Send, CheckCircle, Mail, MapPin, Globe, Loader2 } from 'lucide-react';

const BiographyPage: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleQuickContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setFormStatus('sending');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-brand-light bg-paper-texture min-h-screen pt-40 pb-24 animate-in fade-in duration-1000">
      {/* 1. Cinematic Intro Section */}
      <section className="container px-6 mb-32">
        <div className="row align-items-center g-5">
          <div className="col-lg-5 order-2 lg:order-1 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-6 bg-brand-gold/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop" 
                className="w-full max-w-sm rounded-[2rem] shadow-premium border-r-[12px] border-brand-gold relative z-10 transition-all duration-700 group-hover:scale-[1.02] grayscale-[30%] group-hover:grayscale-0" 
                alt="علي الأنصاري" 
              />
              <div className="absolute -bottom-10 -right-10 bg-brand-navy text-white p-8 rounded-[2rem] shadow-premium z-20 border border-white/10">
                 <div className="text-brand-gold font-bold text-4xl font-reem">15+</div>
                 <div className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/50 mt-1">عاماً من العطاء الأدبي</div>
              </div>
            </div>
          </div>
          <div className="col-lg-7 order-1 lg:order-2 text-right space-y-10">
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-brand-gold font-bold text-[11px] tracking-[0.5em] uppercase justify-end">
                <span>رحلة الكاتب</span> <Feather size={16} />
              </div>
              <h1 className="text-7xl md:text-9xl font-bold font-reem text-brand-navy leading-none tracking-tight">
                علي <span className="text-brand-gold">الأنصاري</span>
              </h1>
              <h2 className="text-3xl text-gray-400 font-light font-amiri tracking-wider">باحث، مؤلف، ومفكر عراقي في عصر التكنولوجيا</h2>
            </div>
            
            <p className="text-2xl text-brand-navy/80 leading-relaxed font-amiri border-r-8 border-brand-gold pr-10 italic bg-white/30 py-6 rounded-l-3xl shadow-sm">
              "أؤمن أن الكلمة هي الجسر الوحيد الذي يربط بين حضارة وادي الرافدين وذكاء المستقبل. رحلتي هي محاولة لصيانة الهوية العراقية في الفضاء الرقمي."
            </p>
            
            <p className="text-gray-600 leading-loose text-xl font-light max-w-3xl ms-auto">
              وُلد علي الأنصاري في قلب بغداد، ونشأ بين أزقة شارع المتنبي العامرة بالكتب الكلاسيكية وضفاف دجلة التي شهدت أولى محاولاته الكتابية. هذا المزيج من التاريخ والتقنية خلق فيه شغفاً فريداً بدمج الفلسفة السومرية مع الحداثة.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Pillars Section (Grid) */}
      <section className="bg-brand-navy py-32 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-brand-gold/5 blur-[120px] rounded-full"></div>
        
        <div className="container px-6 relative z-10 text-right">
          <div className="text-center mb-24 space-y-6">
            <h3 className="text-4xl font-bold font-reem text-brand-gold uppercase tracking-widest">ركائز المسيرة المهنية</h3>
            <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
          </div>
          
          <div className="row g-5">
            {[
              { title: 'الأدب والفكر', desc: 'نشر أكثر من 6 روايات و3 كتب فلسفية تتناول قضايا الوجود والواقع العراقي المعاصر.', icon: BookOpen },
              { title: 'التكنولوجيا', desc: 'خبير ومستشار في التحول الرقمي، مهتم بشكل خاص بتأثير الذكاء الاصطناعي على الثقافة العربية.', icon: Cpu },
              { title: 'التعليم الأكاديمي', desc: 'حاصل على درجة الدكتوراه في الفلسفة المعاصرة من جامعة بغداد، ومحاضر دولي.', icon: GraduationCap },
              { title: 'الجوائز والتكريم', desc: 'حائز على جائزة الإبداع العراقي لعام 2022 وجائزة أفضل رواية فلسفية عربية.', icon: Award }
            ].map((pillar, i) => (
              <div key={i} className="col-md-6 col-lg-3">
                <div className="p-12 bg-white/5 border border-white/10 rounded-[2rem] hover:bg-white/10 transition-all duration-700 text-center space-y-8 group h-full backdrop-blur-sm">
                  <div className="w-20 h-20 bg-brand-gold rounded-3xl flex items-center justify-center text-brand-navy mx-auto group-hover:scale-110 group-hover:rotate-6 transition-all shadow-[0_0_40px_rgba(231,197,71,0.25)]">
                    <pillar.icon size={36} />
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-2xl font-bold font-reem">{pillar.title}</h4>
                    <p className="text-white/40 text-[15px] leading-relaxed font-light">{pillar.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Detailed Journey Section */}
      <section className="container px-6 py-32">
        <div className="max-w-4xl mx-auto space-y-24">
          <div className="text-right space-y-8">
            <h3 className="text-5xl font-bold font-reem text-brand-navy border-r-[12px] border-brand-gold pr-8">البدايات والتحول النوعي</h3>
            <div className="space-y-8 text-xl text-gray-500 leading-loose font-light">
              <p>
                بدأ علي مسيرته كصحفي ثقافي في الصحف البغدادية العريقة، حيث كانت مقالاته تتميز بنظرة نقدية حادة تجاه العولمة. في عام 2015، أصدر روايته الأولى "أسرار الأهوار" التي حققت نجاحاً باهراً وتُرجمت إلى عدة لغات عالمية.
              </p>
              <p>
                لم يكتفِ علي بالجانب الأدبي، بل تعمق في دراسة التكنولوجيا في الخارج، مؤمناً أن المؤلف العراقي المعاصر يجب أن يتقن لغة "البرمجة" كما يتقن لغة "الجواهري". أسس منصته التقنية لتكون جسراً بين بغداد والعالم الرقمي.
              </p>
            </div>
          </div>

          <div className="bg-white p-16 rounded-[3rem] shadow-premium border border-gray-100 text-right space-y-10 relative overflow-hidden group">
             <div className="absolute top-0 left-0 w-full h-2 bg-brand-gold"></div>
             <div className="flex items-center gap-6 justify-end">
                <h4 className="text-3xl font-bold font-reem text-brand-navy">المنهج الفكري والفلسفي</h4>
                <Sparkles className="text-brand-gold animate-pulse" size={32} />
             </div>
             <p className="text-2xl text-gray-400 italic leading-[2] font-amiri">
               "منهجي يعتمد على استنطاق التاريخ السومري لإيجاد حلول لمشاكل المستقبل التقنية. الذكاء الاصطناعي بالنسبة لي هو 'مسلة' رقمية جديدة نسجل عليها وعينا الجمعي، تماماً كما فعل أجدادنا في أور وبابل."
             </p>
          </div>
        </div>
      </section>

      {/* 4. Quick Contact Section */}
      <section id="contact-quick" className="bg-gray-50 py-32 border-y border-gray-100">
        <div className="container px-6 max-w-5xl">
           <div className="bg-white rounded-[4rem] shadow-premium overflow-hidden border border-gray-100">
              <div className="row g-0">
                 <div className="col-md-5 bg-brand-navy p-16 text-white text-right space-y-12 flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 rounded-full -mr-32 -mt-32 blur-[80px]"></div>
                    <div className="space-y-6 relative z-10">
                       <h3 className="text-4xl font-bold font-reem text-brand-gold">رسالة من بغداد</h3>
                       <p className="text-white/50 text-base leading-relaxed">
                          يسعدني دائماً التواصل مع العقول المبدعة من العراق والعالم. سأقوم بالرد شخصياً على كل استفساراتكم الأدبية والتقنية.
                       </p>
                    </div>

                    <div className="space-y-6 relative z-10">
                       <div className="flex items-center gap-4 justify-end">
                          <span className="text-sm font-bold opacity-80">contact@alansari.com</span>
                          <div className="p-3 bg-white/5 rounded-2xl text-brand-gold"><Mail size={20} /></div>
                       </div>
                       <div className="flex items-center gap-4 justify-end">
                          <span className="text-sm font-bold opacity-80">بغداد، العراق</span>
                          <div className="p-3 bg-white/5 rounded-2xl text-brand-gold"><MapPin size={20} /></div>
                       </div>
                    </div>

                    <div className="pt-8 flex items-center gap-4 justify-end border-t border-white/5 relative z-10">
                       <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-gold">متصل للرد الفوري</span>
                       <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
                    </div>
                 </div>

                 <div className="col-md-7 p-16 text-right">
                    {formStatus === 'success' ? (
                       <div className="h-full flex flex-col items-center justify-center space-y-8 animate-in zoom-in duration-700 py-10">
                          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center shadow-xl">
                             <CheckCircle size={48} />
                          </div>
                          <div className="text-center space-y-3">
                             <h4 className="text-4xl font-bold font-reem text-brand-navy">تم الإرسال بنجاح!</h4>
                             <p className="text-gray-400 text-lg">شكراً لتواصلك، سأقوم بالرد على بريدك الإلكتروني قريباً.</p>
                          </div>
                          <button onClick={() => setFormStatus('idle')} className="text-brand-gold font-bold text-xs uppercase tracking-[0.3em] border-b-2 border-brand-gold pb-1 hover:text-brand-navy transition-all">إرسال رسالة أخرى</button>
                       </div>
                    ) : (
                       <form onSubmit={handleQuickContact} className="space-y-8">
                          <div className="row g-4">
                             <div className="col-md-6 space-y-3">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mr-2">الاسم</label>
                                <input 
                                   required 
                                   name="name"
                                   value={formData.name}
                                   onChange={handleChange}
                                   type="text" 
                                   className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 text-sm text-right focus:outline-none focus:border-brand-gold focus:bg-white transition-all shadow-sm" 
                                   placeholder="اسمك الكريم"
                                />
                             </div>
                             <div className="col-md-6 space-y-3">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mr-2">البريد الإلكتروني</label>
                                <input 
                                   required 
                                   name="email"
                                   value={formData.email}
                                   onChange={handleChange}
                                   type="email" 
                                   className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 text-sm text-right focus:outline-none focus:border-brand-gold focus:bg-white transition-all shadow-sm" 
                                   placeholder="email@example.com"
                                />
                             </div>
                             <div className="col-12 space-y-3">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mr-2">الرسالة</label>
                                <textarea 
                                   required 
                                   name="message"
                                   value={formData.message}
                                   onChange={handleChange}
                                   rows={5} 
                                   className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 text-sm text-right focus:outline-none focus:border-brand-gold focus:bg-white transition-all shadow-sm"
                                   placeholder="اكتب رسالتك هنا..."
                                ></textarea>
                             </div>
                          </div>
                          <button 
                             disabled={formStatus === 'sending'}
                             className="w-full bg-brand-navy text-white font-bold py-6 rounded-2xl hover:bg-brand-gold hover:text-brand-navy transition-all shadow-premium flex items-center justify-center gap-4 disabled:opacity-70 group"
                          >
                             {formStatus === 'sending' ? (
                                <>
                                   <Loader2 size={24} className="animate-spin" />
                                   <span className="text-sm uppercase tracking-widest">جاري الإرسال...</span>
                                </>
                             ) : (
                                <>
                                   <span className="text-sm uppercase tracking-widest">إرسال الرسالة الآن</span>
                                   <Send size={20} className="group-hover:translate-x-[-4px] group-hover:translate-y-[-4px] transition-transform" />
                                </>
                             )}
                          </button>
                       </form>
                    )}
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* 5. Call to Action */}
      <section className="container px-6 py-32 text-center">
         <div className="max-w-3xl mx-auto space-y-12">
            <h4 className="text-4xl font-bold text-brand-navy font-reem">استكشف المزيد من عالم علي الأنصاري</h4>
            <div className="flex flex-wrap justify-center gap-6">
               <Link to="/books" className="bg-brand-gold text-brand-navy px-12 py-5 rounded-full font-bold text-[12px] uppercase tracking-widest hover:bg-brand-navy hover:text-white transition-all shadow-premium transform hover:-translate-y-1">تصفح المكتبة الأدبية</Link>
               <Link to="/blog" className="border-2 border-brand-navy text-brand-navy px-12 py-5 rounded-full font-bold text-[12px] uppercase tracking-widest hover:bg-brand-navy hover:text-white transition-all transform hover:-translate-y-1">قراءة أحدث المقالات</Link>
            </div>
         </div>
      </section>
    </div>
  );
};

export default BiographyPage;
