import { useState, useMemo } from 'react';
import { useListNews } from '../hooks/api/useNews';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LayoutGrid, List, Calendar, User } from 'lucide-react';
import LoadingState from '../components/feedback/LoadingState';
import EmptyState from '../components/feedback/EmptyState';
import ErrorAlert from '../components/feedback/ErrorAlert';

export default function NewsPage() {
  const [viewMode, setViewMode] = useState<'card' | 'list'>('card');
  const { data: news, isLoading, error } = useListNews();

  const sortedNews = useMemo(() => {
    if (!news) return [];
    return [...news].sort((a, b) => Number(b.createdAt - a.createdAt));
  }, [news]);

  if (isLoading) return <LoadingState message="Loading news..." />;
  if (error) return <ErrorAlert message="Failed to load news. Please try again." />;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold">Cyber News</h1>
            <p className="text-muted-foreground mt-2">
              Latest cybersecurity news and updates
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'card' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('card')}
              className="gap-2"
            >
              <LayoutGrid className="h-4 w-4" />
              Cards
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="gap-2"
            >
              <List className="h-4 w-4" />
              List
            </Button>
          </div>
        </div>

        {sortedNews.length === 0 ? (
          <EmptyState
            title="No news found"
            message="Check back soon for the latest cybersecurity updates!"
          />
        ) : viewMode === 'card' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedNews.map((item) => (
              <Card key={item.id} className="flex flex-col">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <Badge variant="secondary">{item.category}</Badge>
                    <span className="text-xs text-muted-foreground">
                      {new Date(Number(item.createdAt) / 1000000).toLocaleDateString()}
                    </span>
                  </div>
                  <CardTitle className="line-clamp-2">{item.title}</CardTitle>
                  <CardDescription className="line-clamp-3">
                    {item.content}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <User className="h-4 w-4" />
                    {item.author}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {sortedNews.map((item) => (
              <Card key={item.id}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant="secondary">{item.category}</Badge>
                        <span className="text-sm text-muted-foreground">
                          {new Date(Number(item.createdAt) / 1000000).toLocaleDateString()}
                        </span>
                      </div>
                      <CardTitle>{item.title}</CardTitle>
                      <CardDescription>{item.content}</CardDescription>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground pt-2">
                        <User className="h-4 w-4" />
                        {item.author}
                      </div>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
