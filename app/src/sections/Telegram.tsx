import { useEffect, useRef, useState } from 'react';
import { Send, Users, MessageCircle, Bell, ExternalLink } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { Button } from '@/components/ui/button';

export default function Telegram() {
  const { data } = useSite();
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const telegram = data.telegram;
  const channelUrl = `https://t.me/${telegram.username.replace('@', '')}`;

  return (
    <section 
      ref={sectionRef}
      id="telegram" 
      className="py-24 px-4 relative"
    >
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto relative">
        {/* Header */}
        <div 
          className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Telegram канал</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Подписывайтесь, чтобы быть в курсе всех новостей
          </p>
        </div>

        {/* Telegram Widget Card */}
        <div 
          className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <div className="relative rounded-3xl overflow-hidden border border-blue-500/30 bg-gradient-to-br from-[#1a2332] to-[#151b24]">
            {/* Telegram header */}
            <div className="bg-gradient-to-r from-[#24A1DE] to-[#1E96C8] p-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                  <Send className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{telegram.channelName}</h3>
                  <p className="text-blue-100 text-sm">{telegram.username}</p>
                </div>
              </div>
            </div>

            {/* Channel info */}
            <div className="p-6">
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
                  <Users className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{telegram.subscribers}</div>
                  <div className="text-xs text-gray-400">Подписчиков</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
                  <MessageCircle className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{telegram.posts}</div>
                  <div className="text-xs text-gray-400">Постов</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
                  <Bell className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{telegram.updateFrequency}</div>
                  <div className="text-xs text-gray-400">Обновления</div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6 p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
                <p className="text-gray-300 leading-relaxed">
                  {telegram.description}
                </p>
              </div>

              {/* Recent posts preview */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">
                  Последние посты
                </h4>
                <div className="space-y-3">
                  {telegram.recentPosts.map((post, i) => (
                    <div 
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-lg bg-blue-500/5 border border-blue-500/10 hover:border-blue-500/30 transition-colors"
                    >
                      <div className="w-2 h-2 rounded-full bg-blue-400" />
                      <span className="text-gray-300 text-sm">{post}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <a 
                href={channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button 
                  className="w-full bg-gradient-to-r from-[#24A1DE] to-[#1E96C8] hover:from-[#1E96C8] hover:to-[#1784B0] text-white font-semibold py-6 rounded-xl transition-all hover:scale-[1.02]"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Подписаться на канал
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
