import { Link, useLocation } from "wouter";
import { useSweetStore } from "@/lib/store";
import { ShoppingBag, User as UserIcon, LogOut, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { user, logout } = useSweetStore();

  return (
    <div className="min-h-screen bg-background font-body text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 font-display text-2xl font-bold text-primary hover:opacity-80 transition-opacity">
            <ShoppingBag className="h-6 w-6" />
            <span>Sweet Dreams</span>
          </Link>

          <div className="flex items-center gap-4">
            <Link href="/" className={`text-sm font-medium transition-colors hover:text-primary ${location === '/' ? 'text-primary' : 'text-muted-foreground'}`}>
              Shop
            </Link>
            
            {user?.role === 'admin' && (
              <Link href="/admin" className={`text-sm font-medium transition-colors hover:text-primary ${location === '/admin' ? 'text-primary' : 'text-muted-foreground'}`}>
                Admin
              </Link>
            )}

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <UserIcon className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <div className="px-2 py-1.5 text-sm font-semibold text-muted-foreground">
                    Hi, {user.username}
                  </div>
                  {user.role === 'admin' && (
                     <DropdownMenuItem asChild>
                       <Link href="/admin" className="flex items-center cursor-pointer w-full">
                         <Shield className="mr-2 h-4 w-4" /> Admin Panel
                       </Link>
                     </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onClick={() => logout()} className="text-destructive cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" /> Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex gap-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm">Login</Button>
                </Link>
                <Link href="/register">
                  <Button size="sm" className="rounded-full">Sign Up</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p className="font-display text-lg font-bold text-foreground mb-2">Sweet Dreams Patisserie</p>
          <p className="text-sm">Crafted with ❤️ and 🍬 by Replit Design</p>
        </div>
      </footer>
    </div>
  );
}
