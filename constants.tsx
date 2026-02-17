
import { Book, Article, Review } from './types';

export const BOOKS: Book[] = [
  {
    id: '1',
    title: 'أسرار الأهوار',
    category: 'novel',
    type: 'printed',
    description: 'رواية ملحمية تغوص في أعماق النفس البشرية من خلال رحلة عبر فيافي الجنوب العراقي، حيث تتشابك الخيوط بين أساطير سومر وواقع بابل المرير.',
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop',
    rating: 4.9,
    reviewCount: 450,
    publisher: 'دار الرافدين للنشر',
    year: 2024,
    isNew: true
  },
  {
    id: '2',
    title: 'تأملات في حضارة وادي الرافدين',
    category: 'philosophy',
    type: 'printed',
    description: 'كتاب يجمع بين الفلسفة والتاريخ، يستعرض تأثير الحضارات العراقية القديمة على تطور المنطق الإنساني المعاصر.',
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop',
    rating: 4.5,
    reviewCount: 120,
    publisher: 'المؤسسة العربية للنشر - بغداد',
    year: 2023
  },
  {
    id: '3',
    title: 'ليالي شارع المتنبي',
    category: 'novel',
    type: 'digital',
    description: 'رواية مشوقة تدور أحداثها في أزقة بغداد القديمة، تكشف عن خبايا وأسرار لم تروَ من قبل في قلب المركز الثقافي العراقي.',
    coverImage: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop',
    rating: 4.7,
    reviewCount: 310,
    publisher: 'نشر ذاتي رقمي',
    year: 2023
  },
  {
    id: '4',
    title: 'رحلة إلى جبال كردستان',
    category: 'travel',
    type: 'digital',
    description: 'توثيق لرحلة جريئة في شمال العراق الساحر، مليئة بالمغامرات والمشاهدات الطبيعية التي تحبس الأنفاس.',
    coverImage: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=800&auto=format&fit=crop',
    rating: 4.8,
    reviewCount: 215,
    publisher: 'دار المكتشف العراقي',
    year: 2024
  },
  {
    id: '5',
    title: 'ما وراء الكلمات السومرية',
    category: 'philosophy',
    type: 'printed',
    description: 'دراسة نقدية في الأدب العراقي المعاصر، تبحث في المعاني المستترة خلف النصوص المسمارية وتأثيرها على اللغة الحديثة.',
    coverImage: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=800&auto=format&fit=crop',
    rating: 4.6,
    reviewCount: 88,
    publisher: 'بيت الحكمة - بغداد',
    year: 2022
  },
  {
    id: '6',
    title: 'رموز دجلة',
    category: 'novel',
    type: 'digital',
    description: 'مجموعة قصصية قصيرة تستلهم من التراث الشعبي البغدادي وتعيد صياغته في قالب سردي معاصر.',
    coverImage: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=800&auto=format&fit=crop',
    rating: 4.4,
    reviewCount: 156,
    publisher: 'أفق للنشر',
    year: 2023
  }
];

export const ARTICLES: Article[] = [
  {
    id: '1',
    title: 'مستقبل الأدب العراقي في العصر الرقمي',
    category: 'نقد أدبي',
    date: '2024-05-15',
    readTime: '10 دقائق',
    summary: 'الأدب العراقي ليس مجرد كلمات، بل هو امتداد لآلاف السنين من التدوين، يتجدد اليوم في ظل التحول الرقمي الكبير.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop',
    content: `في عالم يتسارع فيه التحول الرقمي، يجد الأدب العراقي نفسه أمام تحديات وفرص غير مسبوقة. من ألواح الطين إلى شاشات اللمس، بقيت الكلمة العراقية صامدة.

هذا المقال يستعرض كيف يمكن للذكاء الاصطناعي أن يكون أداة إبداعية بدلاً من أن يكون تهديداً للمؤلف العراقي، وكيف يمكن للكاتب المعاصر في بغداد أن يحافظ على أصالته.`
  },
  {
    id: '2',
    title: 'الفلسفة والواقع البغدادي: حوار متجدد',
    category: 'فكر',
    date: '2024-05-10',
    readTime: '7 دقائق',
    summary: 'رحلة عميقة في أعماق الفكر المعاصر وتأثيراته على حياتنا اليومية في شوارع بغداد النابضة بالحياة.',
    image: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1000&auto=format&fit=crop',
    content: 'لطالما كانت بغداد هي منارة الفلسفة. في هذا العصر، نحتاج للعودة إلى المبادئ الأساسية للتفكير المنطقي لمواجهة تحديات الواقع.'
  },
  {
    id: '3',
    title: 'الذكاء الاصطناعي في سوق السراي',
    category: 'تكنولوجيا',
    date: '2024-05-05',
    readTime: '12 دقيقة',
    summary: 'دراسة في الأدوات التقنية الحديثة التي تساعد المؤلفين العراقيين على تجاوز حدود الجغرافيا.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop',
    content: 'تعد التقنية اليوم هي المحرك الأساسي لانتشار الكتاب العراقي عالمياً. من قلب سوق السراي إلى المنصات العالمية.'
  }
];

export const REVIEWS: Review[] = [
  { id: '1', author: 'زيد البغدادي', date: '2024-03-25', rating: 5, comment: 'كتاب رائع، أسلوب السرد يذكرني بعظمة الرواية العراقية الكلاسيكية.', avatar: 'https://i.pravatar.cc/150?u=ahmed' },
  { id: '2', author: 'نور الهدى', date: '2024-04-02', rating: 4, comment: 'استمتعت جداً بالقراءة، الفلسفة الممزوجة بروح دجلة كانت ملهمة.', avatar: 'https://i.pravatar.cc/150?u=layla' }
];
