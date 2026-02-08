import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useCreateResource } from '../hooks/api/useResources';
import { useCreateEvent } from '../hooks/api/useEvents';
import { useCreateNews } from '../hooks/api/useNews';
import { useListDoubts, useResolveDoubt } from '../hooks/api/useDoubts';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import AdminRouteGuard from '../components/auth/AdminRouteGuard';
import { toast } from 'sonner';
import { useNavigate } from '@tanstack/react-router';
import { FileText, BookOpen, Calendar as CalendarIcon, Newspaper, MessageCircleQuestion } from 'lucide-react';

function AdminDashboardContent() {
  const navigate = useNavigate();
  const createResource = useCreateResource();
  const createEvent = useCreateEvent();
  const createNews = useCreateNews();
  const resolveDoubt = useResolveDoubt();
  const { data: doubts } = useListDoubts(false);

  const [resourceForm, setResourceForm] = useState({
    title: '',
    url: '',
    description: '',
    category: '',
  });

  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    date: '',
    registrationLink: '',
  });

  const [newsForm, setNewsForm] = useState({
    title: '',
    content: '',
    author: '',
    category: '',
  });

  const [resolutionNote, setResolutionNote] = useState('');
  const [selectedDoubtId, setSelectedDoubtId] = useState('');
  const [isResolveDialogOpen, setIsResolveDialogOpen] = useState(false);

  const handleCreateResource = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createResource.mutateAsync(resourceForm);
      toast.success('Resource created successfully!');
      setResourceForm({ title: '', url: '', description: '', category: '' });
    } catch (error) {
      toast.error('Failed to create resource');
    }
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const dateMs = new Date(eventForm.date).getTime();
      await createEvent.mutateAsync({
        title: eventForm.title,
        description: eventForm.description,
        date: BigInt(dateMs * 1000000),
        registrationLink: eventForm.registrationLink || undefined,
      });
      toast.success('Event created successfully!');
      setEventForm({ title: '', description: '', date: '', registrationLink: '' });
    } catch (error) {
      toast.error('Failed to create event');
    }
  };

  const handleCreateNews = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createNews.mutateAsync(newsForm);
      toast.success('News created successfully!');
      setNewsForm({ title: '', content: '', author: '', category: '' });
    } catch (error) {
      toast.error('Failed to create news');
    }
  };

  const handleResolveDoubt = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await resolveDoubt.mutateAsync({
        id: selectedDoubtId,
        resolutionNote: resolutionNote.trim(),
      });
      toast.success('Doubt resolved successfully!');
      setIsResolveDialogOpen(false);
      setResolutionNote('');
      setSelectedDoubtId('');
    } catch (error) {
      toast.error('Failed to resolve doubt');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Manage content and community
          </p>
        </div>

        <Tabs defaultValue="writeups" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="writeups">Writeups</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="news">News</TabsTrigger>
            <TabsTrigger value="doubts">Doubts</TabsTrigger>
          </TabsList>

          <TabsContent value="writeups" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Manage Writeups
                </CardTitle>
                <CardDescription>
                  Create and manage cybersecurity writeups
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button onClick={() => navigate({ to: '/upload-writeup' })}>
                  Create New Writeup
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resources" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Create Resource
                </CardTitle>
                <CardDescription>
                  Add new learning resources for the community
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateResource} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Title *</Label>
                    <Input
                      value={resourceForm.title}
                      onChange={(e) => setResourceForm({ ...resourceForm, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>URL *</Label>
                    <Input
                      type="url"
                      value={resourceForm.url}
                      onChange={(e) => setResourceForm({ ...resourceForm, url: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Category *</Label>
                    <Input
                      value={resourceForm.category}
                      onChange={(e) => setResourceForm({ ...resourceForm, category: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Description *</Label>
                    <Textarea
                      value={resourceForm.description}
                      onChange={(e) => setResourceForm({ ...resourceForm, description: e.target.value })}
                      rows={3}
                      required
                    />
                  </div>
                  <Button type="submit">Create Resource</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="h-5 w-5" />
                  Create Event
                </CardTitle>
                <CardDescription>
                  Schedule workshops, competitions, and gatherings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateEvent} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Title *</Label>
                    <Input
                      value={eventForm.title}
                      onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Description *</Label>
                    <Textarea
                      value={eventForm.description}
                      onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                      rows={3}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Date *</Label>
                    <Input
                      type="datetime-local"
                      value={eventForm.date}
                      onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Registration Link (optional)</Label>
                    <Input
                      type="url"
                      value={eventForm.registrationLink}
                      onChange={(e) => setEventForm({ ...eventForm, registrationLink: e.target.value })}
                    />
                  </div>
                  <Button type="submit">Create Event</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="news" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Newspaper className="h-5 w-5" />
                  Create News Post
                </CardTitle>
                <CardDescription>
                  Share the latest cybersecurity news and updates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateNews} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Title *</Label>
                    <Input
                      value={newsForm.title}
                      onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Content *</Label>
                    <Textarea
                      value={newsForm.content}
                      onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })}
                      rows={5}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Author *</Label>
                    <Input
                      value={newsForm.author}
                      onChange={(e) => setNewsForm({ ...newsForm, author: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Category *</Label>
                    <Input
                      value={newsForm.category}
                      onChange={(e) => setNewsForm({ ...newsForm, category: e.target.value })}
                      required
                    />
                  </div>
                  <Button type="submit">Create News Post</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="doubts" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircleQuestion className="h-5 w-5" />
                  Manage Doubts
                </CardTitle>
                <CardDescription>
                  Review and resolve community questions
                </CardDescription>
              </CardHeader>
              <CardContent>
                {doubts && doubts.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No open doubts at the moment
                  </p>
                ) : (
                  <div className="space-y-4">
                    {doubts?.map((doubt) => (
                      <Card key={doubt.id}>
                        <CardHeader>
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 space-y-2">
                              <div className="flex items-center gap-2">
                                <Badge variant="secondary">Open</Badge>
                                <span className="text-sm text-muted-foreground">
                                  {new Date(Number(doubt.createdAt) / 1000000).toLocaleDateString()}
                                </span>
                              </div>
                              <CardTitle className="text-base">{doubt.question}</CardTitle>
                            </div>
                            <Dialog
                              open={isResolveDialogOpen && selectedDoubtId === doubt.id}
                              onOpenChange={(open) => {
                                setIsResolveDialogOpen(open);
                                if (open) setSelectedDoubtId(doubt.id);
                              }}
                            >
                              <DialogTrigger asChild>
                                <Button size="sm">Resolve</Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Resolve Doubt</DialogTitle>
                                </DialogHeader>
                                <form onSubmit={handleResolveDoubt} className="space-y-4">
                                  <div className="space-y-2">
                                    <Label>Resolution Note *</Label>
                                    <Textarea
                                      value={resolutionNote}
                                      onChange={(e) => setResolutionNote(e.target.value)}
                                      placeholder="Provide the solution..."
                                      rows={4}
                                      required
                                    />
                                  </div>
                                  <Button type="submit" className="w-full">
                                    Mark as Resolved
                                  </Button>
                                </form>
                              </DialogContent>
                            </Dialog>
                          </div>
                        </CardHeader>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <AdminRouteGuard>
      <AdminDashboardContent />
    </AdminRouteGuard>
  );
}
