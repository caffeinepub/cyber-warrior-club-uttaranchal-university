import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useCreateWriteup } from '../hooks/api/useWriteups';
import { useAuth } from '../hooks/useAuth';
import AdminRouteGuard from '../components/auth/AdminRouteGuard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { toast } from 'sonner';
import { ArrowLeft, Upload } from 'lucide-react';

function UploadWriteupForm() {
  const navigate = useNavigate();
  const { userProfile } = useAuth();
  const createWriteup = useCreateWriteup();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState(userProfile?.name || '');
  const [tags, setTags] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const tagArray = tags
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0);

      await createWriteup.mutateAsync({
        title: title.trim(),
        content: content.trim(),
        author: author.trim() || 'Anonymous',
        tags: tagArray,
      });

      toast.success('Writeup created successfully!');
      navigate({ to: '/writeups' });
    } catch (error) {
      console.error('Failed to create writeup:', error);
      toast.error('Failed to create writeup. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <Button variant="ghost" onClick={() => navigate({ to: '/writeups' })} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Writeups
        </Button>

        <Card>
          <CardHeader>
            <CardTitle>Create New Writeup</CardTitle>
            <CardDescription>
              Share your cybersecurity knowledge with the community
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter writeup title"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="author">Author *</Label>
                <Input
                  id="author"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">Tags (comma-separated)</Label>
                <Input
                  id="tags"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="e.g., CTF, Web, Crypto"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Content *</Label>
                <Textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write your detailed writeup here..."
                  rows={15}
                  required
                />
              </div>

              <div className="flex gap-4">
                <Button type="submit" disabled={isSubmitting} className="gap-2">
                  <Upload className="h-4 w-4" />
                  {isSubmitting ? 'Creating...' : 'Create Writeup'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate({ to: '/writeups' })}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function UploadWriteupPage() {
  return (
    <AdminRouteGuard>
      <UploadWriteupForm />
    </AdminRouteGuard>
  );
}
