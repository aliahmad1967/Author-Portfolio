
export interface Book {
  id: string;
  title: string;
  category: 'novel' | 'philosophy' | 'travel' | 'free';
  type: 'printed' | 'digital';
  description: string;
  coverImage: string;
  rating: number;
  reviewCount: number;
  publisher: string;
  year: number;
  isNew?: boolean;
}

export interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  image: string;
  content: string;
}

export interface Review {
  id: string;
  author: string;
  date: string;
  rating: number;
  comment: string;
  avatar: string;
}
