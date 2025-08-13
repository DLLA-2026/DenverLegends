import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Facebook, Instagram, Twitter, Linkedin, Crown } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-legend-blue text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mr-3 shadow-sm border border-yellow-300">
                <Crown className="w-6 h-6 text-blue-800" />
              </div>
              <div>
                <h3 className="font-script text-3xl font-bold text-legend-gold">Denver Local Legends</h3>
                <p className="text-sm text-legend-gold font-semibold">AWARDS</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              The People's Choice Awards for the Most Loved Local Businesses in the Mile High City. 
              Celebrating Denver's independently owned gems since 2025.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="text-gray-300 hover:text-legend-gold p-2">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-300 hover:text-legend-gold p-2">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-300 hover:text-legend-gold p-2">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-300 hover:text-legend-gold p-2">
                <Linkedin className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/nominate" className="text-gray-300 hover:text-legend-gold transition-colors">Nominate</Link></li>
              <li><Link href="/claim" className="text-gray-300 hover:text-legend-gold transition-colors">Promotional Toolkit</Link></li>
              <li><Link href="/why-go-local" className="text-gray-300 hover:text-legend-gold transition-colors">Why Go Local</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-legend-gold transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Get Involved</h4>
            <ul className="space-y-2">
              <li><Link href="/founding-partner" className="text-gray-300 hover:text-legend-gold transition-colors">Become a Partner</Link></li>
              <li><Link href="/showcase" className="text-gray-300 hover:text-legend-gold transition-colors">Event Tickets</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-legend-gold transition-colors">Media Kit</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-legend-gold transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 max-w-2xl mx-auto text-center">
            <h3 className="font-semibold text-lg mb-2">Stay Updated</h3>
            <p className="text-gray-300 text-sm mb-4">Get the latest nominations, voting updates, and event announcements</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-white text-gray-900 placeholder-gray-500"
              />
              <Button className="bg-legend-gold text-legend-blue hover:bg-yellow-400">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300 text-sm mb-3">
            Celebrating the independently owned businesses that make Denver neighborhoods feel like home.
          </p>
          <p className="text-gray-400 text-sm mb-2">
            Powered by <span className="text-legend-gold font-semibold">Go Local Denver</span> & 
            <span className="text-legend-gold font-semibold"> 303 Pulse</span>
          </p>
          <p className="text-gray-500 text-xs">
            © 2025 Denver Local Legends Awards. All rights reserved. | 
            <Link href="/about" className="hover:text-legend-gold transition-colors ml-1">Privacy Policy</Link> | 
            <Link href="/about" className="hover:text-legend-gold transition-colors ml-1">Terms of Service</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
