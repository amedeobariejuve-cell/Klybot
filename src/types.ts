export type Neighborhood = 
  | 'Tutti'
  | 'Brera'
  | 'Navigli'
  | 'Isola'
  | 'Centro Storico'
  | 'Porta Romana'
  | 'Paolo Sarpi'
  | 'Porta Venezia';

export interface CommentItem {
  id: string;
  user: string;
  text: string;
  createdAt: string;
}

export interface DishPost {
  id: string;
  restaurantId: string;
  restaurantName: string;
  restaurantAvatar: string;
  neighborhood: Neighborhood | string;
  rankInZone: number;
  dishName: string;
  price: number;
  image: string;
  caption: string;
  story: string;
  likesCount: number;
  savesCount: number;
  comments: CommentItem[];
  isSignature: boolean;
  score: number; // calculated points
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  savedDishIds: string[];
  likedDishIds: string[];
  likedIds?: string[];
  isOwner?: boolean;
  restaurantId?: string;
}
