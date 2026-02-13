import { useState, useEffect, useRef } from 'react';
import { MessageSquare, Heart, Share2 } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { Button } from '@/components/ui/button';

export default function Microblog() {
  const { data, updatePost } = useSite();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleLike = (postId: number) => {
    const post = data.posts.find(p => p.id === postId);
    if (post) {
      updatePost(postId, {
        likes: post.isLiked ? post.likes - 1 : post.likes + 1,
        isLiked: !post.isLiked,
      });
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <section 
      ref={sectionRef}
      id="microblog" 
      className="py-24 px-4 relative"
    >
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div 
          className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Микроблог</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Новости, мысли и за кулисами мира косплея
          </p>
        </div>

        {/* Posts */}
        <div className="space-y-6">
          {data.posts.map((post, index) => (
            <article 
              key={post.id}
              className={`p-6 rounded-2xl bg-purple-500/5 border border-purple-500/20 hover:border-purple-500/40 transition-all animate-slideIn`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Post header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <span className="text-white font-bold">{data.profile.name[0]}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-white">{data.profile.name}</h3>
                  <p className="text-sm text-gray-400">{formatDate(post.date)}</p>
                </div>
              </div>

              {/* Post content */}
              <p className="text-gray-300 mb-4 leading-relaxed">{post.content}</p>

              {/* Post actions */}
              <div className="flex items-center gap-6 pt-4 border-t border-purple-500/20">
                <button 
                  onClick={() => handleLike(post.id)}
                  className={`flex items-center gap-2 transition-colors ${post.isLiked ? 'text-pink-400' : 'text-gray-400 hover:text-pink-400'}`}
                >
                  <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} />
                  <span>{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors">
                  <MessageSquare className="w-5 h-5" />
                  <span>{post.comments}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors ml-auto">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Load more */}
        <div className="text-center mt-8">
          <Button 
            variant="outline" 
            className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10"
          >
            Загрузить ещё
          </Button>
        </div>
      </div>
    </section>
  );
}
