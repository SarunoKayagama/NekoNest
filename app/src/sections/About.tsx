import { useEffect, useRef, useState } from 'react';
import { Camera, Heart, Star, Users } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { data } = useSite();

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

  const stats = [
    { icon: Camera, label: 'Косплеев', value: data.profile.stats.cosplays },
    { icon: Heart, label: 'Персонажей', value: data.profile.stats.characters },
    { icon: Star, label: 'Лет опыта', value: data.profile.stats.experience },
    { icon: Users, label: 'Подписчиков', value: data.profile.stats.subscribers },
  ];

  const bioParagraphs = data.profile.bio.split('\n\n');

  return (
    <section 
      ref={sectionRef}
      id="about" 
      className="py-24 px-4 relative"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <div 
            className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Decorative frame */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-purple-600/30 to-pink-600/30 blur-xl" />
              
              {/* Avatar placeholder with gradient */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-purple-500/30 bg-gradient-to-br from-purple-900/50 to-pink-900/50 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <span className="text-5xl font-bold text-white">{data.profile.name[0]}</span>
                  </div>
                  <p className="text-purple-300 text-lg">{data.profile.name}</p>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 px-4 py-2 rounded-full bg-purple-600 text-white text-sm font-semibold animate-float">
                Cosplayer
              </div>
            </div>
          </div>

          {/* Content side */}
          <div 
            className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient">Обо мне</span>
            </h2>
            
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              {bioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className="text-center p-4 rounded-2xl bg-purple-500/5 border border-purple-500/20 hover:border-purple-500/40 transition-colors"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <stat.icon className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
