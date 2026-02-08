import { useState, useMemo } from 'react';
import { useListResources, useCreateResource } from '../hooks/api/useResources';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Search, ExternalLink, Plus, Calendar } from 'lucide-react';
import LoadingState from '../components/feedback/LoadingState';
import EmptyState from '../components/feedback/EmptyState';
import ErrorAlert from '../components/feedback/ErrorAlert';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'sonner';

export default function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { isAdmin } = useAuth();

  const { data: resources, isLoading, error } = useListResources(selectedCategory, searchQuery);
  const createResource = useCreateResource();

  const [formData, setFormData] = useState({
    title: '',
    url: '',
    description: '',
    category: '',
  });

  const allCategories = useMemo(() => {
    if (!resources) return [];
    const cats = new Set<string>();
    resources.forEach((r) => cats.add(r.category));
    return Array.from(cats).sort();
  }, [resources]);

  const sortedResources = useMemo(() => {
    if (!resources) return [];
    return [...resources].sort((a, b) => Number(b.createdAt - a.createdAt));
  }, [resources]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createResource.mutateAsync(formData);
      toast.success('Resource created successfully!');
      setIsDialogOpen(false);
      setFormData({ title: '', url: '', description: '', category: '' });
    } catch (error) {
      console.error('Failed to create resource:', error);
      toast.error('Failed to create resource. Please try again.');
    }
  };

  if (isLoading) return <LoadingState message="Loading resources..." />;
  if (error) return <ErrorAlert message="Failed to load resources. Please try again." />;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold">Learning Resources</h1>
            <p className="text-muted-foreground mt-2">
              Curated cybersecurity learning materials and tools
            </p>
          </div>
          {isAdmin && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Resource
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Resource</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="res-title">Title *</Label>
                    <Input
                      id="res-title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="res-url">URL *</Label>
                    <Input
                      id="res-url"
                      type="url"
                      value={formData.url}
                      onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="res-category">Category *</Label>
                    <Input
                      id="res-category"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="res-description">Description *</Label>
                    <Textarea
                      id="res-description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={3}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full">Create Resource</Button>
                </form>
              </DialogContent>
            </Dialog>
          )}
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {allCategories.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === '' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('')}
            >
              All
            </Button>
            {allCategories.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
        )}

        {sortedResources.length === 0 ? (
          <EmptyState
            title="No resources found"
            message="No resources match your search criteria."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedResources.map((resource) => (
              <Card key={resource.id} className="flex flex-col">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="line-clamp-2">{resource.title}</CardTitle>
                    <Badge variant="secondary">{resource.category}</Badge>
                  </div>
                  <CardDescription className="line-clamp-3">
                    {resource.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <div className="space-y-3">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {new Date(Number(resource.createdAt) / 1000000).toLocaleDateString()}
                    </div>
                    <Button asChild variant="outline" className="w-full gap-2">
                      <a href={resource.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                        Visit Resource
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
