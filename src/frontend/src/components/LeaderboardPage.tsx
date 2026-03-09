import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Crown, Medal, Star, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useLeaderboard } from "../hooks/useQueries";

const RANK_CONFIGS = [
  {
    icon: Crown,
    color: "text-amber-400",
    bg: "bg-amber-400/10 border-amber-400/30",
    glow: "0 0 20px oklch(0.78 0.16 80 / 0.4)",
    size: "w-12 h-12",
  },
  {
    icon: Medal,
    color: "text-slate-300",
    bg: "bg-slate-300/10 border-slate-300/20",
    glow: "0 0 15px oklch(0.7 0.02 240 / 0.3)",
    size: "w-10 h-10",
  },
  {
    icon: Medal,
    color: "text-amber-600",
    bg: "bg-amber-600/10 border-amber-600/20",
    glow: "0 0 15px oklch(0.6 0.14 60 / 0.3)",
    size: "w-10 h-10",
  },
];

const AVATAR_COLORS = [
  "from-cyan-500 to-blue-600",
  "from-violet-500 to-purple-600",
  "from-fuchsia-500 to-pink-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-rose-500 to-red-600",
  "from-sky-500 to-indigo-600",
  "from-lime-500 to-green-600",
  "from-yellow-500 to-amber-600",
  "from-teal-500 to-cyan-600",
];

export default function LeaderboardPage() {
  const { data: leaderboard = [], isLoading } = useLeaderboard();
  const { identity } = useInternetIdentity();

  const myPrincipal = identity?.getPrincipal().toString();

  const top3 = leaderboard.slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <p className="text-neon-cyan text-sm font-mono font-medium tracking-wider mb-2">
          {"// RANKINGS"}
        </p>
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-3">
          Global Leaderboard
        </h1>
        <p className="text-muted-foreground font-body max-w-lg mx-auto">
          Top learners ranked by XP earned. Complete courses, unlock
          achievements, and claim your spot.
        </p>
      </motion.div>

      {/* Top 3 podium */}
      {!isLoading && top3.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="grid grid-cols-3 gap-3 mb-10"
        >
          {/* 2nd place */}
          <div className="flex flex-col items-center pt-8">
            {top3[1] && (
              <PodiumCard
                user={top3[1]}
                rank={2}
                isCurrentUser={top3[1].principal.toString() === myPrincipal}
                colorIndex={1}
              />
            )}
          </div>
          {/* 1st place — elevated */}
          <div className="flex flex-col items-center -mt-4">
            {top3[0] && (
              <PodiumCard
                user={top3[0]}
                rank={1}
                isCurrentUser={top3[0].principal.toString() === myPrincipal}
                colorIndex={0}
                featured
              />
            )}
          </div>
          {/* 3rd place */}
          <div className="flex flex-col items-center pt-12">
            {top3[2] && (
              <PodiumCard
                user={top3[2]}
                rank={3}
                isCurrentUser={top3[2].principal.toString() === myPrincipal}
                colorIndex={2}
              />
            )}
          </div>
        </motion.div>
      )}

      {/* Full leaderboard table */}
      <div
        data-ocid="leaderboard.table"
        className="glass-card rounded-2xl overflow-hidden border border-border/30"
      >
        {/* Table header */}
        <div className="grid grid-cols-[48px_1fr_auto] gap-4 px-6 py-3 border-b border-border/30 bg-muted/20">
          <span className="text-muted-foreground text-xs font-mono uppercase tracking-wider">
            Rank
          </span>
          <span className="text-muted-foreground text-xs font-mono uppercase tracking-wider">
            User
          </span>
          <span className="text-muted-foreground text-xs font-mono uppercase tracking-wider">
            XP
          </span>
        </div>

        {/* Rows */}
        {isLoading ? (
          <div className="divide-y divide-border/20">
            {(
              [
                "r1",
                "r2",
                "r3",
                "r4",
                "r5",
                "r6",
                "r7",
                "r8",
                "r9",
                "r10",
              ] as const
            ).map((id) => (
              <div key={id} className="flex items-center gap-4 px-6 py-4">
                <Skeleton className="w-8 h-6 rounded bg-muted/20" />
                <Skeleton className="w-8 h-8 rounded-full bg-muted/20" />
                <Skeleton className="flex-1 h-4 rounded bg-muted/20" />
                <Skeleton className="w-16 h-4 rounded bg-muted/20" />
              </div>
            ))}
          </div>
        ) : leaderboard.length === 0 ? (
          <div className="py-16 text-center text-muted-foreground font-body">
            No leaderboard data yet.
          </div>
        ) : (
          <div className="divide-y divide-border/10">
            {leaderboard.map((user, i) => {
              const rank = i + 1;
              const isCurrentUser = user.principal.toString() === myPrincipal;
              const rankCfg = RANK_CONFIGS[i] || null;
              const initials = user.displayName.slice(0, 2).toUpperCase();

              return (
                <motion.div
                  key={user.principal.toString()}
                  data-ocid={`leaderboard.row.${rank}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.3 }}
                  className={`grid grid-cols-[48px_1fr_auto] gap-4 px-6 py-4 items-center transition-colors ${
                    isCurrentUser
                      ? "bg-neon-cyan/5 border-l-2 border-l-neon-cyan"
                      : "hover:bg-muted/10"
                  }`}
                >
                  {/* Rank */}
                  <div className="flex items-center justify-center">
                    {rankCfg ? (
                      <rankCfg.icon
                        className={`w-5 h-5 ${rankCfg.color}`}
                        fill="currentColor"
                      />
                    ) : (
                      <span className="font-mono text-sm text-muted-foreground font-bold">
                        {rank}
                      </span>
                    )}
                  </div>

                  {/* User info */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-display font-bold flex-shrink-0 bg-gradient-to-br ${
                        AVATAR_COLORS[i % AVATAR_COLORS.length]
                      }`}
                      style={{
                        boxShadow: isCurrentUser
                          ? "0 0 12px oklch(0.82 0.18 197 / 0.5)"
                          : undefined,
                      }}
                    >
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`font-display font-bold text-sm truncate ${
                            isCurrentUser ? "text-neon-cyan" : "text-foreground"
                          }`}
                        >
                          {user.displayName}
                          {isCurrentUser && (
                            <span className="ml-1.5 text-xs font-mono font-normal text-neon-cyan/60">
                              (you)
                            </span>
                          )}
                        </span>
                      </div>
                      {/* Badges */}
                      <div className="flex gap-1 flex-wrap mt-1">
                        {user.badges.slice(0, 3).map((badge) => (
                          <Badge
                            key={badge}
                            variant="outline"
                            className="text-[10px] px-1.5 py-0 border-border/40 text-muted-foreground h-4"
                          >
                            {badge}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* XP */}
                  <div className="text-right">
                    <div className="flex items-center gap-1.5 justify-end">
                      <Star
                        className={`w-3.5 h-3.5 ${rankCfg?.color || "text-neon-cyan"}`}
                        fill="currentColor"
                      />
                      <span
                        className={`font-mono font-bold text-sm ${
                          isCurrentUser
                            ? "text-neon-cyan"
                            : rankCfg?.color || "text-foreground"
                        }`}
                      >
                        {user.xpPoints.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-xs mt-0.5">
                      {Number(user.completedCourses)} courses
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// Podium card sub-component
interface PodiumCardProps {
  user: {
    displayName: string;
    xpPoints: number;
    completedCourses: bigint;
    badges: string[];
    principal: { toString(): string };
  };
  rank: number;
  isCurrentUser: boolean;
  colorIndex: number;
  featured?: boolean;
}

function PodiumCard({
  user,
  rank,
  isCurrentUser,
  colorIndex,
  featured = false,
}: PodiumCardProps) {
  const rankCfg = RANK_CONFIGS[rank - 1];
  const initials = user.displayName.slice(0, 2).toUpperCase();

  return (
    <div
      className={`glass-card rounded-2xl p-4 flex flex-col items-center text-center w-full border transition-all ${
        featured
          ? "border-amber-400/30 shadow-[0_0_30px_oklch(0.78_0.16_80/0.2)]"
          : "border-border/30"
      } ${isCurrentUser ? "border-neon-cyan/40" : ""}`}
    >
      {/* Rank icon */}
      <rankCfg.icon
        className={`${rankCfg.size} ${rankCfg.color} mb-2`}
        fill="currentColor"
      />

      {/* Avatar */}
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-display font-bold mb-2 bg-gradient-to-br ${
          AVATAR_COLORS[colorIndex]
        }`}
        style={{ boxShadow: rankCfg.glow }}
      >
        {initials}
      </div>

      <p
        className={`font-display font-bold text-sm truncate w-full mb-1 ${
          isCurrentUser ? "text-neon-cyan" : "text-foreground"
        }`}
      >
        {user.displayName}
      </p>

      <div className="flex items-center gap-1">
        <Star className={`w-3 h-3 ${rankCfg.color}`} fill="currentColor" />
        <span className={`font-mono font-bold text-sm ${rankCfg.color}`}>
          {user.xpPoints.toLocaleString()}
        </span>
      </div>
    </div>
  );
}
