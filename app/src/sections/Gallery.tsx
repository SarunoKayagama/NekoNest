import { useState, useEffect, useRef } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

export default function Gallery() {
  const { data } = useSite();
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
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

  const openLightbox = (id: number) => {
    setSelectedImage(id);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    
    const currentIndex = data.cosplays.findIndex(c => c.id === selectedImage);
    let newIndex: number;
    
    if (direction === 'prev') {
      newIndex = currentIndex === 0 ? data.cosplays.length - 1 : currentIndex - 1;
    } else {
      newIndex = currentIndex === data.cosplays.length - 1 ? 0 : currentIndex + 1;
    }
    
    setSelectedImage(data.cosplays[newIndex].id);
  };

  const selectedCosplay = data.cosplays.find(c => c.id === selectedImage);

  return (
    <section 
      ref={sectionRef}
      id="gallery" 
      className="py-24 px-4 relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div 
          className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Галерея</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Мои косплеи за последние годы
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.cosplays.map((cosplay, index) => (
            <div
              key={cosplay.id}
              onClick={() => openLightbox(cosplay.id)}
              className={`group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer border border-purple-500/20 hover:border-purple-500/50 transition-all duration-500 hover:scale-[1.02] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Placeholder gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-pink-900/30 to-purple-900/50" />
              
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-3xl font-bold text-white/80">{cosplay.title[0]}</span>
                </div>
                <h3 className="text-xl font-bold text-white text-center">{cosplay.title}</h3>
              </div>

              {/* Hover info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-purple-300 text-sm mb-1">{cosplay.series}</p>
                <p className="text-gray-400 text-xs">{cosplay.year}</p>
              </div>

              {/* Zoom icon */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-purple-600/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-5 h-5 text-white" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && selectedCosplay && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button 
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-10"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Navigation */}
          <button 
            onClick={(e) => { e.stopPropagation(); navigateImage('prev'); }}
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-10"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); navigateImage('next'); }}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-10"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Image container */}
          <div 
            className="max-w-4xl max-h-[80vh] w-full mx-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[3/4] max-h-[70vh] rounded-2xl overflow-hidden bg-gradient-to-br from-purple-900/50 to-pink-900/50 flex items-center justify-center mb-4">
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 flex items-center justify-center">
                  <span className="text-6xl font-bold text-white/80">{selectedCosplay.title[0]}</span>
                </div>
                <p className="text-gray-400">Фото косплея</p>
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-1">{selectedCosplay.character}</h3>
              <p className="text-purple-400">{selectedCosplay.series}</p>
              <p className="text-gray-500 text-sm mt-1">{selectedCosplay.year}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
