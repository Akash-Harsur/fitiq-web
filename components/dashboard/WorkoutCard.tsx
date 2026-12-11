
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";

import { WorkoutDay } from "@/lib/workouts/types";
import { useWorkout } from "@/contexts/WorkoutContext";
import { useAuth } from "@/contexts/AuthContext";
import { getDailyWorkoutProgress } from "@/lib/workouts/dailyWorkout";

interface WorkoutCardProps {
  workout: WorkoutDay;
  workoutType: string;
}

interface ProgressState {
  userId: string;
  workoutType: string;
  completed: boolean;
}

export default function WorkoutCard({
  workout,
  workoutType,
}: WorkoutCardProps) {
  const router = useRouter();

  const { user } = useAuth();
  const { startWorkout } = useWorkout();

  const [progressState, setProgressState] =
    useState<ProgressState | null>(null);

  useEffect(() => {
    if (!user || !workoutType) return;

    let cancelled = false;

    const checkProgress = async () => {
      try {
        const progress = await getDailyWorkoutProgress(
          user.uid,
          workoutType
        );

        if (!cancelled) {
          setProgressState({
            userId: user.uid,
            workoutType,
            completed: progress.workoutFinished,
          });
        }
      } catch (error) {
        console.error("Failed to check workout progress:", error);

        if (!cancelled) {
          setProgressState({
            userId: user.uid,
            workoutType,
            completed: false,
          });
        }
      }
    };

    checkProgress();

    return () => {
      cancelled = true;
    };
  }, [user, workoutType]);

  const progressMatchesCurrentWorkout =
    Boolean(user) &&
    progressState?.userId === user?.uid &&
    progressState?.workoutType === workoutType;

  const checkingProgress =
    Boolean(user && workoutType) &&
    !progressMatchesCurrentWorkout;

  const workoutCompleted =
    progressMatchesCurrentWorkout &&
    progressState.completed;

  function handleStartWorkout() {
    if (!user || checkingProgress || workoutCompleted) {
      return;
    }

    startWorkout(workout, user.uid, workoutType);

    router.push(
      `/workout?type=${encodeURIComponent(workoutType)}`
    );
  }

  const isRestDay = workoutType === "rest";

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        {/* LEFT */}
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-400">
            TODAY&apos;S WORKOUT
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900">
            {workout.name}
          </h2>

          {isRestDay ? (
            <p className="mt-4 text-base text-zinc-500">
              Recovery is part of progress.
            </p>
          ) : (
            <p className="mt-4 text-base text-zinc-500">
              {workout.exercises.length} Exercises •{" "}
              {workout.estimatedDuration} mins
            </p>
          )}
        </div>

        {/* RIGHT */}
        {isRestDay ? (
          <div className="flex h-16 w-full items-center justify-center rounded-2xl bg-zinc-100 px-8 text-lg font-semibold text-zinc-600 md:h-20 md:w-64 md:rounded-3xl md:text-xl">
            Rest &amp; Recover
          </div>
        ) : workoutCompleted ? (
          <div className="flex h-16 w-full items-center justify-center gap-3 rounded-2xl bg-zinc-100 px-8 text-lg font-semibold text-zinc-700 md:h-20 md:w-64 md:rounded-3xl md:text-xl">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white">
              <Check size={16} />
            </div>
            Workout Completed
          </div>
        ) : checkingProgress ? (
          <div className="flex h-16 w-full items-center justify-center rounded-2xl bg-zinc-100 px-8 text-lg font-semibold text-zinc-400 md:h-20 md:w-64 md:rounded-3xl md:text-xl">
            Checking...
          </div>
        ) : (
          <button
            type="button"
            onClick={handleStartWorkout}
            disabled={!user}
            className="flex h-16 w-full items-center justify-center rounded-2xl bg-black px-8 text-lg font-semibold text-white transition-all duration-300 hover:bg-zinc-800 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 md:h-20 md:w-64 md:rounded-3xl md:text-xl"
          >
            Start Workout
          </button>
        )}
      </div>
    </div>
  );
}
