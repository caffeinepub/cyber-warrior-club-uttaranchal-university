import { Link } from '@tanstack/react-router';
import { FileText, BookOpen, MessageCircleQuestion, Calendar, Newspaper, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import HomeSidebarPanel from '../components/home/HomeSidebarPanel';
import HomeAskDoubtForm from '../components/home/HomeAskDoubtForm';

export default function HomePage() {
  const features = [
    {
      icon: FileText,
      title: 'Writeups',
      description: 'Explore comprehensive writeups created by our club members covering cybersecurity concepts, attack techniques, defensive strategies, and real-world case studies.',
      link: '/writeups',
    },
    {
      icon: BookOpen,
      title: 'Learning Resources',
      description: 'Curated collection of cybersecurity resources, tutorials, tools, and reading materials for all skill levels from beginner to advanced.',
      link: '/resources',
    },
    {
      icon: MessageCircleQuestion,
      title: 'Cyber News',
      description: 'Stay updated with the latest cybersecurity news, vulnerabilities, threats, and industry trends from trusted sources.',
      link: '/news',
    },
    {
      icon: Calendar,
      title: 'Club Events',
      description: 'Participate in workshops, hacking competitions, guest lectures, and other events organized by the Cyber Warrior Club.',
      link: '/events',
    },
  ];

  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/assets/generated/hero-bg.dim_1920x1080.png)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        
        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight hero-glow">
              Defending the Digital Frontier
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Join the Cyber Warrior Club at Uttaranchal University to learn, practice, and excel in cybersecurity. Access resources, share writeups, participate in events, and connect with like-minded security enthusiasts.
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 shadow-glow">
                <Link to="/resources">
                  Explore Resources
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content with Sidebar */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-12">
            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature) => (
                <Link key={feature.link} to={feature.link}>
                  <Card className="h-full glass-panel hover:glass-panel-strong hover:shadow-glow transition-all hover:scale-[1.02] cursor-pointer group">
                    <CardHeader>
                      <div className="mb-4 text-primary group-hover:scale-110 transition-transform">
                        <feature.icon className="h-12 w-12" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                      <CardDescription className="text-sm leading-relaxed">
                        {feature.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>

            {/* Latest Cyber News & Trends */}
            <div className="glass-panel rounded-lg p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Latest Cyber News & Trends</h2>
                  <p className="text-sm text-muted-foreground">
                    Stay updated with the ever-evolving cybersecurity landscape. We bring you the latest news, vulnerabilities, and industry trends.
                  </p>
                </div>
              </div>
              <Button asChild className="bg-primary hover:bg-primary/90">
                <Link to="/news">
                  View All News
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Ask Your Doubts */}
            <div className="glass-panel rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-6">Ask Your Doubts</h2>
              <HomeAskDoubtForm />
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <HomeSidebarPanel />
          </div>
        </div>
      </section>

      {/* Upcoming Events Teaser */}
      <section className="container mx-auto px-4 py-16">
        <div className="glass-panel-strong rounded-lg p-8 md:p-12 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Upcoming Events</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't miss out on our upcoming workshops, CTF competitions, guest lectures, and networking events. Join us to enhance your skills and connect with the community.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 shadow-glow">
            <Link to="/events">
              View All Events
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
