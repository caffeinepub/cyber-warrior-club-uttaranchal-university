import { useState } from 'react';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useSubmitDoubt } from '../../hooks/api/useDoubts';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Send, LogIn } from 'lucide-react';
import { toast } from 'sonner';

export default function HomeAskDoubtForm() {
  const { identity, login, loginStatus } = useInternetIdentity();
  const submitDoubt = useSubmitDoubt();
  const [question, setQuestion] = useState('');
  const [category, setCategory] = useState('');

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === 'logging-in';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      toast.error('Please login to submit a doubt');
      return;
    }

    if (!question.trim()) {
      toast.error('Please enter your question');
      return;
    }

    try {
      await submitDoubt.mutateAsync(question);
      toast.success('Your doubt has been submitted successfully!');
      setQuestion('');
      setCategory('');
    } catch (error) {
      console.error('Error submitting doubt:', error);
      toast.error('Failed to submit doubt. Please try again.');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="text-center py-8 space-y-4">
        <p className="text-muted-foreground">
          Please login to submit your doubts and get help from the community.
        </p>
        <Button
          onClick={login}
          disabled={isLoggingIn}
          className="bg-primary hover:bg-primary/90 shadow-glow"
        >
          {isLoggingIn ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Logging in...
            </>
          ) : (
            <>
              <LogIn className="mr-2 h-4 w-4" />
              Login to Ask
            </>
          )}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="question-title">Question Title</Label>
        <input
          id="question-title"
          type="text"
          placeholder="e.g., How to exploit buffer overflow in 64-bit systems?"
          className="w-full px-4 py-2 rounded-lg glass-panel focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          value={question.split('\n')[0] || ''}
          onChange={(e) => {
            const lines = question.split('\n');
            lines[0] = e.target.value;
            setQuestion(lines.join('\n'));
          }}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger id="category" className="glass-panel">
            <SelectValue placeholder="Select Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="web">Web Security</SelectItem>
            <SelectItem value="network">Network Security</SelectItem>
            <SelectItem value="crypto">Cryptography</SelectItem>
            <SelectItem value="forensics">Digital Forensics</SelectItem>
            <SelectItem value="reverse">Reverse Engineering</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="question-detail">Detailed Description</Label>
        <Textarea
          id="question-detail"
          placeholder="Describe your doubt in detail..."
          className="min-h-[120px] glass-panel resize-none"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
      </div>

      <Button
        type="submit"
        disabled={submitDoubt.isPending || !question.trim()}
        className="w-full bg-primary hover:bg-primary/90 shadow-glow"
      >
        {submitDoubt.isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" />
            Submit Question
          </>
        )}
      </Button>
    </form>
  );
}
