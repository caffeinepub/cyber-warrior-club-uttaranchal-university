import { Calendar, BookOpen, Clock } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { useListEvents } from '../../hooks/api/useEvents';
import { useListResources } from '../../hooks/api/useResources';
import { Skeleton } from '@/components/ui/skeleton';

export default function HomeSidebarPanel() {
  const { data: events, isLoading: eventsLoading } = useListEvents(true);
  const { data: resources, isLoading: resourcesLoading } = useListResources();

  const upcomingEvents = events?.slice(0, 3) || [];
  const topResources = resources?.slice(0, 4) || [];

  return (
    <div className="space-y-6 sticky top-20">
      {/* Upcoming Events */}
      <Card className="glass-panel">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Calendar className="h-5 w-5 text-primary" />
            Upcoming Events
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {eventsLoading ? (
            <>
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </>
          ) : upcomingEvents.length > 0 ? (
            upcomingEvents.map((event) => (
              <Link key={event.id} to="/events">
                <div className="p-3 rounded-lg glass-panel hover:glass-panel-strong transition-all cursor-pointer group">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-12 h-12 rounded-lg bg-primary/20 flex flex-col items-center justify-center text-xs">
                        <div className="font-bold text-primary">
                          {new Date(Number(event.date) / 1000000).toLocaleDateString('en-US', { day: 'numeric' })}
                        </div>
                        <div className="text-muted-foreground text-[10px]">
                          {new Date(Number(event.date) / 1000000).toLocaleDateString('en-US', { month: 'short' })}
                        </div>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm group-hover:text-primary transition-colors line-clamp-2">
                        {event.title}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(Number(event.date) / 1000000).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">
              No upcoming events at the moment.
            </p>
          )}
          <Link to="/events">
            <div className="text-sm text-primary hover:text-primary/80 font-medium text-center pt-2 cursor-pointer">
              View All Events →
            </div>
          </Link>
        </CardContent>
      </Card>

      {/* Resources */}
      <Card className="glass-panel">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <BookOpen className="h-5 w-5 text-primary" />
            Resources
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {resourcesLoading ? (
            <>
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </>
          ) : topResources.length > 0 ? (
            topResources.map((resource) => (
              <a
                key={resource.id}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 rounded-lg glass-panel hover:glass-panel-strong transition-all group"
              >
                <div className="flex items-start gap-2">
                  <BookOpen className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm group-hover:text-primary transition-colors line-clamp-1">
                      {resource.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                      {resource.category}
                    </p>
                  </div>
                </div>
              </a>
            ))
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">
              No resources available yet.
            </p>
          )}
          <Link to="/resources">
            <div className="text-sm text-primary hover:text-primary/80 font-medium text-center pt-2 cursor-pointer">
              Browse All Resources →
            </div>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
