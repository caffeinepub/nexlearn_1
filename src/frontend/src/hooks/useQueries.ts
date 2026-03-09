import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { Course, EnrollmentProgress, UserProfile } from "../backend.d";
import { useActor } from "./useActor";

// ── Courses ──────────────────────────────────────────────────────────────────

export function useAllCourses() {
  const { actor, isFetching } = useActor();
  return useQuery<Course[]>({
    queryKey: ["courses"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCourses();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCourseById(courseId: string | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Course | null>({
    queryKey: ["course", courseId],
    queryFn: async () => {
      if (!actor || !courseId) return null;
      return actor.getCourseById(courseId);
    },
    enabled: !!actor && !isFetching && !!courseId,
  });
}

export function useCoursesByCategory(category: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Course[]>({
    queryKey: ["courses", "category", category],
    queryFn: async () => {
      if (!actor) return [];
      if (category === "All") return actor.getAllCourses();
      return actor.filterCoursesByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

// ── Enrollments ───────────────────────────────────────────────────────────────

export function useMyEnrollments() {
  const { actor, isFetching } = useActor();
  return useQuery<EnrollmentProgress[]>({
    queryKey: ["enrollments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyEnrollments();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsEnrolled(courseId: string | null) {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["enrolled", courseId],
    queryFn: async () => {
      if (!actor || !courseId) return false;
      return actor.isEnrolledInCourse(courseId);
    },
    enabled: !!actor && !isFetching && !!courseId,
  });
}

export function useEnrollInCourse() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (courseId: string) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.enrollInCourse(courseId);
    },
    onSuccess: (_, courseId) => {
      queryClient.invalidateQueries({ queryKey: ["enrollments"] });
      queryClient.invalidateQueries({ queryKey: ["enrolled", courseId] });
      queryClient.invalidateQueries({ queryKey: ["courses"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      toast.success("Enrolled successfully! Your learning journey begins.");
    },
    onError: () => {
      toast.error("Failed to enroll. Please try again.");
    },
  });
}

export function useUpdateLessonProgress() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      courseId,
      lessonProgress,
    }: {
      courseId: string;
      lessonProgress: bigint;
    }) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.updateLessonProgress(courseId, lessonProgress);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["enrollments"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      toast.success("Progress saved!");
    },
    onError: () => {
      toast.error("Failed to update progress.");
    },
  });
}

export function useCompleteCourse() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (courseId: string) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.completeCourse(courseId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["enrollments"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["leaderboard"] });
      toast.success("🎉 Course completed! XP awarded to your profile.");
    },
    onError: () => {
      toast.error("Failed to complete course.");
    },
  });
}

// ── Profile ──────────────────────────────────────────────────────────────────

export function useMyProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile | null>({
    queryKey: ["profile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateDisplayName() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newName: string) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.updateDisplayName(newName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      toast.success("Display name updated!");
    },
    onError: () => {
      toast.error("Failed to update display name.");
    },
  });
}

// ── Leaderboard ───────────────────────────────────────────────────────────────

export function useLeaderboard() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile[]>({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLeaderboard();
    },
    enabled: !!actor && !isFetching,
  });
}
