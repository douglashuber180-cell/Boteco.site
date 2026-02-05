
export interface Review {
  name: string;
  rating: number;
  comment: string;
  date: string;
  isLocalGuide?: boolean;
}

export interface MenuItem {
  name: string;
  description: string;
  price?: string;
  category: 'lunch' | 'dinner' | 'drinks' | 'portions';
}
