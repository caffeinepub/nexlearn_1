import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, LogOut, Menu, Star, User, X, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Page } from "../App";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useMyProfile } from "../hooks/useQueries";

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const NAV_LINKS: { id: Page; label: string; ocid: string }[] = [
  { id: "home", label: "Home", ocid: "nav.home.link" },
  { id: "courses", label: "Courses", ocid: "nav.courses.link" },
  { id: "mylearning", label: "My Learning", ocid: "nav.mylearning.link" },
  { id: "leaderboard", label: "Leaderboard", ocid: "nav.leaderboard.link" },
];

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { login, clear, isLoggingIn, isLoginSuccess, identity } =
    useInternetIdentity();
  const { data: profile } = useMyProfile();

  const isLoggedIn = isLoginSuccess && !!identity;
  const principal = identity?.getPrincipal().toString();
  const shortPrincipal = principal
    ? `${principal.slice(0, 5)}...${principal.slice(-3)}`
    : "";
  const displayName = profile?.displayName || shortPrincipal || "Explorer";
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <header className="sticky top-0 z-50 glass border-b border-border/50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="flex items-center gap-2.5 group"
          >
            <div className="relative">
              <div className="w-8 h-8 rounded-lg bg-neon-cyan flex items-center justify-center neon-cyan-glow">
                <Zap
                  className="w-4.5 h-4.5 text-deep-space fill-current"
                  size={18}
                />
              </div>
              <div className="absolute inset-0 rounded-lg bg-neon-cyan blur-md opacity-40 group-hover:opacity-60 transition-opacity" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">
              <span className="text-neon-cyan">Nex</span>
              <span className="text-foreground">Learn</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.id}
                data-ocid={link.ocid}
                onClick={() => onNavigate(link.id)}
                className={`relative px-4 py-2 text-sm font-body font-medium rounded-lg transition-all duration-200 ${
                  currentPage === link.id
                    ? "text-neon-cyan bg-neon-cyan/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {currentPage === link.id && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-neon-cyan"
                    transition={{ type: "spring", bounce: 0.3, duration: 0.4 }}
                  />
                )}
                {link.label}
              </button>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn ? (
              <>
                {/* XP Badge */}
                {profile && (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass border border-neon-cyan/20">
                    <Star
                      className="w-3.5 h-3.5 text-neon-cyan"
                      fill="currentColor"
                    />
                    <span className="text-neon-cyan text-xs font-mono font-bold">
                      {profile.xpPoints.toLocaleString()} XP
                    </span>
                  </div>
                )}
                {/* Profile dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      data-ocid="profile.panel"
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-border/50 hover:border-neon-cyan/40 transition-all"
                    >
                      <Avatar className="w-7 h-7">
                        <AvatarFallback className="bg-neon-violet/20 text-neon-violet text-xs font-display font-bold border border-neon-violet/30">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-foreground font-medium max-w-[120px] truncate">
                        {displayName}
                      </span>
                      <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="glass border-border/50 min-w-[200px]"
                  >
                    <div className="px-3 py-2 border-b border-border/30">
                      <p className="text-xs text-muted-foreground font-mono">
                        {shortPrincipal}
                      </p>
                      {profile && (
                        <div className="flex gap-2 mt-2 flex-wrap">
                          {profile.badges.slice(0, 3).map((badge) => (
                            <Badge
                              key={badge}
                              variant="outline"
                              className="text-xs border-neon-cyan/30 text-neon-cyan"
                            >
                              {badge}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    <DropdownMenuItem
                      onClick={() => onNavigate("mylearning")}
                      className="gap-2 cursor-pointer"
                    >
                      <User className="w-4 h-4" />
                      My Learning
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      data-ocid="nav.logout.button"
                      onClick={clear}
                      className="gap-2 text-destructive focus:text-destructive cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <Button
                data-ocid="nav.login.button"
                onClick={login}
                disabled={isLoggingIn}
                size="sm"
                className="bg-neon-cyan text-deep-space hover:bg-neon-cyan/90 font-medium neon-cyan-glow border-0"
              >
                {isLoggingIn ? "Connecting..." : "Login"}
              </Button>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 text-muted-foreground hover:text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden glass border-t border-border/30"
          >
            <div className="px-4 py-3 space-y-1">
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  data-ocid={link.ocid}
                  onClick={() => {
                    onNavigate(link.id);
                    setMobileOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    currentPage === link.id
                      ? "text-neon-cyan bg-neon-cyan/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-2 border-t border-border/30">
                {isLoggedIn ? (
                  <button
                    type="button"
                    data-ocid="nav.logout.button"
                    onClick={clear}
                    className="w-full text-left px-4 py-2.5 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-colors"
                  >
                    Logout
                  </button>
                ) : (
                  <Button
                    data-ocid="nav.login.button"
                    onClick={login}
                    disabled={isLoggingIn}
                    size="sm"
                    className="w-full bg-neon-cyan text-deep-space hover:bg-neon-cyan/90 font-medium border-0"
                  >
                    {isLoggingIn ? "Connecting..." : "Login"}
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
