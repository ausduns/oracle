
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import PremiumGuard from '@/components/auth/PremiumGuard';
import { Loader2, MessageSquare, Users } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface Post {
  id: string;
  title: string;
  content: string;
  created_at: string;
  user_id: string;
  category_id: number;
  category_name?: string;
  username?: string;
}

interface Category {
  id: number;
  name: string;
  description: string;
}

const ForumDashboard = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [categoryId, setCategoryId] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState('discussions');
  
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data, error } = await supabase
          .from('forum_categories')
          .select('*');
          
        if (error) throw error;
        setCategories(data || []);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    
    fetchCategories();
  }, []);
  
  useEffect(() => {
    const fetchPosts = async () => {
      setIsLoading(true);
      try {
        const { data: postsData, error: postsError } = await supabase
          .from('forum_posts')
          .select(`
            *,
            category_id (
              id,
              name
            )
          `)
          .order('created_at', { ascending: false });
          
        if (postsError) throw postsError;
        
        // Get unique user IDs from posts
        const userIds = [...new Set(postsData.map(post => post.user_id))];
        
        // Fetch usernames for all posts in batch
        const { data: profilesData, error: profilesError } = await supabase
          .from('profiles')
          .select('id, username')
          .in('id', userIds);
          
        if (profilesError) throw profilesError;
        
        // Create a map of user IDs to usernames
        const usernameMap = new Map();
        profilesData?.forEach(profile => {
          usernameMap.set(profile.id, profile.username || 'Anonymous User');
        });
        
        // Add usernames and category names to posts
        const enrichedPosts = postsData.map(post => ({
          ...post,
          username: usernameMap.get(post.user_id) || 'Anonymous User',
          category_name: post.category_id?.name || 'Uncategorized'
        }));
        
        setPosts(enrichedPosts);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchPosts();
  }, []);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !categoryId || !title || !content) return;
    
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase
        .from('forum_posts')
        .insert({
          title,
          content,
          user_id: user.id,
          category_id: parseInt(categoryId)
        });
        
      if (error) throw error;
      
      setTitle('');
      setContent('');
      setCategoryId('');
      
      // Refresh posts after submission
      const { data: newPosts, error: postsError } = await supabase
        .from('forum_posts')
        .select(`
          *,
          category_id (
            id,
            name
          )
        `)
        .order('created_at', { ascending: false });
        
      if (postsError) throw postsError;
      setPosts(newPosts as Post[]);
      
    } catch (error) {
      console.error('Error creating post:', error);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <PremiumGuard>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-serif">Community Forum</h1>
          <Button className="bg-accent hover:bg-accent/90" onClick={() => setActiveTab('create')}>
            Start Discussion
          </Button>
        </div>
        
        <Tabs defaultValue="discussions" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-6 bg-muted/50">
            <TabsTrigger value="discussions" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              <span>Discussions</span>
            </TabsTrigger>
            <TabsTrigger value="categories" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>Categories</span>
            </TabsTrigger>
            <TabsTrigger value="create">Create Post</TabsTrigger>
          </TabsList>
          
          <div className="bg-background border rounded-lg p-6 shadow-sm">
            <TabsContent value="discussions" className="mt-0">
              {isLoading ? (
                <div className="flex justify-center p-8">
                  <Loader2 className="h-8 w-8 animate-spin text-accent" />
                </div>
              ) : posts.length > 0 ? (
                <div className="space-y-6">
                  {posts.map(post => (
                    <div key={post.id} className="border border-border rounded-lg p-5 transition-all duration-200 hover:shadow-md">
                      <div className="flex items-center justify-between mb-3">
                        <span className="bg-accent/10 text-accent text-xs px-2 py-1 rounded-full font-medium">
                          {post.category_name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(post.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <h3 className="text-xl font-medium mb-3">{post.title}</h3>
                      <p className="text-muted-foreground mb-4 line-clamp-3">{post.content}</p>
                      <div className="text-sm">
                        Posted by <span className="font-medium">{post.username}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center p-10 bg-muted/20 rounded-lg">
                  <h3 className="text-lg font-medium mb-2">No discussions yet</h3>
                  <p className="text-muted-foreground mb-4">Be the first to start a conversation!</p>
                  <Button onClick={() => setActiveTab('create')} className="bg-accent hover:bg-accent/90">
                    Create Discussion
                  </Button>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="categories" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {categories.map(category => (
                  <div key={category.id} className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <h4 className="text-lg font-medium mb-1">{category.name}</h4>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="create" className="mt-0">
              <div className="max-w-2xl mx-auto">
                <h2 className="text-2xl font-serif mb-6">Create Discussion</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="category" className="block text-sm font-medium mb-1">
                      Category
                    </label>
                    <Select
                      value={categoryId}
                      onValueChange={setCategoryId}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(category => (
                          <SelectItem key={category.id} value={category.id.toString()}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label htmlFor="title" className="block text-sm font-medium mb-1">
                      Title
                    </label>
                    <Input
                      id="title"
                      value={title}
                      onChange={e => setTitle(e.target.value)}
                      placeholder="Discussion title"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="content" className="block text-sm font-medium mb-1">
                      Content
                    </label>
                    <Textarea
                      id="content"
                      value={content}
                      onChange={e => setContent(e.target.value)}
                      placeholder="Share your thoughts..."
                      rows={5}
                      required
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    className="w-full bg-accent hover:bg-accent/90 text-white"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> 
                        Posting...
                      </>
                    ) : (
                      'Post Discussion'
                    )}
                  </Button>
                </form>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </PremiumGuard>
  );
};

export default ForumDashboard;
