import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Vote, Heart, Crown } from 'lucide-react';

export default function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/nominate', label: 'Nominate' },
    { href: '/vote', label: 'Vote' },
    { href: '/winners', label: 'Winners' },
    { href: '/sponsors', label: 'Sponsors' },
    { href: '/sponsor-analytics', label: 'Analytics' },
    { href: '/about', label: 'About' },
    { href: '/showcase', label: 'Event' }
  ];

  const isActive = (href: string) => {
    if (href === '/') return location === '/';
    return location.startsWith(href);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mr-2 shadow-sm border border-yellow-300">
                <Crown className="w-5 h-5 text-blue-800" />
              </div>
              <div>
                <h1 className="font-script text-2xl font-bold text-legend-gold">Local Legends</h1>
                <p className="text-xs text-legend-blue font-semibold">DENVER AWARDS</p>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <span className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? 'text-legend-blue bg-legend-gold/10'
                      : 'text-gray-600 hover:text-legend-gold'
                  }`}>
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Link href="/nominate">
              <Button variant="outline" size="sm" className="border-legend-gold text-legend-blue hover:bg-legend-gold/10">
                <Heart className="w-4 h-4 mr-2" />
                Nominate
              </Button>
            </Link>
            <Link href="/vote">
              <Button className="bg-legend-gold text-legend-blue hover:bg-yellow-400">
                <Vote className="w-4 h-4 mr-2" />
                Vote Now
              </Button>
            </Link>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col space-y-4 mt-6">
                  {navItems.map((item) => (
                    <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                      <span className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                        isActive(item.href)
                          ? 'text-legend-blue bg-legend-gold/10'
                          : 'text-gray-600 hover:text-legend-gold'
                      }`}>
                        {item.label}
                      </span>
                    </Link>
                  ))}
                  <div className="pt-4 border-t border-gray-200 space-y-2">
                    <Link href="/nominate" onClick={() => setIsOpen(false)}>
                      <Button variant="outline" className="w-full border-legend-gold text-legend-blue hover:bg-legend-gold/10">
                        <Heart className="w-4 h-4 mr-2" />
                        Nominate
                      </Button>
                    </Link>
                    <Link href="/vote" onClick={() => setIsOpen(false)}>
                      <Button className="w-full bg-legend-gold text-legend-blue hover:bg-yellow-400">
                        <Vote className="w-4 h-4 mr-2" />
                        Vote Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
