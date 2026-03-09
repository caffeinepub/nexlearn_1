import { Toaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";
import CoursesPage from "./components/CoursesPage";
import HomePage from "./components/HomePage";
import LeaderboardPage from "./components/LeaderboardPage";
import MyLearningPage from "./components/MyLearningPage";
import Navbar from "./components/Navbar";
import { useActor } from "./hooks/useActor";

export type Page = "home" | "courses" | "mylearning" | "leaderboard";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const { actor, isFetching } = useActor();

  // Initialize backend data once actor is ready
  useEffect(() => {
    if (actor && !isFetching) {
      actor.initialize().catch(console.error);
    }
  }, [actor, isFetching]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1">
        {currentPage === "home" && <HomePage onNavigate={setCurrentPage} />}
        {currentPage === "courses" && <CoursesPage />}
        {currentPage === "mylearning" && <MyLearningPage />}
        {currentPage === "leaderboard" && <LeaderboardPage />}
      </main>
      <footer className="border-t border-border/30 py-6 text-center">
        <p className="text-muted-foreground text-sm font-body">
          © {new Date().getFullYear()}.{" "}
          <span className="text-neon-cyan">NexLearn</span>. Built with love
          using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neon-cyan hover:text-neon-violet transition-colors"
          >
            caffeine.ai
          </a>
        </p>
        <p className="text-muted-foreground text-sm font-body mt-1">
          Made by{" "}
          <span className="text-neon-violet font-medium">Sarthak Arya</span>
        </p>
      </footer>
      <Toaster
        theme="dark"
        toastOptions={{
          classNames: {
            toast: "glass border-neon-cyan/30 text-foreground",
            title: "font-display",
            description: "text-muted-foreground",
          },
        }}
      />
    </div>
  );
}
