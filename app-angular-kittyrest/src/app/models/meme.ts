
export interface Meme {
  id: string;
  title: string;
  imageUrl: string;
  category: 'funny' | 'sleepy' | 'drama' | 'orange-cats';
}