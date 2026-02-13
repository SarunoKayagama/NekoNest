import { useState } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface AdminLoginProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

// Default password - in production this should be handled server-side
const ADMIN_PASSWORD = 'oreyna2024';

export default function AdminLogin({ isOpen, onClose, onSuccess }: AdminLoginProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { setIsAdmin } = useSite();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true);
      setPassword('');
      onSuccess();
    } else {
      setError('Неверный пароль');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#0d0a12] border-purple-500/30 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gradient text-center">
            Вход в админ-панель
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-purple-400" />
            </div>
            <p className="text-gray-400">
              Введите пароль для доступа к управлению сайтом
            </p>
          </div>

          <div className="relative">
            <Input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Пароль"
              className="bg-purple-500/10 border-purple-500/30 text-white pr-12"
              autoFocus
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {error && (
            <p className="text-red-400 text-sm text-center">{error}</p>
          )}

          <Button 
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-6"
          >
            Войти
          </Button>

          <p className="text-center text-gray-500 text-xs">
            Пароль по умолчанию: oreyna2024
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
