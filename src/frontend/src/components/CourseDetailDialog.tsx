import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  BarChart3,
  BookOpen,
  Clock,
  Loader2,
  Lock,
  Play,
  Users,
} from "lucide-react";
import type { Course } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useEnrollInCourse,
  useIsEnrolled,
  useMyEnrollments,
} from "../hooks/useQueries";

interface CourseDetailDialogProps {
  course: Course;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  Technology: "text-neon-cyan border-neon-cyan/30 bg-neon-cyan/10",
  Science: "text-neon-green border-neon-green/30 bg-neon-green/10",
  Design: "text-neon-violet border-neon-violet/30 bg-neon-violet/10",
  Business: "text-amber-400 border-amber-400/30 bg-amber-400/10",
  AI: "text-fuchsia-400 border-fuchsia-400/30 bg-fuchsia-400/10",
};

const LEVEL_COLORS: Record<string, string> = {
  Beginner: "text-neon-green border-neon-green/30",
  Intermediate: "text-neon-cyan border-neon-cyan/30",
  Advanced: "text-neon-violet border-neon-violet/30",
};

export default function CourseDetailDialog({
  course,
  open,
  onOpenChange,
}: CourseDetailDialogProps) {
  const { isLoginSuccess, identity } = useInternetIdentity();
  const isLoggedIn = isLoginSuccess && !!identity;

  const { data: isEnrolled, isLoading: checkingEnrollment } = useIsEnrolled(
    open ? course.id : null,
  );
  const { data: enrollments = [] } = useMyEnrollments();
  const { mutate: enroll, isPending: enrolling } = useEnrollInCourse();

  const enrollment = enrollments.find((e) => e.courseId === course.id);
  const progress = enrollment ? Number(enrollment.progress) : 0;
  const completedLessons = enrollment ? Number(enrollment.completedLessons) : 0;

  const catColor =
    CATEGORY_COLORS[course.category] || CATEGORY_COLORS.Technology;
  const levelColor = LEVEL_COLORS[course.level] || LEVEL_COLORS.Beginner;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-ocid="course.detail.dialog"
        className="glass border-border/50 max-w-2xl w-full max-h-[90vh] p-0 overflow-hidden"
      >
        {/* Header gradient band */}
        <div
          className="h-2 w-full"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.82 0.18 197) 0%, oklch(0.62 0.24 290) 100%)",
          }}
        />

        <div className="p-6 pb-0">
          <DialogHeader>
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex gap-2 flex-wrap">
                <Badge
                  variant="outline"
                  className={`text-xs font-mono ${catColor}`}
                >
                  {course.category}
                </Badge>
                <Badge
                  variant="outline"
                  className={`text-xs font-mono ${levelColor}`}
                >
                  {course.level}
                </Badge>
              </div>
            </div>
            <DialogTitle className="font-display font-bold text-2xl text-foreground leading-tight">
              {course.title}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground mt-1 font-body">
              by{" "}
              <span className="text-foreground/80 font-medium">
                {course.instructor}
              </span>
            </DialogDescription>
          </DialogHeader>

          {/* Meta info */}
          <div className="flex gap-4 mt-4 flex-wrap">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Clock className="w-4 h-4 text-neon-cyan" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Users className="w-4 h-4 text-neon-cyan" />
              <span>
                {Number(course.enrolledCount).toLocaleString()} enrolled
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <BookOpen className="w-4 h-4 text-neon-cyan" />
              <span>{course.curriculum.length} lessons</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <BarChart3 className="w-4 h-4 text-neon-cyan" />
              <span>{course.level}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-muted-foreground text-sm mt-4 leading-relaxed font-body">
            {course.description}
          </p>

          {/* Progress if enrolled */}
          {isEnrolled && enrollment && (
            <div className="mt-4 p-4 glass rounded-xl border border-neon-cyan/20">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground font-body">
                  {completedLessons}/{course.curriculum.length} lessons
                  completed
                </span>
                <span className="text-neon-cyan font-mono font-bold">
                  {progress}%
                </span>
              </div>
              <Progress value={progress} className="h-2 bg-muted/30" />
            </div>
          )}
        </div>

        {/* Curriculum */}
        <div className="px-6 mt-5">
          <h3 className="font-display font-bold text-sm text-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
            <span className="text-neon-cyan">▸</span> Curriculum
          </h3>
        </div>

        <ScrollArea className="h-48 px-6">
          <div className="space-y-2 pb-4">
            {course.curriculum.map((lesson, i) => {
              const isCompleted = i < completedLessons;
              const isUnlocked =
                isEnrolled && (isCompleted || i === completedLessons);

              return (
                <div
                  key={lesson}
                  className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                    isCompleted
                      ? "bg-neon-cyan/10 border border-neon-cyan/20"
                      : "bg-muted/20 border border-border/20"
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                      isCompleted
                        ? "bg-neon-cyan/20 text-neon-cyan"
                        : isUnlocked
                          ? "bg-neon-violet/20 text-neon-violet"
                          : "bg-muted/30 text-muted-foreground"
                    }`}
                  >
                    {isCompleted ? (
                      <Play className="w-3 h-3 fill-current" />
                    ) : isUnlocked ? (
                      <Play className="w-3 h-3" />
                    ) : (
                      <Lock className="w-3 h-3" />
                    )}
                  </div>
                  <span
                    className={`text-sm font-body flex-1 ${
                      isCompleted
                        ? "text-neon-cyan"
                        : isUnlocked
                          ? "text-foreground"
                          : "text-muted-foreground"
                    }`}
                  >
                    <span className="font-mono text-xs opacity-60 mr-2">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {lesson}
                  </span>
                </div>
              );
            })}
          </div>
        </ScrollArea>

        {/* Action buttons */}
        <div className="p-6 pt-4 border-t border-border/30">
          {checkingEnrollment ? (
            <div
              data-ocid="course.enroll.loading_state"
              className="flex items-center justify-center py-3"
            >
              <Loader2 className="w-5 h-5 text-neon-cyan animate-spin" />
            </div>
          ) : !isLoggedIn ? (
            <Button
              data-ocid="course.enroll.primary_button"
              disabled
              className="w-full bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30 cursor-not-allowed"
              variant="outline"
            >
              Login to Enroll
            </Button>
          ) : isEnrolled ? (
            <Button
              data-ocid="course.continue.secondary_button"
              onClick={() => onOpenChange(false)}
              className="w-full border-neon-cyan/40 text-neon-cyan hover:bg-neon-cyan/10"
              variant="outline"
            >
              {progress >= 100 ? "✓ Completed" : "Continue Learning"}
            </Button>
          ) : (
            <Button
              data-ocid="course.enroll.primary_button"
              onClick={() => enroll(course.id)}
              disabled={enrolling}
              className="w-full bg-neon-cyan text-deep-space hover:bg-neon-cyan/90 font-display font-bold neon-cyan-glow border-0"
            >
              {enrolling ? (
                <>
                  <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                  Enrolling...
                </>
              ) : (
                "Enroll Now — Free"
              )}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
