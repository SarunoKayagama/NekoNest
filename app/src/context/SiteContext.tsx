import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export interface Post {
  id: number;
  content: string;
  date: string;
  likes: number;
  comments: number;
  image?: string;
  isLiked?: boolean;
}

export interface Cosplay {
  id: number;
  title: string;
  character: string;
  series: string;
  year: string;
  image?: string;
}

export interface TelegramPost {
  id: number;
  text: string;
  date: string;
  views?: number;
}

export interface SiteData {
  profile: {
    name: string;
    nickname: string;
    description: string;
    bio: string;
    avatar: string;
    stats: {
      cosplays: string;
      characters: string;
      experience: string;
      subscribers: string;
    };
  };
  telegram: {
    channelName: string;
    username: string;
    description: string;
    subscribers: string;
    posts: string;
    updateFrequency: string;
    recentPosts: string[];
    parsedPosts: TelegramPost[];
  };
  posts: Post[];
  cosplays: Cosplay[];
}

const defaultData: SiteData = {
  profile: {
    name: 'Oreyna',
    nickname: 'Oreyna',
    description: 'Косплеер и любитель аниме-культуры',
    bio: 'Привет! Я Oreyna — косплеер и просто любитель аниме-культуры. Мой путь в мире косплея начался более 5 лет назад, и с тех пор я создала десятки образов любимых персонажей.\n\nКаждый косплей для меня — это возможность погрузиться в мир любимого персонажа, прочувствовать его историю и поделиться этим с вами. Я обожаю сложные костюмы с детальной проработкой и всегда стремлюсь к максимальной аутентичности.\n\nВ моём блоге вы найдёте процесс создания косплеев, фото с конвентов, а также просто мои мысли об аниме и всём, что меня вдохновляет.',
    avatar: '',
    stats: {
      cosplays: '50+',
      characters: '30+',
      experience: '5+',
      subscribers: '10K+',
    },
  },
  telegram: {
    channelName: 'NekoNest',
    username: '@NekoNest',
    description: 'Привет! Здесь я делюсь своими косплеями, закулисными моментами создания костюмов и просто общаюсь с вами. Присоединяйтесь к нашему уютному комьюнити! 💜',
    subscribers: '2.5K',
    posts: '150+',
    updateFrequency: 'Ежедневно',
    recentPosts: [
      'Новый косплей уже скоро! 👀',
      'За кадром фотосессии 📸',
      'Спасибо за поддержку на конвенте! 💕',
    ],
    parsedPosts: [],
  },
  posts: [
    {
      id: 1,
      content: 'Только что закончила новый косплей на Yae Miko! Этот образ занял у меня почти 3 месяца работы. Костюм полностью сшит вручную, а парик стилизовала сама. Что думаете? 🌸✨',
      date: '2024-02-10',
      likes: 234,
      comments: 45,
      image: 'cosplay1',
      isLiked: false,
    },
    {
      id: 2,
      content: 'Подготовка к AniMatrix идёт полным ходом! Буду там в субботу в образе Marin Kitagawa. Кто тоже идёт? Давайте встретимся! 💕',
      date: '2024-02-08',
      likes: 189,
      comments: 32,
      isLiked: false,
    },
    {
      id: 3,
      content: 'За кадром создания косплея — вот что происходит, когда я делаю аксессуары. Каждая деталь проходит через десятки итераций, пока не станет идеальной. Терпение и труд всё перетрут! 💪',
      date: '2024-02-01',
      likes: 312,
      comments: 67,
      image: 'workshop',
      isLiked: false,
    },
  ],
  cosplays: [
    { id: 1, title: 'Yae Miko', character: 'Yae Miko', series: 'Genshin Impact', year: '2024' },
    { id: 2, title: 'Marin Kitagawa', character: 'Marin Kitagawa', series: 'My Dress-Up Darling', year: '2023' },
    { id: 3, title: 'Raiden Shogun', character: 'Raiden Shogun', series: 'Genshin Impact', year: '2023' },
    { id: 4, title: 'Makima', character: 'Makima', series: 'Chainsaw Man', year: '2023' },
    { id: 5, title: 'Power', character: 'Power', series: 'Chainsaw Man', year: '2022' },
    { id: 6, title: 'Zero Two', character: 'Zero Two', series: 'Darling in the Franxx', year: '2022' },
  ],
};

interface SiteContextType {
  data: SiteData;
  updateProfile: (profile: Partial<SiteData['profile']>) => void;
  updateTelegram: (telegram: Partial<SiteData['telegram']>) => void;
  addPost: (post: Omit<Post, 'id' | 'date'>) => void;
  deletePost: (id: number) => void;
  updatePost: (id: number, post: Partial<Post>) => void;
  addCosplay: (cosplay: Omit<Cosplay, 'id'>) => void;
  deleteCosplay: (id: number) => void;
  updateCosplay: (id: number, cosplay: Partial<Cosplay>) => void;
  addTelegramPost: (post: string) => void;
  deleteTelegramPost: (index: number) => void;
  parseTelegramPosts: () => void;
  resetToDefault: () => void;
  isAdmin: boolean;
  setIsAdmin: (value: boolean) => void;
}

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(defaultData);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('oreyna-site-data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setData({ ...defaultData, ...parsed });
      } catch (e) {
        console.error('Failed to parse saved data');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('oreyna-site-data', JSON.stringify(data));
  }, [data]);

  const updateProfile = (profile: Partial<SiteData['profile']>) => {
    setData(prev => ({
      ...prev,
      profile: { ...prev.profile, ...profile },
    }));
  };

  const updateTelegram = (telegram: Partial<SiteData['telegram']>) => {
    setData(prev => ({
      ...prev,
      telegram: { ...prev.telegram, ...telegram },
    }));
  };

  const addPost = (post: Omit<Post, 'id' | 'date'>) => {
    const newPost: Post = {
      ...post,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
    };
    setData(prev => ({
      ...prev,
      posts: [newPost, ...prev.posts],
    }));
  };

  const deletePost = (id: number) => {
    setData(prev => ({
      ...prev,
      posts: prev.posts.filter(p => p.id !== id),
    }));
  };

  const updatePost = (id: number, post: Partial<Post>) => {
    setData(prev => ({
      ...prev,
      posts: prev.posts.map(p => p.id === id ? { ...p, ...post } : p),
    }));
  };

  const addCosplay = (cosplay: Omit<Cosplay, 'id'>) => {
    const newCosplay: Cosplay = {
      ...cosplay,
      id: Date.now(),
    };
    setData(prev => ({
      ...prev,
      cosplays: [...prev.cosplays, newCosplay],
    }));
  };

  const deleteCosplay = (id: number) => {
    setData(prev => ({
      ...prev,
      cosplays: prev.cosplays.filter(c => c.id !== id),
    }));
  };

  const updateCosplay = (id: number, cosplay: Partial<Cosplay>) => {
    setData(prev => ({
      ...prev,
      cosplays: prev.cosplays.map(c => c.id === id ? { ...c, ...cosplay } : c),
    }));
  };

  const addTelegramPost = (post: string) => {
    setData(prev => ({
      ...prev,
      telegram: {
        ...prev.telegram,
        recentPosts: [post, ...prev.telegram.recentPosts.slice(0, 4)],
      },
    }));
  };

  const deleteTelegramPost = (index: number) => {
    setData(prev => ({
      ...prev,
      telegram: {
        ...prev.telegram,
        recentPosts: prev.telegram.recentPosts.filter((_, i) => i !== index),
      },
    }));
  };

  const parseTelegramPosts = () => {
    // Simulate parsing from Telegram
    const mockParsedPosts: TelegramPost[] = [
      { id: 1, text: 'Новый пост из Telegram канала @NekoNest! 🎉', date: new Date().toISOString(), views: 1250 },
      { id: 2, text: 'За кулисами создания нового косплея 📸', date: new Date(Date.now() - 86400000).toISOString(), views: 980 },
      { id: 3, text: 'Спасибо всем за поддержку! 💜', date: new Date(Date.now() - 172800000).toISOString(), views: 1500 },
    ];
    
    setData(prev => ({
      ...prev,
      telegram: {
        ...prev.telegram,
        parsedPosts: mockParsedPosts,
        recentPosts: mockParsedPosts.map(p => p.text),
      },
    }));
  };

  const resetToDefault = () => {
    setData(defaultData);
    localStorage.removeItem('oreyna-site-data');
  };

  return (
    <SiteContext.Provider value={{
      data,
      updateProfile,
      updateTelegram,
      addPost,
      deletePost,
      updatePost,
      addCosplay,
      deleteCosplay,
      updateCosplay,
      addTelegramPost,
      deleteTelegramPost,
      parseTelegramPosts,
      resetToDefault,
      isAdmin,
      setIsAdmin,
    }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const context = useContext(SiteContext);
  if (context === undefined) {
    throw new Error('useSite must be used within a SiteProvider');
  }
  return context;
}
