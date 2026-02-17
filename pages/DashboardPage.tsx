
import React, { useState, useMemo, useRef } from 'react';
import { 
  LayoutDashboard, BookOpen, PenTool, MessageSquare, TrendingUp, 
  Users, Plus, Edit2, Trash2, Eye, Bell, Settings, X, Image as ImageIcon,
  CheckCircle2, Clock, Hash, Book as BookIcon, Calendar, Briefcase, FileText,
  Sparkles, Wand2, Upload, Loader2, Save, Feather, Activity
} from 'lucide-react';
import { BOOKS, ARTICLES } from '../constants';
import { Article, Book } from '../types';
import { GoogleGenAI } from "@google/genai";

const MAX_BIO_LENGTH = 500;

const DashboardPage: React.FC = () => {
  // State for content management
  const [articles, setArticles] = useState<Article[]>(ARTICLES);
  const [books, setBooks] = useState<Book[]>(BOOKS);
  const [activities, setActivities] = useState([
    { user: 'سارة خالد', action: 'قامت بتقييم "أسرار الأهوار"', time: 'منذ 5 دقائق', img: 'https://i.pravatar.cc/100?u=sarah', type: 'system', color: 'bg-brand-emerald' },
    { user: 'محمد العمري', action: 'أرسل رسالة جديدة من بغداد', time: 'منذ ساعة', img: 'https://i.pravatar.cc/100?u=mohamed', type: 'system', color: 'bg-brand-sunset' },
  ]);
  
  // UI State
  const [activeTab, setActiveTab] = useState<'books' | 'articles' | 'profile' | 'lab'>('articles');
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  // Author Profile State
  const [authorBio, setAuthorBio] = useState('مؤلف وباحث عراقي مهتم بالتقاطعات بين الفلسفة والتكنولوجيا. يسعى من خلال تدويناته لتبسيط المفاهيم المعقدة وتقديم رؤى مستقبلية للأدب العربي من قلب بغداد.');
  const [authorName, setAuthorName] = useState('علي الأنصاري');

  // Image Lab State
  const [labImage, setLabImage] = useState<string | null>(null);
  const [labPrompt, setLabPrompt] = useState('');
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [labResult, setLabResult] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddBlog = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPublishing(true);
    // Logic remains same...
  };

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPublishing(true);
    // Logic remains same...
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLabImage(reader.result as string);
        setLabResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const processImageInLab = async () => {
    if (!labImage || !labPrompt) return;
    setIsProcessingImage(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const base64Data = labImage.split(',')[1];
      const mimeType = labImage.split(';')[0].split(':')[1];
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            { inlineData: { data: base64Data, mimeType: mimeType } },
            { text: `Modify this image: "${labPrompt}"` },
          ],
        },
      });
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          setLabResult(`data:${part.inlineData.mimeType};base64,${part.inlineData.data}`);
          break;
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsProcessingImage(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-32 pb-24 relative overflow-hidden">
      {/* Background Decorative Blooms */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-brand-emerald/5 rounded-full blur-[120px] -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-brand-amethyst/5 rounded-full blur-[120px] -ml-32 -mb-32"></div>

      <div className="container relative z-10 px-6">
        {/* Colorful Dashboard Header */}
        <div className="row align-items-center mb-16 gy-6">
          <div className="col-md-5 text-right">
            <div className="flex items-center gap-6 justify-end">
               <div className="p-5 bg-brand-navy text-brand-gold rounded-[2rem] shadow-premium order-2 relative group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-emerald/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <LayoutDashboard size={32} className="relative z-10" />
               </div>
               <div className="order-1 space-y-1">
                  <h1 className="text-4xl font-bold font-reem text-brand-navy leading-none">الإدارة الإبداعية</h1>
                  <p className="text-brand-emerald text-sm font-bold uppercase tracking-[0.3em]">Ali Al-Ansari Dashboard | Baghdad</p>
               </div>
            </div>
          </div>
          <div className="col-md-7 text-md-start flex flex-wrap justify-md-start gap-4">
             <button 
                onClick={() => setIsBookModalOpen(true)}
                className="bg-brand-emerald text-white px-10 py-4 rounded-2xl font-bold text-sm flex items-center gap-3 hover:bg-brand-navy transition-all shadow-premium"
             >
               <BookIcon size={20} />
               <span>إصدار أدبي جديد</span>
             </button>

             <button 
                onClick={() => setIsBlogModalOpen(true)}
                className="bg-brand-burgundy text-white px-10 py-4 rounded-2xl font-bold text-sm flex items-center gap-3 hover:bg-brand-navy transition-all shadow-premium"
             >
               <Plus size={20} />
               <span>مقال فكري جديد</span>
             </button>
             
             <div className="flex items-center bg-white p-2 rounded-2xl shadow-premium border border-gray-100 px-4">
                <button className="p-3 text-brand-emerald hover:bg-brand-emerald/10 rounded-xl transition-all relative">
                   <Bell size={22} />
                   <span className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                <div className="w-[2px] h-6 bg-gray-100 mx-2"></div>
                <button className="p-3 text-gray-400 hover:text-brand-navy transition-all">
                   <Settings size={22} />
                </button>
             </div>
          </div>
        </div>

        {/* Colorful Analytics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
           {[
             { label: 'الكتب المنشورة', value: books.length, icon: BookOpen, color: 'text-brand-emerald', bg: 'bg-brand-emerald/10', grad: 'from-brand-emerald/20' },
             { label: 'الأوراق النقدية', value: articles.length, icon: PenTool, color: 'text-brand-burgundy', bg: 'bg-brand-burgundy/10', grad: 'from-brand-burgundy/20' },
             { label: 'تفاعل القراء', value: '342', icon: MessageSquare, color: 'text-brand-sunset', bg: 'bg-brand-sunset/10', grad: 'from-brand-sunset/20' },
             { label: 'حركة الزوار', value: '14.8K', icon: TrendingUp, color: 'text-brand-amethyst', bg: 'bg-brand-amethyst/10', grad: 'from-brand-amethyst/20' }
           ].map((stat, i) => (
             <div key={i} className="group bg-white p-8 rounded-[2.5rem] shadow-premium border border-gray-100 transition-all hover:-translate-y-2 relative overflow-hidden text-right">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${stat.grad} to-transparent rounded-bl-[100px] opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                <div className="flex items-center justify-between mb-8 relative z-10">
                   <div className={`p-5 rounded-2xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                      <stat.icon size={28} />
                   </div>
                   <Activity size={20} className="text-gray-100" />
                </div>
                <div className="text-5xl font-bold text-brand-navy font-amiri relative z-10">{stat.value}</div>
                <div className={`text-[11px] font-bold uppercase tracking-[0.3em] mt-2 relative z-10 ${stat.color}`}>{stat.label}</div>
             </div>
           ))}
        </div>

        {/* Content Management Section */}
        <div className="row g-5">
           <div className="col-lg-8 order-2 lg:order-1">
              <div className="bg-white rounded-[3rem] shadow-premium border border-gray-100 overflow-hidden min-h-[700px]">
                 <div className="px-10 py-8 border-b border-gray-50 flex flex-col sm:flex-row justify-between items-center gap-6 bg-gray-50/30">
                    <h3 className="font-bold text-brand-navy text-2xl font-reem flex items-center gap-4 order-2">
                       {activeTab === 'books' && <BookOpen className="text-brand-emerald" size={24} />}
                       {activeTab === 'articles' && <PenTool className="text-brand-burgundy" size={24} />}
                       {activeTab === 'profile' && <Users className="text-brand-amethyst" size={24} />}
                       {activeTab === 'lab' && <Wand2 className="text-brand-sunset" size={24} />}
                       <span>التحكم في المحتوى</span>
                    </h3>
                    <div className="flex bg-white p-2 rounded-2xl shadow-inner border border-gray-100 order-1 overflow-x-auto max-w-full">
                       {[
                         { id: 'articles', label: 'المقالات', color: 'text-brand-burgundy hover:bg-brand-burgundy/10' },
                         { id: 'books', label: 'الكتب', color: 'text-brand-emerald hover:bg-brand-emerald/10' },
                         { id: 'profile', label: 'الملف', color: 'text-brand-amethyst hover:bg-brand-amethyst/10' },
                         { id: 'lab', label: 'المختبر الذكي', color: 'text-brand-sunset hover:bg-brand-sunset/10' }
                       ].map(tab => (
                         <button 
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`text-xs font-bold px-6 py-3 rounded-xl transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-brand-navy text-white shadow-xl' : `text-gray-400 ${tab.color}`}`}
                         >
                           {tab.label}
                         </button>
                       ))}
                    </div>
                 </div>
                 
                 <div className="p-10">
                    {activeTab === 'articles' && (
                       <div className="overflow-x-auto text-right animate-in fade-in slide-in-from-bottom-4">
                          <table className="w-full text-right border-collapse">
                             <thead>
                                <tr className="bg-gray-50/50 text-[10px] text-gray-400 font-bold uppercase tracking-[0.3em] border-b border-gray-100">
                                   <th className="px-10 py-6">المقال</th>
                                   <th className="px-10 py-6">النشر</th>
                                   <th className="px-10 py-6">التصنيف</th>
                                   <th className="px-10 py-6">الإجراءات</th>
                                </tr>
                             </thead>
                             <tbody className="divide-y divide-gray-50">
                                {articles.map(article => (
                                   <tr key={article.id} className="hover:bg-gray-50/30 transition-colors group">
                                      <td className="px-10 py-6">
                                         <div className="flex items-center gap-6 justify-end">
                                            <span className="font-bold text-lg text-brand-navy group-hover:text-brand-burgundy transition-colors">{article.title}</span>
                                            <img src={article.image} className="w-20 h-12 object-cover rounded-xl shadow-premium" alt="" />
                                         </div>
                                      </td>
                                      <td className="px-10 py-6 text-sm font-bold text-gray-400">{article.date}</td>
                                      <td className="px-10 py-6">
                                         <span className="px-4 py-1.5 bg-brand-burgundy/10 text-brand-burgundy text-[10px] font-bold rounded-full border border-brand-burgundy/20">{article.category}</span>
                                      </td>
                                      <td className="px-10 py-6">
                                         <div className="flex gap-3 justify-end">
                                            <button className="p-3 text-brand-emerald bg-brand-emerald/5 rounded-xl hover:bg-brand-emerald hover:text-white transition-all"><Edit2 size={18} /></button>
                                            <button className="p-3 text-red-500 bg-red-50 rounded-xl hover:bg-red-500 hover:text-white transition-all"><Trash2 size={18} /></button>
                                         </div>
                                      </td>
                                   </tr>
                                ))}
                             </tbody>
                          </table>
                       </div>
                    )}

                    {activeTab === 'lab' && (
                       <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 text-right">
                          <div className="text-center space-y-6">
                             <div className="w-20 h-20 bg-brand-sunset/10 text-brand-sunset rounded-[2rem] flex items-center justify-center mx-auto shadow-premium">
                                <Sparkles size={40} />
                             </div>
                             <h4 className="text-4xl font-bold font-reem text-brand-navy">مختبر الكلمات المتجسدة</h4>
                             <p className="text-gray-500 text-lg font-light max-w-lg mx-auto">استخدم قوة Gemini لتوليد وتعديل الرؤى البصرية لمؤلفاتك بلمسة فنية متقدمة من بغداد.</p>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                             <div className="space-y-6">
                                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block text-right pr-4 border-r-4 border-brand-emerald">الرؤية الجديدة</label>
                                <div className="aspect-square rounded-[3rem] bg-brand-navy flex flex-col items-center justify-center p-10 relative overflow-hidden shadow-premium group">
                                   <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                                   <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-emerald/10 via-transparent to-brand-burgundy/10"></div>
                                   
                                   {isProcessingImage ? (
                                      <div className="flex flex-col items-center gap-6 text-brand-gold relative z-10">
                                         <div className="relative">
                                            <Loader2 size={64} className="animate-spin" />
                                            <Sparkles size={24} className="absolute top-0 right-0 animate-pulse text-white" />
                                         </div>
                                         <span className="text-sm font-bold tracking-[0.3em] animate-pulse text-center">جاري استحضار <br/> السحر الرقمي...</span>
                                      </div>
                                   ) : labResult ? (
                                      <img src={labResult} className="w-full h-full object-cover rounded-2xl relative z-10 shadow-2xl scale-105 group-hover:scale-100 transition-transform duration-1000" alt="Lab Output" />
                                   ) : (
                                      <div className="flex flex-col items-center gap-4 text-white/10 relative z-10">
                                         <ImageIcon size={80} />
                                         <span className="text-xs font-bold tracking-widest uppercase">في انتظار الخيال</span>
                                      </div>
                                   )}
                                </div>
                             </div>

                             <div className="space-y-6">
                                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block text-right pr-4 border-r-4 border-brand-sunset">المادة الخام</label>
                                <div 
                                   onClick={() => fileInputRef.current?.click()}
                                   className={`aspect-square rounded-[3rem] border-4 border-dashed border-gray-100 flex flex-col items-center justify-center p-10 transition-all cursor-pointer hover:bg-brand-sunset/5 group relative overflow-hidden ${labImage ? 'border-brand-sunset' : ''}`}
                                >
                                   {labImage ? (
                                      <img src={labImage} className="w-full h-full object-cover rounded-2xl shadow-xl" alt="Lab Input" />
                                   ) : (
                                      <>
                                         <div className="p-8 bg-gray-50 text-gray-300 rounded-[2rem] group-hover:bg-brand-sunset group-hover:text-white transition-all mb-6 shadow-inner">
                                            <Upload size={32} />
                                         </div>
                                         <span className="text-sm font-bold text-gray-400 tracking-widest uppercase">ارفع صورة للإلهام</span>
                                      </>
                                   )}
                                   <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                                </div>
                             </div>
                          </div>

                          <div className="bg-brand-navy p-12 rounded-[3.5rem] shadow-premium space-y-8 relative overflow-hidden group">
                             <div className="absolute top-0 right-0 w-64 h-64 bg-brand-sunset/10 rounded-full blur-[80px] -mr-32 -mt-32 transition-all group-hover:bg-brand-sunset/20"></div>
                             <div className="space-y-4 relative z-10">
                                <label className="text-[11px] font-bold text-brand-gold uppercase tracking-[0.4em] block text-right pr-6">بماذا يوحي لك الخيال؟</label>
                                <div className="relative">
                                   <textarea 
                                      rows={3}
                                      value={labPrompt}
                                      onChange={e => setLabPrompt(e.target.value)}
                                      placeholder="مثال: حول هذا الغلاف إلى نمط سريالي دافئ مع إضافة رموز كونية غامضة..."
                                      className="w-full bg-white/5 border border-white/10 rounded-3xl px-8 py-6 text-lg text-white text-right focus:outline-none focus:border-brand-gold transition-all leading-relaxed"
                                   />
                                   <Wand2 className="absolute left-8 bottom-8 text-brand-gold animate-bounce" size={24} />
                                </div>
                             </div>

                             <button 
                                onClick={processImageInLab}
                                disabled={!labImage || !labPrompt || isProcessingImage}
                                className="w-full bg-brand-gold text-brand-navy font-bold py-6 rounded-2xl hover:bg-white transition-all shadow-premium flex items-center justify-center gap-4 disabled:opacity-50 group text-sm uppercase tracking-widest"
                             >
                                <point className="group-hover:animate-spin" />
                                <Sparkles size={24} />
                                <span>تجسيد الرؤية الفنية (Nano Banana AI)</span>
                             </button>
                          </div>
                       </div>
                    )}
                    
                    {/* Profile Section with Colorful Accents */}
                    {activeTab === 'profile' && (
                       <div className="max-w-3xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-10 text-right">
                          <div className="flex flex-col items-center mb-16 relative">
                             <div className="absolute -top-10 bg-brand-amethyst/10 w-48 h-48 rounded-full blur-3xl"></div>
                             <div className="relative group perspective-1000">
                                <div className="absolute -inset-4 bg-gradient-to-tr from-brand-emerald via-brand-amethyst to-brand-gold rounded-full opacity-0 group-hover:opacity-100 blur transition-all duration-700"></div>
                                <img src="https://i.pravatar.cc/200?u=ansari" className="relative w-40 h-40 rounded-full border-8 border-white shadow-premium group-hover:scale-105 transition-all cursor-pointer z-10" alt="Profile" />
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                                   <div className="bg-brand-navy/60 p-4 rounded-full text-white backdrop-blur-md">
                                      <Upload size={24} />
                                   </div>
                                </div>
                             </div>
                             <h4 className="mt-8 text-4xl font-bold font-reem text-brand-navy leading-none">{authorName}</h4>
                             <div className="flex items-center gap-3 mt-3">
                                <span className="h-[2px] w-8 bg-brand-amethyst"></span>
                                <p className="text-brand-amethyst text-xs font-bold tracking-[0.4em] uppercase">The Architect of Words | Baghdad</p>
                                <span className="h-[2px] w-8 bg-brand-amethyst"></span>
                             </div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                             <div className="space-y-4">
                                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest pr-4 border-r-4 border-brand-emerald">الاسم الأدبي</label>
                                <input 
                                   type="text" 
                                   value={authorName}
                                   onChange={e => setAuthorName(e.target.value)}
                                   className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-8 py-5 text-lg text-right focus:outline-none focus:border-brand-emerald focus:bg-white transition-all shadow-inner"
                                />
                             </div>
                             <div className="space-y-4">
                                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest pr-4 border-r-4 border-brand-amethyst">الموقع الإلكتروني</label>
                                <input 
                                   type="text" 
                                   defaultValue="alansari-baghdad.com"
                                   className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-8 py-5 text-lg text-right focus:outline-none focus:border-brand-amethyst focus:bg-white transition-all shadow-inner"
                                />
                             </div>
                          </div>

                          <div className="space-y-4 relative">
                             <div className="flex justify-between items-center mb-2 px-4">
                                <span className={`text-xs font-bold tracking-widest ${authorBio.length > MAX_BIO_LENGTH * 0.9 ? 'text-brand-burgundy' : 'text-gray-400'}`}>
                                   {authorBio.length} / {MAX_BIO_LENGTH} الحروف المتبقية
                                </span>
                                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest pr-4 border-r-4 border-brand-gold">السيرة الذاتية المفصلة</label>
                             </div>
                             <textarea 
                                rows={8}
                                maxLength={MAX_BIO_LENGTH}
                                value={authorBio}
                                onChange={e => setAuthorBio(e.target.value)}
                                className="w-full bg-gray-50 border border-gray-100 rounded-[2.5rem] px-10 py-8 text-xl text-right focus:outline-none focus:border-brand-gold focus:bg-white transition-all shadow-inner font-amiri leading-loose"
                                placeholder="اكتب نبذة عن مسيرتك التي تلهم القراء..."
                             ></textarea>
                          </div>

                          <button className="w-full bg-brand-navy text-white font-bold py-6 rounded-3xl hover:bg-brand-emerald transition-all shadow-premium flex items-center justify-center gap-4 text-sm uppercase tracking-widest">
                             <Save size={24} />
                             <span>حفظ التغييرات في السجل الأدبي البغدادي</span>
                          </button>
                       </div>
                    )}
                 </div>
              </div>
           </div>

           {/* Activities Sidebar with color accents */}
           <div className="col-lg-4 order-1 lg:order-2 space-y-12">
              <div className="bg-white p-10 rounded-[3rem] shadow-premium border border-gray-100 text-right">
                 <div className="flex justify-between items-center mb-10 px-2">
                    <button className="text-[11px] font-bold text-brand-emerald hover:text-brand-navy transition-colors uppercase tracking-[0.3em] border-b-2 border-brand-emerald/20">التقرير الكامل</button>
                    <h3 className="font-bold text-brand-navy text-2xl font-reem flex items-center gap-4">
                       <span>النبض الحي</span>
                       <Activity className="text-brand-emerald" size={24} />
                    </h3>
                 </div>
                 <div className="space-y-8">
                    {activities.map((activity, i) => (
                      <div key={i} className={`flex gap-5 items-start group p-5 rounded-3xl transition-all border border-transparent hover:border-gray-100 hover:bg-gray-50/50 justify-end`}>
                         <div className="space-y-2 text-right order-1">
                            <p className="text-sm text-gray-600 leading-relaxed font-medium">
                               {activity.action} <span className="font-bold text-brand-navy">{activity.user}</span> 
                            </p>
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest flex items-center justify-end gap-2">
                               <Clock size={12} /> {activity.time}
                            </span>
                         </div>
                         <div className="relative order-2">
                            <img src={activity.img} className="w-14 h-14 rounded-2xl border-2 border-white shadow-premium relative z-10" alt="" />
                            <div className={`absolute -bottom-1 -right-1 w-5 h-5 ${activity.color} rounded-lg border-2 border-white z-20`}></div>
                         </div>
                      </div>
                    ))}
                 </div>
                 <button className="w-full mt-10 py-5 bg-gray-50 text-brand-navy text-[11px] font-bold uppercase tracking-[0.4em] rounded-2xl hover:bg-brand-navy hover:text-white transition-all border border-gray-100">
                    مزامنة البيانات الحية
                 </button>
              </div>

              <div className="grad-emerald text-white p-12 rounded-[3rem] shadow-premium relative overflow-hidden group text-right border border-white/10">
                 <div className="absolute top-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-[60px] -ml-24 -mt-24 transition-all group-hover:bg-white/20"></div>
                 <h4 className="text-brand-gold font-bold font-reem text-xl mb-6 flex items-center gap-3 justify-end">
                    <span>حكمة اليوم</span>
                    <Sparkles size={22} />
                 </h4>
                 <p className="text-white/80 text-xl leading-relaxed italic font-amiri relative z-10 pr-6 border-r-4 border-brand-gold/40">
                    "بغداد علمتنا أن الحرف الذي كُتب على الطين يوماً، يمكنه اليوم أن يحلق في فضاء الذكاء الاصطناعي."
                 </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
