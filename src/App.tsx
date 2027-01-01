import React, { useState, useEffect } from 'react';
import { DishPost, UserProfile } from './types';
import { INITIAL_SOCIAL_FEED } from './data/mockSocialFeed';
import { BottomNav, ActiveTab } from './components/BottomNav';
import { FeedView } from './components/FeedView';
import { RankingsView } from './components/RankingsView';
import { PublishPostView } from './components/PublishPostView';
import { ProfileView } from './components/ProfileView';
import { AuthModal } from './components/AuthModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('feed');
  const [posts, setPosts] = useState<DishPost[]>(() => {
    const saved = localStorage.getItem('milano_social_posts');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return INITIAL_SOCIAL_FEED;
  });

  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('milano_social_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return null;
  });

  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Persist posts
  useEffect(() => {
    localStorage.setItem('milano_social_posts', JSON.stringify(posts));
  }, [posts]);

  // Persist user
  useEffect(() => {
    if (user) {
      localStorage.setItem('milano_social_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('milano_social_user');
    }
  }, [user]);

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const liked = user?.likedIds?.includes(postId);
        const newLikes = liked ? p.likesCount - 1 : p.likesCount + 1;
        const newScore = liked ? p.score - 1 : p.score + 1;

        if (user) {
          const updatedLiked = liked
            ? (user.likedIds || []).filter(id => id !== postId)
            : [...(user.likedIds || []), postId];
          setUser({ ...user, likedIds: updatedLiked });
        }

        return { ...p, likesCount: newLikes, score: newScore };
      }
      return p;
    }));
  };

  const handleSave = (postId: string) => {
    if (!user) {
      setIsAuthOpen(true);
      return;
    }

    const saved = user.savedDishIds?.includes(postId);
    const updatedSaved = saved
      ? user.savedDishIds.filter(id => id !== postId)
      : [...(user.savedDishIds || []), postId];

    setUser({ ...user, savedDishIds: updatedSaved });

    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const newSaves = saved ? p.savesCount - 1 : p.savesCount + 1;
        const newScore = saved ? p.score - 2 : p.score + 2;
        return { ...p, savesCount: newSaves, score: newScore };
      }
      return p;
    }));
  };

  const handleAddComment = (postId: string, text: string) => {
    const newComment = {
      id: `c-${Date.now()}`,
      user: user?.name || 'Giurato Anonimo',
      text,
      createdAt: 'Proprio ora',
    };

    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return { ...p, comments: [newComment, ...(p.comments || [])] };
      }
      return p;
    }));
  };

  const handlePostCreated = (newPost: DishPost) => {
    setPosts(prev => [newPost, ...prev]);
    setActiveTab('feed');
  };

  const handleDeletePost = (postId: string) => {
    setPosts(prev => prev.filter(p => p.id !== postId));
  };

  return (
    <div className="h-[100dvh] w-screen bg-[#111110] flex items-center justify-center overflow-hidden font-sans select-none">
      
      {/* Mobile App Frame Container on Desktop / Full Screen on Mobile */}
      <div className="relative h-[100dvh] w-full sm:max-w-[480px] sm:h-[100dvh] sm:border-x sm:border-white/10 bg-[#0F0F0E] text-white flex flex-col shadow-2xl overflow-hidden">
        
        {/* Main View Area */}
        <div className="flex-1 overflow-hidden relative">
          {activeTab === 'feed' && (
            <FeedView
              posts={posts}
              onLike={handleLike}
              onSave={handleSave}
              onAddComment={handleAddComment}
              userSavedIds={user?.savedDishIds || []}
              userLikedIds={user?.likedIds || []}
            />
          )}

          {activeTab === 'rankings' && (
            <RankingsView posts={posts} />
          )}

          {activeTab === 'publish' && (
            <PublishPostView
              user={user}
              onPostCreated={handlePostCreated}
              onOpenAuth={() => setIsAuthOpen(true)}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView
              user={user}
              posts={posts}
              savedIds={user?.savedDishIds || []}
              onOpenAuth={() => setIsAuthOpen(true)}
              onLogout={() => setUser(null)}
              onSelectPost={() => setActiveTab('feed')}
              onDeletePost={handleDeletePost}
              onUpdateBio={() => {}}
            />
          )}
        </div>

        {/* TikTok Style Bottom Navigation Bar */}
        <BottomNav
          activeTab={activeTab}
          onTabChange={(tab) => setActiveTab(tab)}
          savedCount={user?.savedDishIds?.length || 0}
        />

      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(u) => {
          setUser({ ...u, savedDishIds: [], likedIds: [] });
          setIsAuthOpen(false);
        }}
      />

    </div>
  );
}
