import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Course } from "../backend.d";
import { useAllCourses } from "../hooks/useQueries";
import CourseCard from "./CourseCard";
import CourseDetailDialog from "./CourseDetailDialog";

const CATEGORIES = ["All", "Technology", "Science", "Design", "Business", "AI"];

export default function CoursesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const { data: courses = [], isLoading } = useAllCourses();

  const filtered = courses
    .filter((c) => activeCategory === "All" || c.category === activeCategory)
    .filter(
      (c) =>
        !searchQuery ||
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(searchQuery.toLowerCase()),
    );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <p className="text-neon-cyan text-sm font-mono font-medium tracking-wider mb-2">
          {"// EXPLORE"}
        </p>
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-3">
          All Courses
        </h1>
        <p className="text-muted-foreground font-body max-w-xl">
          Browse our curated selection of future-ready courses built for the
          next generation of innovators.
        </p>
      </motion.div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            data-ocid="courses.search_input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses..."
            className="pl-9 glass border-border/50 focus:border-neon-cyan/50 bg-transparent"
          />
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 flex-wrap">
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
      </div>

      {/* Results count */}
      {!isLoading && (
        <p className="text-muted-foreground text-sm mb-6 font-mono">
          {filtered.length} course{filtered.length !== 1 ? "s" : ""} found
          {activeCategory !== "All" && ` in ${activeCategory}`}
          {searchQuery && ` matching "${searchQuery}"`}
        </p>
      )}

      {/* Course Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(["s1", "s2", "s3", "s4", "s5", "s6"] as const).map((id) => (
            <Skeleton key={id} className="h-72 rounded-2xl bg-muted/20" />
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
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
        <div
          data-ocid="courses.empty_state"
          className="glass-card rounded-2xl p-20 text-center"
        >
          <BookOpen className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="font-display font-bold text-xl text-foreground mb-2">
            No courses found
          </h3>
          <p className="text-muted-foreground font-body">
            Try adjusting your filters or search query.
          </p>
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
