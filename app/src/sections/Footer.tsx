import { Send, Instagram, Youtube, Heart } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

const socialLinks = [
  { icon: Send, label: 'Telegram', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
];

const footerLinks = [
  { label: 'Главная', href: '#hero' },
  { label: 'Обо мне', href: '#about' },
  { label: 'Блог', href: '#microblog' },
  { label: 'Галерея', href: '#gallery' },
  { label: 'Telegram', href: '#telegram' },
];

export default function Footer() {
  const { data } = useSite();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const telegramUrl = `https://t.me/${data.telegram.username.replace('@', '')}`;

  return (
    <footer className="py-16 px-4 border-t border-purple-500/20">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-gradient mb-4">{data.profile.name.toUpperCase()}</h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              {data.profile.description}. 
              Создаю образы любимых персонажей и делюсь этим с миром.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.label === 'Telegram' ? telegramUrl : social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 hover:bg-purple-500/20 hover:text-purple-300 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Навигация</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Контакты</h4>
            <p className="text-gray-400 mb-2">
              Для сотрудничества и вопросов:
            </p>
            <a 
              href={`https://t.me/${data.telegram.username.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 hover:text-purple-300 transition-colors"
            >
              {data.telegram.username}
            </a>
            <div className="mt-6 p-4 rounded-xl bg-purple-500/5 border border-purple-500/20">
              <p className="text-sm text-gray-400">
                Открыта к коллаборациям, приглашениям на конвенты и совместным проектам!
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-purple-500/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 {data.profile.name} Cosplay. Все права защищены.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Сделано с <Heart className="w-4 h-4 text-pink-500 fill-pink-500" /> для фанатов
          </p>
        </div>
      </div>
    </footer>
  );
}
