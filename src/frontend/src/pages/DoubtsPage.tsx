import { useState } from 'react';
import { useListDoubts, useSubmitDoubt, useResolveDoubt } from '../hooks/api/useDoubts';
import { useAuth } from '../hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { MessageCircleQuestion, CheckCircle, Clock, Send } from 'lucide-react';
import LoadingState from '../components/feedback/LoadingState';
import EmptyState from '../components/feedback/EmptyState';
import ErrorAlert from '../components/feedback/ErrorAlert';
import { toast } from 'sonner';

export default function DoubtsPage() {
  const [filter, setFilter] = useState<'all' | 'open' | 'resolved'>('all');
  const [question, setQuestion] = useState('');
  const [resolutionNote, setResolutionNote] = useState('');
  const [selectedDoubtId, setSelectedDoubtId] = useState('');
  const [isResolveDialogOpen, setIsResolveDialogOpen] = useState(false);

  const { isAuthenticated, isAdmin } = useAuth();
  const resolvedFilter = filter === 'all' ? undefined : filter === 'resolved';
  const { data: doubts, isLoading, error } = useListDoubts(resolvedFilter);
  const submitDoubt = useSubmitDoubt();
  const resolveDoubt = useResolveDoubt();

  const handleSubmitDoubt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) {
      toast.error('Please enter your question');
      return;
    }

    try {
      await submitDoubt.mutateAsync(question.trim());
      toast.success('Doubt submitted successfully!');
      setQuestion('');
    } catch (error) {
      console.error('Failed to submit doubt:', error);
      toast.error('Failed to submit doubt. Please try again.');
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
      console.error('Failed to resolve doubt:', error);
      toast.error('Failed to resolve doubt. Please try again.');
    }
  };

  if (isLoading) return <LoadingState message="Loading doubts..." />;
  if (error) return <ErrorAlert message="Failed to load doubts. Please try again." />;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold">Doubts Forum</h1>
          <p className="text-muted-foreground mt-2">
            Ask questions and get help from the community
          </p>
        </div>

        {isAuthenticated && (
          <Card>
            <CardHeader>
              <CardTitle>Ask a Question</CardTitle>
              <CardDescription>
                Share your doubt with the community and get expert answers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmitDoubt} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="question">Your Question *</Label>
                  <Textarea
                    id="question"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Describe your doubt in detail..."
                    rows={4}
                    required
                  />
                </div>
                <Button type="submit" disabled={submitDoubt.isPending} className="gap-2">
                  <Send className="h-4 w-4" />
                  {submitDoubt.isPending ? 'Submitting...' : 'Submit Doubt'}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {!isAuthenticated && (
          <Card className="border-primary/50 bg-primary/5">
            <CardContent className="pt-6 text-center">
              <MessageCircleQuestion className="h-12 w-12 mx-auto mb-4 text-primary" />
              <p className="text-muted-foreground">
                Please log in to submit your doubts and questions
              </p>
            </CardContent>
          </Card>
        )}

        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('all')}
          >
            All
          </Button>
          <Button
            variant={filter === 'open' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('open')}
          >
            Open
          </Button>
          <Button
            variant={filter === 'resolved' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('resolved')}
          >
            Resolved
          </Button>
        </div>

        {doubts && doubts.length === 0 ? (
          <EmptyState
            title="No doubts found"
            message="Be the first to ask a question!"
          />
        ) : (
          <div className="space-y-4">
            {doubts?.map((doubt) => (
              <Card key={doubt.id}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge variant={doubt.resolved ? 'default' : 'secondary'}>
                          {doubt.resolved ? (
                            <>
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Resolved
                            </>
                          ) : (
                            <>
                              <Clock className="h-3 w-3 mr-1" />
                              Open
                            </>
                          )}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {new Date(Number(doubt.createdAt) / 1000000).toLocaleDateString()}
                        </span>
                      </div>
                      <CardTitle className="text-lg">{doubt.question}</CardTitle>
                      {doubt.resolutionNote && (
                        <CardDescription className="mt-2">
                          <strong>Resolution:</strong> {doubt.resolutionNote}
                        </CardDescription>
                      )}
                    </div>
                    {isAdmin && !doubt.resolved && (
                      <Dialog open={isResolveDialogOpen && selectedDoubtId === doubt.id} onOpenChange={(open) => {
                        setIsResolveDialogOpen(open);
                        if (open) setSelectedDoubtId(doubt.id);
                      }}>
                        <DialogTrigger asChild>
                          <Button size="sm" variant="outline">
                            Resolve
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Resolve Doubt</DialogTitle>
                          </DialogHeader>
                          <form onSubmit={handleResolveDoubt} className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="resolution">Resolution Note *</Label>
                              <Textarea
                                id="resolution"
                                value={resolutionNote}
                                onChange={(e) => setResolutionNote(e.target.value)}
                                placeholder="Provide the solution or answer..."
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
                    )}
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
