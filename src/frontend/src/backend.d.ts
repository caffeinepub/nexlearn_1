import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface EnrollmentProgress {
    progress: bigint;
    completedLessons: bigint;
    courseId: string;
}
export interface UserProfile {
    principal: Principal;
    xpPoints: number;
    displayName: string;
    completedCourses: bigint;
    badges: Array<string>;
}
export interface Course {
    id: string;
    curriculum: Array<string>;
    title: string;
    duration: string;
    instructor: string;
    description: string;
    level: string;
    category: string;
    enrolledCount: bigint;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    completeCourse(courseId: string): Promise<void>;
    createCourse(course: Course): Promise<void>;
    enrollInCourse(courseId: string): Promise<void>;
    filterCoursesByCategory(category: string): Promise<Array<Course>>;
    getAllCourses(): Promise<Array<Course>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCourseById(courseId: string): Promise<Course | null>;
    getLeaderboard(): Promise<Array<UserProfile>>;
    getMyEnrollments(): Promise<Array<EnrollmentProgress>>;
    getMyProfile(): Promise<UserProfile | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    initialize(): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    isEnrolledInCourse(courseId: string): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateDisplayName(newName: string): Promise<void>;
    updateLessonProgress(courseId: string, lessonProgress: bigint): Promise<void>;
}
