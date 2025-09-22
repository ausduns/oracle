import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuthContext';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';
import AuthModal from '@/components/auth/AuthModal';
import { useSubscription } from '@/hooks/useSubscription';

const Navbar = () => {
  const { user, signOut } = useAuth();
  const { isSubscribed } = useSubscription();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const handleSignOut = async () => {
    await signOut();
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center">
          <Link to="/" className="mr-6 flex items-center space-x-3">
            <img 
              src="/lovable-uploads/cfeb8f30-10be-44d2-bda2-6078b5528565.png" 
              alt="I Ching Oracle Logo" 
              className="h-8 w-8"
            />
            <span className="text-2xl font-serif">
              <span>I Ching</span>
              <span className="text-accent ml-1">Oracle</span>
            </span>
          </Link>

          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Explore</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-2">
                    <li className="row-span-3">
                      <NavigationMenuLink asChild>
                        <Link
                          className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-accent/50 to-accent p-6 no-underline outline-none focus:shadow-md"
                          to="/consult"
                        >
                          <div className="mt-4 mb-2 text-lg font-medium text-white">
                            Cast the I Ching
                          </div>
                          <p className="text-sm leading-tight text-white/90">
                            Consult the ancient oracle for wisdom and guidance
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    <ListItem to="/hexagrams" title="Hexagrams Library">
                      Browse all 64 hexagrams and their meanings
                    </ListItem>
                    <ListItem to="/zodiac" title="Chinese Zodiac">
                      Explore the Chinese zodiac and its relationship to the I Ching
                    </ListItem>
                    <ListItem to="/community" title="Community">
                      Join discussions with fellow I Ching enthusiasts
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Learn</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    <ListItem to="/about" title="About I Ching">
                      Learn about the history and philosophy of the Book of Changes
                    </ListItem>
                    <ListItem to="/how-to-use" title="How to Use">
                      Step-by-step guide to consulting the I Ching
                    </ListItem>
                    <ListItem to="/books" title="Books">
                      Recommended readings and resources
                    </ListItem>
                    <ListItem to="/links" title="External Resources">
                      Helpful links to deepen your understanding
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/pricing" className={navigationMenuTriggerStyle()}>
                  Pricing
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <button
          className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className="sr-only">Open main menu</span>
          {isMobileMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>

        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.user_metadata?.avatar_url} alt={user.email || ''} />
                    <AvatarFallback>
                      {user.email ? getInitials(user.email.split('@')[0]) : 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.email}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {isSubscribed ? 'Premium Member' : 'Free Account'}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/my-readings">Dashboard</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/consult">New Reading</Link>
                </DropdownMenuItem>
                {isSubscribed && (
                  <DropdownMenuItem asChild>
                    <Link to="/forum">Community Forum</Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut}>Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" onClick={() => setIsAuthModalOpen(true)}>
                Sign In
              </Button>
              <Button onClick={() => setIsAuthModalOpen(true)}>Sign Up</Button>
            </>
          )}
        </div>

        {isMobileMenuOpen && (
          <div className="absolute top-16 left-0 right-0 bg-background border-b border-border p-4 md:hidden">
            <nav className="flex flex-col space-y-4">
              <Link
                to="/consult"
                className="px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Cast the I Ching
              </Link>
              <Link
                to="/hexagrams"
                className="px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Hexagrams Library
              </Link>
              <Link
                to="/zodiac"
                className="px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Chinese Zodiac
              </Link>
              <Link
                to="/about"
                className="px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About I Ching
              </Link>
              <Link
                to="/how-to-use"
                className="px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                How to Use
              </Link>
              <Link
                to="/community"
                className="px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Community
              </Link>
              <Link
                to="/pricing"
                className="px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Pricing
              </Link>
              {user ? (
                <>
                  <div className="border-t border-border pt-4">
                    <Link
                      to="/my-readings"
                      className="px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      My Readings
                    </Link>
                    {isSubscribed && (
                      <Link
                        to="/forum"
                        className="block px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Community Forum
                      </Link>
                    )}
                    <button
                      className="w-full text-left px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground"
                      onClick={() => {
                        handleSignOut();
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      Log out
                    </button>
                  </div>
                </>
              ) : (
                <div className="border-t border-border pt-4">
                  <button
                    className="w-full text-left px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground"
                    onClick={() => {
                      setIsAuthModalOpen(true);
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    Sign In / Sign Up
                  </button>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </header>
  );
};

const ListItem = React.forwardRef<
  React.ElementRef<'a'>,
  React.ComponentPropsWithoutRef<'a'> & { to: string; title: string }
>(({ className, title, children, to, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={cn(
            'block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
            className
          )}
          to={to}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = 'ListItem';

export default Navbar;
