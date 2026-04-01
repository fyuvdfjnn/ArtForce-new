export interface Artwork {
  id: string;
  title: string;
  author: string;
  avatar: string;
  imageUrl: string;
  type: 'image' | 'video';
  videoUrl?: string;
  likes: number;
  views: number;
  category: string;
  tags: string[];
  aspectRatio: number; // height/width ratio for masonry
}

export const categories = [
  { id: 'all', name: '全部', icon: '✨' },
  { id: 'portrait', name: '人物', icon: '👤' },
  { id: 'landscape', name: '风景', icon: '🏔️' },
  { id: 'anime', name: '动漫', icon: '🎨' },
  { id: 'scifi', name: '科幻', icon: '🚀' },
  { id: 'abstract', name: '抽象', icon: '🌀' },
  { id: 'fantasy', name: '奇幻', icon: '🐉' },
];

export const artworks: Artwork[] = [
  {
    id: '1',
    title: '精选视频作品',
    author: 'AI艺术家',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
    imageUrl: '/images/video-thumbnail-1.png',
    type: 'video',
    videoUrl: '/videos/artwork-1.mp4',
    likes: 2847,
    views: 15420,
    category: 'scifi',
    tags: ['视频', '精选', '创作'],
    aspectRatio: 0.56,
  },
  {
    id: '2',
    title: '清净殿堂',
    author: '漫漫悠悠',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    imageUrl: '/images/video-thumbnail-2.png',
    type: 'video',
    videoUrl: '/videos/artwork-2.mp4',
    likes: 5621,
    views: 28934,
    category: 'anime',
    tags: ['古风', '动漫', '宫殿'],
    aspectRatio: 0.56,
  },
  {
    id: '3',
    title: '天神降临',
    author: '神话画师',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    imageUrl: '/images/video-thumbnail-3.png',
    type: 'video',
    videoUrl: '/videos/artwork-3.mp4',
    likes: 7890,
    views: 45678,
    category: 'fantasy',
    tags: ['神话', '史诗', '战争'],
    aspectRatio: 0.56,
  },
  {
    id: '4',
    title: '武士风云',
    author: '东方画师',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
    imageUrl: '/images/video-thumbnail-4.png',
    type: 'video',
    videoUrl: '/videos/artwork-4.mp4',
    likes: 6234,
    views: 32156,
    category: 'anime',
    tags: ['武士', '古风', '动漫'],
    aspectRatio: 0.56,
  },
  {
    id: '5',
    title: '山水云雾',
    author: '国风画师',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    imageUrl: '/images/video-thumbnail-5.png',
    type: 'video',
    videoUrl: '/videos/artwork-5.mp4',
    likes: 4521,
    views: 23456,
    category: 'landscape',
    tags: ['山水', '风景', '意境'],
    aspectRatio: 0.56,
  },
];
