
import React from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Truck } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="bg-brand-light bg-paper-texture min-h-screen pt-32 pb-24 animate-in fade-in duration-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-6 mb-24">
           <h1 className="text-5xl md:text-6xl font-bold font-serif-literary text-brand-navy tracking-tight">تواصل مع علي الأنصاري</h1>
           <div className="w-24 h-1 bg-brand-gold mx-auto"></div>
           <p className="text-gray-500 max-w-2xl mx-auto text-lg font-light leading-relaxed">
             يسعدني استقبال رسائل القراء من العراق والوطن العربي، والاستفسارات الإعلامية، وطلبات التعاون الأدبي والتقني.
           </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
           {/* Info Cards */}
           <div className="space-y-8">
              <div className="bg-brand-navy text-white p-12 rounded-sm shadow-2xl border-r-8 border-brand-gold">
                 <h3 className="text-brand-gold text-xl font-reem font-bold mb-10 uppercase tracking-widest">معلومات الاتصال</h3>
                 <div className="space-y-10">
                   <div className="flex gap-6 items-center">
                      <Mail className="text-brand-gold" size={24} />
                      <div className="space-y-1">
                         <span className="text-xs text-white/40 font-bold uppercase tracking-widest">البريد الإلكتروني</span>
                         <p className="text-sm">contact@alansari-tech.com</p>
                      </div>
                   </div>
                   <div className="flex gap-6 items-center">
                      <Phone className="text-brand-gold" size={24} />
                      <div className="space-y-1">
                         <span className="text-xs text-white/40 font-bold uppercase tracking-widest">الهاتف</span>
                         <p className="text-sm">964+ 770 000 0000</p>
                      </div>
                   </div>
                   <div className="flex gap-6 items-center">
                      <MapPin className="text-brand-gold" size={24} />
                      <div className="space-y-1">
                         <span className="text-xs text-white/40 font-bold uppercase tracking-widest">الموقع</span>
                         <p className="text-sm">بغداد، العراق</p>
                      </div>
                   </div>
                 </div>
              </div>
           </div>

           {/* Forms Section */}
           <div className="lg:col-span-2 space-y-12">
              <div className="bg-white p-12 rounded-sm shadow-xl border border-gray-100">
                 <div className="flex items-center gap-4 mb-10 border-r-4 border-brand-gold pr-6">
                    <MessageSquare className="text-brand-navy" size={28} />
                    <h3 className="text-2xl font-bold font-reem text-brand-navy">أرسل رسالة مباشرة</h3>
                 </div>
                 
                 <form className="row g-4">
                    <div className="col-md-6 space-y-2">
                       <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">الاسم الكامل</label>
                       <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-sm px-5 py-3 text-sm focus:outline-none focus:border-brand-gold" placeholder="الاسم هنا..." />
                    </div>
                    <div className="col-md-6 space-y-2">
                       <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">البريد الإلكتروني</label>
                       <input type="email" className="w-full bg-gray-50 border border-gray-100 rounded-sm px-5 py-3 text-sm focus:outline-none focus:border-brand-gold" placeholder="email@example.com" />
                    </div>
                    <div className="col-12 space-y-2">
                       <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">موضوع الرسالة</label>
                       <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-sm px-5 py-3 text-sm focus:outline-none focus:border-brand-gold" placeholder="بخصوص..." />
                    </div>
                    <div className="col-12 space-y-2">
                       <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">نص الرسالة</label>
                       <textarea rows={5} className="w-full bg-gray-50 border border-gray-100 rounded-sm px-5 py-3 text-sm focus:outline-none focus:border-brand-gold" placeholder="اكتب رسالتك هنا..."></textarea>
                    </div>
                    <div className="col-12 pt-4">
                       <button className="bg-brand-navy text-white px-12 py-4 font-bold text-[11px] uppercase tracking-[0.2em] shadow-lg hover:bg-brand-gold hover:text-brand-navy transition-all">
                          إرسال الرسالة
                       </button>
                    </div>
                 </form>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
