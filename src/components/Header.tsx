import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu } from 'lucide-react';

const Header: React.FC = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navigationItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Team', path: '/team' },
    { name: 'Services', path: '/services' },
    { name: 'Credentials', path: '/credentials' },
    { name: 'Clients', path: '/clients' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  const NavLink = ({ item, isMobile = false }: { item: typeof navigationItems[0], isMobile?: boolean }) => (
    <Link
      to={item.path}
      onClick={() => isMobile && setIsOpen(false)}
      className={`${
        isActive(item.path)
          ? 'quasar-blue font-semibold border-b-2 border-quasar-blue'
          : 'text-gray-700 hover:quasar-blue'
      } ${
        isMobile
          ? 'block px-3 py-2 text-base border-b-0 hover:bg-gray-50'
          : 'px-3 py-2 text-sm transition-colors duration-200'
      }`}
    >
      {item.name}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded bg-gradient-to-br from-quasar-blue to-quasar-gold flex items-center justify-center">
              <span className="text-white font-bold text-sm">QK</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-gray-900">
                PT <span className="quasar-blue">Quasar</span> <span className="quasar-gold">Kapital</span>
              </h1>
              <p className="text-xs text-gray-600">Investment & Restructuring Advisory</p>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navigationItems.map((item) => (
            <NavLink key={item.name} item={item} />
          ))}
        </nav>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[250px] sm:w-[300px]">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <div className="h-6 w-6 rounded bg-gradient-to-br from-quasar-blue to-quasar-gold flex items-center justify-center">
                  <span className="text-white font-bold text-xs">QK</span>
                </div>
                <span className="font-semibold text-gray-900">PT Quasar Kapital</span>
              </div>
            </div>
            <nav className="flex flex-col space-y-1">
              {navigationItems.map((item) => (
                <NavLink key={item.name} item={item} isMobile />
              ))}
            </nav>
            <div className="mt-8 pt-8 border-t">
              <Button className="w-full bg-quasar-blue hover:bg-quasar-blue/90" asChild>
                <Link to="/contact">Get In Touch</Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>

        {/* Desktop CTA Button */}
        <div className="hidden lg:block">
          <Button className="bg-quasar-blue hover:bg-quasar-blue/90" asChild>
            <Link to="/contact">Get In Touch</Link>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;