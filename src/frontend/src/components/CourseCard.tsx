import { Badge } from "@/components/ui/badge";
import {
  Beaker,
  Brain,
  ChevronRight,
  Clock,
  Cpu,
  Palette,
  TrendingUp,
  Users,
} from "lucide-react";
import type { Course } from "../backend.d";

interface CourseCardProps {
  course: Course;
  index: number;
  onClick: () => void;
  showProgress?: boolean;
  progress?: number;
  completedLessons?: number;
}

const CATEGORY_CONFIG: Record<
  string,
  { gradient: string; glow: string; icon: React.ReactNode; color: string }
> = {
  Technology: {
    gradient: "from-cyan-950/80 via-cyan-900/40 to-transparent",
    glow: "oklch(0.82 0.18 197 / 0.3)",
    icon: <Cpu className="w-5 h-5" />,
    color: "text-neon-cyan",
  },
  Science: {
    gradient: "from-emerald-950/80 via-emerald-900/40 to-transparent",
    glow: "oklch(0.78 0.18 155 / 0.3)",
    icon: <Beaker className="w-5 h-5" />,
    color: "text-neon-green",
  },
  Design: {
    gradient: "from-violet-950/80 via-violet-900/40 to-transparent",
    glow: "oklch(0.62 0.24 290 / 0.3)",
    icon: <Palette className="w-5 h-5" />,
    color: "text-neon-violet",
  },
  Business: {
    gradient: "from-amber-950/80 via-amber-900/40 to-transparent",
    glow: "oklch(0.78 0.16 80 / 0.3)",
    icon: <TrendingUp className="w-5 h-5" />,
    color: "text-amber-400",
  },
  AI: {
    gradient: "from-fuchsia-950/80 via-fuchsia-900/40 to-transparent",
    glow: "oklch(0.68 0.28 320 / 0.3)",
    icon: <Brain className="w-5 h-5" />,
    color: "text-fuchsia-400",
  },
};

const LEVEL_CONFIG: Record<string, { label: string; className: string }> = {
  Beginner: {
    label: "Beginner",
    className: "border-neon-green/40 text-neon-green bg-neon-green/10",
  },
  Intermediate: {
    label: "Intermediate",
    className: "border-neon-cyan/40 text-neon-cyan bg-neon-cyan/10",
  },
  Advanced: {
    label: "Advanced",
    className: "border-neon-violet/40 text-neon-violet bg-neon-violet/10",
  },
};

export default function CourseCard({
  course,
  index,
  onClick,
  showProgress = false,
  progress = 0,
  completedLessons = 0,
}: CourseCardProps) {
  const cat = CATEGORY_CONFIG[course.category] || CATEGORY_CONFIG.Technology;
  const level = LEVEL_CONFIG[course.level] || LEVEL_CONFIG.Beginner;
  const totalLessons = course.curriculum.length;

  return (
    <button
      type="button"
      data-ocid={`courses.course.card.${index}`}
      onClick={onClick}
      className="glass-card rounded-2xl overflow-hidden course-card-hover w-full text-left group border border-border/30"
    >
      {/* Thumbnail area */}
      <div className="relative h-40 overflow-hidden">
        {/* Gradient background */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 30% 50%, ${cat.glow} 0%, oklch(0.085 0.015 265 / 0.95) 70%)`,
          }}
        />
        {/* Top gradient fade */}
        <div className={`absolute inset-0 bg-gradient-to-b ${cat.gradient}`} />

        {/* Category icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={`w-16 h-16 rounded-2xl glass flex items-center justify-center ${cat.color} opacity-80 group-hover:opacity-100 transition-opacity`}
            style={{
              border: "1px solid currentColor",
              boxShadow: `0 0 30px ${cat.glow}`,
            }}
          >
            <div className="scale-125">{cat.icon}</div>
          </div>
        </div>

        {/* Level badge overlay */}
        <div className="absolute top-3 right-3">
          <span
            className={`text-xs px-2.5 py-1 rounded-full border font-mono font-medium ${level.className}`}
          >
            {level.label}
          </span>
        </div>

        {/* Category tag */}
        <div className="absolute bottom-3 left-3">
          <span
            className={`text-xs font-mono font-bold ${cat.color} opacity-90`}
          >
            {course.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display font-bold text-base text-foreground line-clamp-2 mb-1.5 group-hover:text-neon-cyan transition-colors">
          {course.title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 font-body">
          by{" "}
          <span className="text-foreground/70 font-medium">
            {course.instructor}
          </span>
        </p>

        {/* Progress bar if showing progress */}
        {showProgress && (
          <div className="mb-4">
            <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
              <span>
                {completedLessons}/{totalLessons} lessons
              </span>
              <span className="text-neon-cyan font-mono font-bold">
                {progress}%
              </span>
            </div>
            <div className="h-1.5 bg-muted/50 rounded-full overflow-hidden">
              <div
                className="h-full bg-neon-cyan rounded-full transition-all duration-700"
                style={{
                  width: `${progress}%`,
                  boxShadow: "0 0 8px oklch(0.82 0.18 197 / 0.6)",
                }}
              />
            </div>
          </div>
        )}

        {/* Meta row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {course.duration}
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              {Number(course.enrolledCount).toLocaleString()}
            </span>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-neon-cyan group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </button>
  );
}
