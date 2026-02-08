import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetWriteup } from '../hooks/api/useWriteups';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Calendar, User, Download, FileText } from 'lucide-react';
import LoadingState from '../components/feedback/LoadingState';
import ErrorAlert from '../components/feedback/ErrorAlert';

export default function WriteupDetailPage() {
  const { id } = useParams({ from: '/writeups/$id' });
  const navigate = useNavigate();
  const { data: writeup, isLoading, error } = useGetWriteup(id);

  if (isLoading) return <LoadingState message="Loading writeup..." />;
  if (error) return <ErrorAlert message="Failed to load writeup. Please try again." />;
  if (!writeup) return <ErrorAlert message="Writeup not found." />;

  const handleDownloadPdf = async () => {
    if (!writeup.pdf) return;
    try {
      const bytes = await writeup.pdf.getBytes();
      const blob = new Blob([bytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${writeup.title}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to download PDF:', error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <Button variant="ghost" onClick={() => navigate({ to: '/writeups' })} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Writeups
        </Button>

        <div className="space-y-4">
          <h1 className="text-4xl font-bold">{writeup.title}</h1>
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <User className="h-4 w-4" />
              {writeup.author}
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {new Date(Number(writeup.createdAt) / 1000000).toLocaleDateString()}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {writeup.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {writeup.content && (
          <Card>
            <CardContent className="pt-6">
              <div className="prose prose-neutral dark:prose-invert max-w-none">
                <div className="whitespace-pre-wrap">{writeup.content}</div>
              </div>
            </CardContent>
          </Card>
        )}

        {writeup.pdf && (
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  <h2 className="text-xl font-semibold">PDF Document</h2>
                </div>
                <Button onClick={handleDownloadPdf} variant="outline" className="gap-2">
                  <Download className="h-4 w-4" />
                  Download PDF
                </Button>
              </div>
              <div className="border rounded-lg overflow-hidden bg-muted/50">
                <iframe
                  src={writeup.pdf.getDirectURL()}
                  className="w-full h-[600px]"
                  title="PDF Viewer"
                />
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
