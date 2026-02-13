import { useState } from 'react';
import { User, MessageSquare, Image, Send, LogOut, Plus, Trash2, Save, RefreshCw } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

type Tab = 'profile' | 'posts' | 'cosplays' | 'telegram';

export default function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const { data, updateProfile, updateTelegram, addPost, deletePost, addCosplay, deleteCosplay, addTelegramPost, deleteTelegramPost, parseTelegramPosts, setIsAdmin } = useSite();
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [profileForm, setProfileForm] = useState(data.profile);
  const [telegramForm, setTelegramForm] = useState(data.telegram);
  const [newPost, setNewPost] = useState('');
  const [newCosplay, setNewCosplay] = useState({ title: '', character: '', series: '', year: '' });
  const [newTelegramPost, setNewTelegramPost] = useState('');

  const handleSaveProfile = () => {
    updateProfile(profileForm);
    alert('Профиль сохранён!');
  };

  const handleSaveTelegram = () => {
    updateTelegram(telegramForm);
    alert('Настройки Telegram сохранены!');
  };

  const handleAddPost = () => {
    if (!newPost.trim()) return;
    addPost({ content: newPost, likes: 0, comments: 0 });
    setNewPost('');
    alert('Пост добавлен!');
  };

  const handleAddCosplay = () => {
    if (!newCosplay.title.trim()) return;
    addCosplay(newCosplay);
    setNewCosplay({ title: '', character: '', series: '', year: '' });
    alert('Косплей добавлен!');
  };

  const handleAddTelegramPost = () => {
    if (!newTelegramPost.trim()) return;
    addTelegramPost(newTelegramPost);
    setNewTelegramPost('');
    alert('Пост Telegram добавлен!');
  };

  const handleParseTelegram = () => {
    parseTelegramPosts();
    alert('Посты из Telegram загружены!');
  };

  const handleLogout = () => {
    setIsAdmin(false);
    onClose();
  };

  const tabs = [
    { id: 'profile' as Tab, label: 'Профиль', icon: User },
    { id: 'posts' as Tab, label: 'Посты', icon: MessageSquare },
    { id: 'cosplays' as Tab, label: 'Косплеи', icon: Image },
    { id: 'telegram' as Tab, label: 'Telegram', icon: Send },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#0d0a12] border-purple-500/30 text-white max-w-4xl max-h-[90vh] overflow-hidden p-0">
        <DialogHeader className="p-6 border-b border-purple-500/20">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-bold text-gradient">Админ-панель</DialogTitle>
            <Button variant="outline" size="sm" onClick={handleLogout} className="border-red-500/30 text-red-400 hover:bg-red-500/10">
              <LogOut className="w-4 h-4 mr-2" />
              Выйти
            </Button>
          </div>
        </DialogHeader>

        <div className="flex h-[70vh]">
          <div className="w-48 border-r border-purple-500/20 p-4">
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === tab.id 
                      ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' 
                      : 'text-gray-400 hover:bg-purple-500/10 hover:text-white'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-white mb-4">Редактирование профиля</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Имя / Ник</label>
                    <Input value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} className="bg-purple-500/10 border-purple-500/30 text-white" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Краткое описание</label>
                    <Input value={profileForm.description} onChange={(e) => setProfileForm({ ...profileForm, description: e.target.value })} className="bg-purple-500/10 border-purple-500/30 text-white" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Биография</label>
                    <Textarea value={profileForm.bio} onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })} className="bg-purple-500/10 border-purple-500/30 text-white min-h-[150px]" />
                  </div>
                  <div className="border-t border-purple-500/20 pt-4">
                    <h4 className="text-lg font-medium text-white mb-3">Статистика</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Косплеев</label>
                        <Input value={profileForm.stats.cosplays} onChange={(e) => setProfileForm({ ...profileForm, stats: { ...profileForm.stats, cosplays: e.target.value }})} className="bg-purple-500/10 border-purple-500/30 text-white" />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Персонажей</label>
                        <Input value={profileForm.stats.characters} onChange={(e) => setProfileForm({ ...profileForm, stats: { ...profileForm.stats, characters: e.target.value }})} className="bg-purple-500/10 border-purple-500/30 text-white" />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Лет опыта</label>
                        <Input value={profileForm.stats.experience} onChange={(e) => setProfileForm({ ...profileForm, stats: { ...profileForm.stats, experience: e.target.value }})} className="bg-purple-500/10 border-purple-500/30 text-white" />
                      </div>
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Подписчиков</label>
                        <Input value={profileForm.stats.subscribers} onChange={(e) => setProfileForm({ ...profileForm, stats: { ...profileForm.stats, subscribers: e.target.value }})} className="bg-purple-500/10 border-purple-500/30 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
                <Button onClick={handleSaveProfile} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                  <Save className="w-4 h-4 mr-2" />
                  Сохранить профиль
                </Button>
              </div>
            )}

            {activeTab === 'posts' && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-white mb-4">Управление постами</h3>
                <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/20">
                  <h4 className="text-lg font-medium text-white mb-3">Добавить новый пост</h4>
                  <Textarea value={newPost} onChange={(e) => setNewPost(e.target.value)} placeholder="Текст поста..." className="bg-purple-500/10 border-purple-500/30 text-white mb-3" />
                  <Button onClick={handleAddPost} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Добавить пост
                  </Button>
                </div>
                <div className="space-y-3">
                  <h4 className="text-lg font-medium text-white">Существующие посты</h4>
                  {data.posts.map((post) => (
                    <div key={post.id} className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/20">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-gray-300 text-sm line-clamp-2">{post.content}</p>
                          <p className="text-gray-500 text-xs mt-2">{post.date}</p>
                        </div>
                        <button onClick={() => deletePost(post.id)} className="ml-4 p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'cosplays' && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-white mb-4">Управление косплеями</h3>
                <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/20">
                  <h4 className="text-lg font-medium text-white mb-3">Добавить новый косплей</h4>
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <Input value={newCosplay.title} onChange={(e) => setNewCosplay({ ...newCosplay, title: e.target.value })} placeholder="Название" className="bg-purple-500/10 border-purple-500/30 text-white" />
                    <Input value={newCosplay.character} onChange={(e) => setNewCosplay({ ...newCosplay, character: e.target.value })} placeholder="Персонаж" className="bg-purple-500/10 border-purple-500/30 text-white" />
                    <Input value={newCosplay.series} onChange={(e) => setNewCosplay({ ...newCosplay, series: e.target.value })} placeholder="Аниме/Игра" className="bg-purple-500/10 border-purple-500/30 text-white" />
                    <Input value={newCosplay.year} onChange={(e) => setNewCosplay({ ...newCosplay, year: e.target.value })} placeholder="Год" className="bg-purple-500/10 border-purple-500/30 text-white" />
                  </div>
                  <Button onClick={handleAddCosplay} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Добавить косплей
                  </Button>
                </div>
                <div className="space-y-3">
                  <h4 className="text-lg font-medium text-white">Существующие косплеи</h4>
                  {data.cosplays.map((cosplay) => (
                    <div key={cosplay.id} className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/20">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white font-medium">{cosplay.title}</p>
                          <p className="text-gray-400 text-sm">{cosplay.series} • {cosplay.year}</p>
                        </div>
                        <button onClick={() => deleteCosplay(cosplay.id)} className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'telegram' && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-white mb-4">Настройки Telegram</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Название канала</label>
                    <Input value={telegramForm.channelName} onChange={(e) => setTelegramForm({ ...telegramForm, channelName: e.target.value })} className="bg-purple-500/10 border-purple-500/30 text-white" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Username (@...)</label>
                    <Input value={telegramForm.username} onChange={(e) => setTelegramForm({ ...telegramForm, username: e.target.value })} className="bg-purple-500/10 border-purple-500/30 text-white" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Описание канала</label>
                    <Textarea value={telegramForm.description} onChange={(e) => setTelegramForm({ ...telegramForm, description: e.target.value })} className="bg-purple-500/10 border-purple-500/30 text-white" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Подписчиков</label>
                      <Input value={telegramForm.subscribers} onChange={(e) => setTelegramForm({ ...telegramForm, subscribers: e.target.value })} className="bg-purple-500/10 border-purple-500/30 text-white" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Постов</label>
                      <Input value={telegramForm.posts} onChange={(e) => setTelegramForm({ ...telegramForm, posts: e.target.value })} className="bg-purple-500/10 border-purple-500/30 text-white" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Частота</label>
                      <Input value={telegramForm.updateFrequency} onChange={(e) => setTelegramForm({ ...telegramForm, updateFrequency: e.target.value })} className="bg-purple-500/10 border-purple-500/30 text-white" />
                    </div>
                  </div>
                  <Button onClick={handleSaveTelegram} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                    <Save className="w-4 h-4 mr-2" />
                    Сохранить настройки
                  </Button>
                </div>

                <div className="border-t border-purple-500/20 pt-6">
                  <h4 className="text-lg font-medium text-white mb-3">Загрузка постов из Telegram</h4>
                  <p className="text-gray-400 text-sm mb-3">Нажмите кнопку ниже, чтобы загрузить последние посты из канала {telegramForm.username}</p>
                  <Button onClick={handleParseTelegram} variant="outline" className="border-blue-500/30 text-blue-400 hover:bg-blue-500/10">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Загрузить посты из Telegram
                  </Button>
                </div>

                <div className="border-t border-purple-500/20 pt-6">
                  <h4 className="text-lg font-medium text-white mb-3">Последние посты</h4>
                  <div className="flex gap-2 mb-4">
                    <Input value={newTelegramPost} onChange={(e) => setNewTelegramPost(e.target.value)} placeholder="Текст поста..." className="bg-purple-500/10 border-purple-500/30 text-white flex-1" />
                    <Button onClick={handleAddTelegramPost} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {data.telegram.recentPosts.map((post, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-purple-500/5 border border-purple-500/20">
                        <p className="text-gray-300 text-sm flex-1">{post}</p>
                        <button onClick={() => deleteTelegramPost(index)} className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors ml-2">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
