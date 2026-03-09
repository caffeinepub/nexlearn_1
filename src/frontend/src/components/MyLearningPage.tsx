import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { GraduationCap, Loader2, Star, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Course } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAllCourses,
  useCompleteCourse,
  useMyEnrollments,
  useMyProfile,
  useUpdateLessonProgress,
} from "../hooks/useQueries";
import CourseCard from "./CourseCard";
import CourseDetailDialog from "./CourseDetailDialog";

export default function MyLearningPage() {
  const { isLoginSuccess, identity, login, isLoggingIn } =
    useInternetIdentity();
  const isLoggedIn = isLoginSuccess && !!identity;

  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const { data: enrollments = [], isLoading: loadingEnrollments } =
    useMyEnrollments();
  const { data: allCourses = [], isLoading: loadingCourses } = useAllCourses();
  const { data: profile } = useMyProfile();
  const { mutate: completeCourse, isPending: completing } = useCompleteCourse();
  const { mutate: updateProgress, isPending: updatingProgress } =
    useUpdateLessonProgress();

  const isLoading = loadingEnrollments || loadingCourses;

  // Map enrollments to courses
  const enrolledCourses = enrollments
    .map((enrollment) => {
      const course = allCourses.find((c) => c.id === enrollment.courseId);
      if (!course) return null;
      return { course, enrollment };
    })
    .filter(
      (
        item,
      ): item is { course: Course; enrollment: (typeof enrollments)[number] } =>
        item !== null,
    );

  // Not logged in state
  if (!isLoggedIn) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 rounded-2xl glass border border-neon-cyan/30 flex items-center justify-center mx-auto mb-6 neon-cyan-glow">
            <GraduationCap className="w-10 h-10 text-neon-cyan" />
          </div>
          <h2 className="font-display font-bold text-3xl text-foreground mb-3">
            Your Learning Journey
          </h2>
          <p className="text-muted-foreground font-body mb-8">
            Login to track your progress, continue courses, and earn XP on your
            way to mastery.
          </p>
          <Button
            data-ocid="nav.login.button"
            onClick={login}
            disabled={isLoggingIn}
            className="bg-neon-cyan text-deep-space hover:bg-neon-cyan/90 font-display font-bold neon-cyan-glow border-0 px-8"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                Connecting...
              </>
            ) : (
              "Login to Get Started"
            )}
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <p className="text-neon-cyan text-sm font-mono font-medium tracking-wider mb-2">
          {"// MY LEARNING"}
        </p>
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-2">
              Your Dashboard
            </h1>
            <p className="text-muted-foreground font-body">
              Track your progress and continue your learning journey.
            </p>
          </div>

          {/* Profile stats */}
          {profile && (
            <div className="flex gap-3 flex-wrap">
              <div className="glass-card rounded-xl px-4 py-3 flex items-center gap-2 border border-neon-cyan/20">
                <Star className="w-4 h-4 text-neon-cyan" fill="currentColor" />
                <div>
                  <p className="text-neon-cyan font-mono font-bold text-lg leading-none">
                    {profile.xpPoints.toLocaleString()}
                  </p>
                  <p className="text-muted-foreground text-xs mt-0.5">
                    XP Points
                  </p>
                </div>
              </div>
              <div className="glass-card rounded-xl px-4 py-3 flex items-center gap-2 border border-neon-violet/20">
                <Trophy className="w-4 h-4 text-neon-violet" />
                <div>
                  <p className="text-neon-violet font-mono font-bold text-lg leading-none">
                    {Number(profile.completedCourses)}
                  </p>
                  <p className="text-muted-foreground text-xs mt-0.5">
                    Completed
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Course List */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(["s1", "s2", "s3"] as const).map((id) => (
            <Skeleton key={id} className="h-72 rounded-2xl bg-muted/20" />
          ))}
        </div>
      ) : enrolledCourses.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          data-ocid="mylearning.empty_state"
          className="glass-card rounded-2xl p-20 text-center border border-border/30"
        >
          <GraduationCap className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="font-display font-bold text-2xl text-foreground mb-2">
            No courses yet
          </h3>
          <p className="text-muted-foreground font-body max-w-sm mx-auto">
            Browse the course catalog and enroll in your first course to begin
            your journey.
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrolledCourses.map(({ course, enrollment }, i) => {
            const progress = Number(enrollment.progress);
            const completedLessons = Number(enrollment.completedLessons);
            const totalLessons = course.curriculum.length;
            const isComplete = progress >= 100;
            const canProgress = !isComplete && completedLessons < totalLessons;

            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="flex flex-col gap-3"
              >
                <div data-ocid={`mylearning.course.card.${i + 1}`}>
                  <CourseCard
                    course={course}
                    index={i + 1}
                    onClick={() => setSelectedCourse(course)}
                    showProgress
                    progress={progress}
                    completedLessons={completedLessons}
                  />
                </div>

                {/* Action buttons */}
                <div className="flex gap-2">
                  {isComplete ? (
                    <Button
                      data-ocid={`mylearning.complete.button.${i + 1}`}
                      onClick={() => completeCourse(course.id)}
                      disabled={completing}
                      className="flex-1 bg-neon-green/20 text-neon-green border border-neon-green/40 hover:bg-neon-green/30 font-display font-bold"
                      variant="outline"
                    >
                      {completing ? (
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      ) : (
                        <Trophy className="w-4 h-4 mr-2" />
                      )}
                      Claim Certificate
                    </Button>
                  ) : canProgress ? (
                    <Button
                      onClick={() =>
                        updateProgress({
                          courseId: course.id,
                          lessonProgress: BigInt(completedLessons + 1),
                        })
                      }
                      disabled={updatingProgress}
                      className="flex-1 bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/40 hover:bg-neon-cyan/30 font-display font-bold"
                      variant="outline"
                    >
                      {updatingProgress ? (
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      ) : null}
                      Continue Lesson {completedLessons + 1}
                    </Button>
                  ) : null}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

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
