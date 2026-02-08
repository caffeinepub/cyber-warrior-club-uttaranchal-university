import { useState, useMemo } from 'react';
import { Link } from '@tanstack/react-router';
import { useListWriteups } from '../hooks/api/useWriteups';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, FileText, Calendar, User } from 'lucide-react';
import LoadingState from '../components/feedback/LoadingState';
import EmptyState from '../components/feedback/EmptyState';
import ErrorAlert from '../components/feedback/ErrorAlert';
import { useAuth } from '../hooks/useAuth';

export default function WriteupsListPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const { isAdmin } = useAuth();

  const { data: writeups, isLoading, error } = useListWriteups(searchQuery, selectedTag);

  const allTags = useMemo(() => {
    if (!writeups) return [];
    const tags = new Set<string>();
    writeups.forEach((w) => w.tags.forEach((t) => tags.add(t)));
    return Array.from(tags).sort();
  }, [writeups]);

  const sortedWriteups = useMemo(() => {
    if (!writeups) return [];
    return [...writeups].sort((a, b) => Number(b.createdAt - a.createdAt));
  }, [writeups]);

  if (isLoading) return <LoadingState message="Loading writeups..." />;
  if (error) return <ErrorAlert message="Failed to load writeups. Please try again." />;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold">Writeups</h1>
            <p className="text-muted-foreground mt-2">
              Explore cybersecurity writeups and CTF solutions
            </p>
          </div>
          {isAdmin && (
            <Button asChild>
              <Link to="/upload-writeup">Create Writeup</Link>
            </Button>
          )}
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search writeups..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {allTags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedTag === '' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedTag('')}
            >
              All
            </Button>
            {allTags.map((tag) => (
              <Button
                key={tag}
                variant={selectedTag === tag ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedTag(tag)}
              >
                {tag}
              </Button>
            ))}
          </div>
        )}

        {sortedWriteups.length === 0 ? (
          <EmptyState
            title="No writeups found"
            message="No writeups match your search criteria. Try adjusting your filters."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sortedWriteups.map((writeup) => (
              <Link key={writeup.id} to="/writeups/$id" params={{ id: writeup.id }}>
                <Card className="h-full hover:shadow-lg transition-all hover:scale-[1.02] cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="line-clamp-2">{writeup.title}</CardTitle>
                      {writeup.pdf && (
                        <Badge variant="secondary" className="shrink-0">
                          <FileText className="h-3 w-3 mr-1" />
                          PDF
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="line-clamp-2">
                      {writeup.content.substring(0, 150)}...
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {writeup.tags.map((tag) => (
                          <Badge key={tag} variant="outline">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="h-4 w-4" />
                          {writeup.author}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(Number(writeup.createdAt) / 1000000).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
