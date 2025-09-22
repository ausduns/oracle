import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Instagram, Facebook, Sun, Moon, ExternalLink } from 'lucide-react';
import { Switch } from "@/components/ui/switch";
const Footer = () => {
  const [isDarkMode, setIsDarkMode] = React.useState(localStorage.getItem('theme') === 'dark');
  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
    setIsDarkMode(!isDarkMode);
  };
  React.useEffect(() => {
    if (localStorage.getItem('theme') === 'dark' || !localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark');
      setIsDarkMode(true);
    }
  }, []);

  // All footer navigation links as required
  const footerNavLinks = [{
    name: "Home",
    path: "/"
  }, {
    name: "Hexagrams",
    path: "/hexagrams"
  }, {
    name: "Chinese Zodiac",
    path: "/zodiac"
  }, {
    name: "About I Ching",
    path: "/about"
  }, {
    name: "How to Use",
    path: "/how-to-use"
  }, {
    name: "Pricing",
    path: "/pricing"
  }, {
    name: "Community",
    path: "/community"
  }, {
    name: "Books",
    path: "/books"
  }, {
    name: "Links",
    path: "/links"
  }, {
    name: "My Readings",
    path: "/my-readings"
  }];
  return <footer className="bg-background border-t border-border py-16">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo and Description */}
          <div className="col-span-1">
            <h3 className="text-2xl font-serif mb-4">
              <span>I Ching</span>
              <span className="text-accent ml-1">Oracle</span>
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Consult the ancient Chinese Book of Changes for wisdom and guidance.
              Cast the coins and receive insights from this 3000-year-old oracle.
            </p>
            
            {/* Social Media Icons */}
            <div className="flex space-x-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-accent/10 transition-colors">
                <Github size={20} className="text-muted-foreground hover:text-foreground" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-accent/10 transition-colors">
                <Twitter size={20} className="text-muted-foreground hover:text-foreground" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-accent/10 transition-colors">
                <Instagram size={20} className="text-muted-foreground hover:text-foreground" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-accent/10 transition-colors">
                <Facebook size={20} className="text-muted-foreground hover:text-foreground" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h4 className="text-base font-medium mb-6">Quick Links</h4>
            <nav className="space-y-3">
              {footerNavLinks.slice(0, 5).map(item => <Link key={item.name} to={item.path} className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <span>{item.name}</span>
                </Link>)}
            </nav>
          </div>

          {/* Resources */}
          <div className="col-span-1">
            <h4 className="text-base font-medium mb-6">Resources</h4>
            <nav className="space-y-3">
              {footerNavLinks.slice(5).map(item => <Link key={item.name} to={item.path} className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <span>{item.name}</span>
                </Link>)}
              
            </nav>
          </div>

          {/* Preferences */}
          <div className="col-span-1">
            <h4 className="text-base font-medium mb-6">Preferences</h4>
            <div className="flex items-center space-x-4 mb-4">
              <Sun size={18} className="text-muted-foreground" />
              <Switch checked={isDarkMode} onCheckedChange={toggleDarkMode} className="data-[state=checked]:bg-accent" />
              <Moon size={18} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {isDarkMode ? 'Dark Mode' : 'Light Mode'}
              </span>
            </div>
            <p className="text-xs text-muted-foreground max-w-xs mt-6">
              Customize your experience with our theme settings and preferences. Your choices are saved for future visits.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground mb-4 md:mb-0">
            © {new Date().getFullYear()} I Ching Oracle. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center">
            <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </Link>
            <Link to="/cookies" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Cookie Settings
            </Link>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;