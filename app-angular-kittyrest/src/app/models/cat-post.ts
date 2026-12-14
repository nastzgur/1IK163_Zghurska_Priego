
export interface CatPost {
  id: string;
  catName: string;
  title: string;
  description: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  userId: string;
  userName: string;
  createdAt: Date;
  likes: number;
}