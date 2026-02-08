import { useMemo } from 'react';
import { useListEvents } from '../hooks/api/useEvents';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';
import LoadingState from '../components/feedback/LoadingState';
import EmptyState from '../components/feedback/EmptyState';
import ErrorAlert from '../components/feedback/ErrorAlert';

export default function EventsPage() {
  const { data: allEvents, isLoading, error } = useListEvents();

  const { upcomingEvents, pastEvents } = useMemo(() => {
    if (!allEvents) return { upcomingEvents: [], pastEvents: [] };
    const now = Date.now() * 1000000;
    const upcoming = allEvents.filter((e) => Number(e.date) >= now);
    const past = allEvents.filter((e) => Number(e.date) < now);
    return {
      upcomingEvents: upcoming.sort((a, b) => Number(a.date - b.date)),
      pastEvents: past.sort((a, b) => Number(b.date - a.date)),
    };
  }, [allEvents]);

  if (isLoading) return <LoadingState message="Loading events..." />;
  if (error) return <ErrorAlert message="Failed to load events. Please try again." />;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <div>
          <h1 className="text-4xl font-bold">Events</h1>
          <p className="text-muted-foreground mt-2">
            Stay updated with workshops, competitions, and community gatherings
          </p>
        </div>

        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold">Upcoming Events</h2>
            <Badge variant="secondary">{upcomingEvents.length}</Badge>
          </div>
          {upcomingEvents.length === 0 ? (
            <EmptyState
              title="No upcoming events"
              message="Check back soon for new events and workshops!"
            />
          ) : (
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <Card key={event.id} className="border-primary/50">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="default">Upcoming</Badge>
                        </div>
                        <CardTitle>{event.title}</CardTitle>
                        <CardDescription>{event.description}</CardDescription>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(Number(event.date) / 1000000).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  {event.registrationLink && (
                    <CardContent>
                      <Button asChild variant="default" className="gap-2">
                        <a href={event.registrationLink} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                          Register Now
                        </a>
                      </Button>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold">Past Events</h2>
            <Badge variant="outline">{pastEvents.length}</Badge>
          </div>
          {pastEvents.length === 0 ? (
            <EmptyState
              title="No past events"
              message="Past events will appear here once they're completed."
            />
          ) : (
            <div className="space-y-4">
              {pastEvents.map((event) => (
                <Card key={event.id} className="opacity-75">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">Past</Badge>
                        </div>
                        <CardTitle>{event.title}</CardTitle>
                        <CardDescription>{event.description}</CardDescription>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(Number(event.date) / 1000000).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
