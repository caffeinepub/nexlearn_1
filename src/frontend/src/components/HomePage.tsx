import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Page } from "../App";
import type { Course } from "../backend.d";
import { useAllCourses } from "../hooks/useQueries";
import CourseCard from "./CourseCard";
import CourseDetailDialog from "./CourseDetailDialog";

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

const CATEGORIES = ["All", "Technology", "Science", "Design", "Business", "AI"];

const STATS = [
  { icon: BookOpen, label: "Courses", value: "200+" },
  { icon: Users, label: "Learners", value: "12K+" },
  { icon: Trophy, label: "Certificates", value: "8K+" },
  { icon: Sparkles, label: "XP Awarded", value: "2M+" },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const { data: courses = [], isLoading } = useAllCourses();

  const filtered =
    activeCategory === "All"
      ? courses
      : courses.filter((c) => c.category === activeCategory);

  const featured = filtered.slice(0, 6);

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/assets/generated/hero-bg.dim_1600x900.jpg"
            alt=""
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
          {/* Animated orbs */}
          <div
            className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full blur-[100px] opacity-20 animate-pulse-glow"
            style={{ background: "oklch(0.62 0.24 290)" }}
          />
          <div
            className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full blur-[120px] opacity-15 animate-float-slow"
            style={{ background: "oklch(0.82 0.18 197)" }}
          />
          {/* Hex grid pattern */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 w-full h-full opacity-[0.03]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="hex-pattern"
                x="0"
                y="0"
                width="56"
                height="100"
                patternUnits="userSpaceOnUse"
              >
                <polygon
                  points="28,0 56,14 56,42 28,56 0,42 0,14"
                  fill="none"
                  stroke="oklch(0.82 0.18 197)"
                  strokeWidth="0.5"
                />
                <polygon
                  points="0,70 28,84 56,70 56,98 28,112 0,98"
                  fill="none"
                  stroke="oklch(0.82 0.18 197)"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hex-pattern)" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-4xl"
          >
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-neon-cyan/30 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse-glow" />
              <span className="text-neon-cyan text-sm font-mono font-medium tracking-wider">
                NEXT-GEN LEARNING PLATFORM
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] tracking-tight mb-6"
            >
              <span className="block text-foreground">Learn the</span>
              <span className="block gradient-text-cyan-violet mt-1">
                Future.
              </span>
              <span className="block text-foreground/80 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mt-2">
                Today.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-muted-foreground text-lg sm:text-xl max-w-2xl mb-10 font-body leading-relaxed"
            >
              Master cutting-edge skills in AI, technology, science, and design.
              Earn XP, unlock achievements, and compete on the global
              leaderboard.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                data-ocid="hero.explore_courses.primary_button"
                onClick={() => onNavigate("courses")}
                size="lg"
                className="bg-neon-cyan text-deep-space hover:bg-neon-cyan/90 font-display font-bold text-base px-8 neon-cyan-glow border-0 group"
              >
                Explore Courses
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                data-ocid="hero.mylearning.secondary_button"
                onClick={() => onNavigate("mylearning")}
                size="lg"
                variant="outline"
                className="border-neon-violet/50 text-neon-violet hover:bg-neon-violet/10 hover:border-neon-violet font-display font-bold text-base px-8"
              >
                My Learning
                <ChevronRight className="ml-1 w-4 h-4" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16 max-w-2xl"
          >
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.1, duration: 0.4 }}
                className="glass-card rounded-xl p-4 text-center"
              >
                <stat.icon className="w-5 h-5 text-neon-cyan mx-auto mb-2" />
                <p className="font-display font-bold text-xl text-foreground">
                  {stat.value}
                </p>
                <p className="text-muted-foreground text-xs mt-0.5">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-10 flex-wrap gap-4"
        >
          <div>
            <p className="text-neon-cyan text-sm font-mono font-medium tracking-wider mb-2">
              {"// FEATURED"}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground">
              Top Courses
            </h2>
          </div>
          <Button
            variant="ghost"
            onClick={() => onNavigate("courses")}
            className="text-neon-cyan hover:text-neon-cyan hover:bg-neon-cyan/10 gap-1"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </Button>
        </motion.div>

        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap mb-8">
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              data-ocid="courses.category.tab"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-neon-cyan text-deep-space font-bold shadow-neon-cyan"
                  : "glass border border-border/50 text-muted-foreground hover:text-foreground hover:border-neon-cyan/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Course Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(["s1", "s2", "s3", "s4", "s5", "s6"] as const).map((id, i) => (
              <div
                key={id}
                className="glass-card rounded-2xl h-72 animate-pulse"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        ) : featured.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <CourseCard
                  course={course}
                  index={i + 1}
                  onClick={() => setSelectedCourse(course)}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-2xl p-16 text-center">
            <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-40" />
            <p className="text-muted-foreground">
              No courses found in this category.
            </p>
          </div>
        )}
      </section>

      {/* Course Detail Dialog */}
      {selectedCourse && (
        <CourseDetailDialog
          course={selectedCourse}
          open={!!selectedCourse}
          onOpenChange={(open) => {
            if (!open) setSelectedCourse(null);
          }}
        />
      )}
    </div>
  );
}
