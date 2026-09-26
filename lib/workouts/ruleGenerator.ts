import { Exercise } from "../exercises/types";
import { exerciseDatabase } from "../exercises";
import {
  WorkoutRule,
  Rule,
} from "../workout-rules/types";
import { WorkoutExercise } from "@/types/workout";
import { mandatoryStretching } from "./stretching";

/*
 * ============================================================
 * SHUFFLE
 * ============================================================
 */

function shuffle<T>(array: T[]): T[] {
  const items = [...array];

  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(
      Math.random() * (i + 1)
    );

    [items[i], items[j]] = [
      items[j],
      items[i],
    ];
  }

  return items;
}

/*
 * ============================================================
 * CONVERT EXERCISE
 * ============================================================
 */

function convertExercise(
  exercise: Exercise,
  rule: Rule
): WorkoutExercise {
  const workingSets = Array.from(
    {
      length: rule.workingSets.sets,
    },
    (_, index) => ({
      label: `Set ${index + 1}`,
      reps: rule.workingSets.reps,
    })
  );

  return {
    id: exercise.id,

    name: exercise.name,

    image:
      "/exercise-images/bench-press.png",

    type: "exercise",

    warmup: rule.warmup?.map((set) => ({
      percent: set.percent,
      reps: set.reps,
    })),

    workingSets,

    backoff: rule.backoff
      ? {
          percent: rule.backoff.percent,
          reps: rule.backoff.reps,
        }
      : undefined,

    rest: rule.rest,

    notes: `${exercise.equipment} • ${exercise.category} • ${exercise.difficulty}`,

    expanded: false,
  };
}

/*
 * ============================================================
 * MANDATORY ACCESSORY RULES
 * ============================================================
 *
 * These accessories are required in every workout.
 *
 * Forearms: 3 x 12
 * Calves:   3 x 20
 * Abs:      3 x 15
 * ============================================================
 */

const mandatoryForearmRule: Rule = {
  movement: "other",
  count: 1,
  workingSets: {
    sets: 3,
    reps: 12,
  },
  rest: "60 sec",
};

const mandatoryCalfRule: Rule = {
  movement: "calf",
  count: 1,
  workingSets: {
    sets: 3,
    reps: 20,
  },
  rest: "60 sec",
};

const mandatoryAbsRule: Rule = {
  movement: "core",
  count: 1,
  workingSets: {
    sets: 3,
    reps: 15,
  },
  rest: "45 sec",
};

/*
 * ============================================================
 * GENERATE MANDATORY EXERCISE
 * ============================================================
 */

function generateMandatoryExercise(
  pool: Exercise[],
  rule: Rule,
  existingExercises: WorkoutExercise[]
): WorkoutExercise | null {
  const existingIds = new Set(
    existingExercises.map(
      (exercise) => exercise.id
    )
  );

  const matches = shuffle(
    pool.filter(
      (exercise) =>
        exercise.movement === rule.movement &&
        !existingIds.has(exercise.id)
    )
  ).slice(0, rule.count);

  if (!matches.length) {
    return null;
  }

  return convertExercise(
    matches[0],
    rule
  );
}

/*
 * ============================================================
 * GENERATE WORKOUT
 * ============================================================
 */

export function generateWorkoutFromRule(
  workoutRule: WorkoutRule
): WorkoutExercise[] {

  /*
   * ==========================================================
   * 1. MANDATORY STRETCHING
   * ==========================================================
   *
   * Stretching is added FIRST to every workout.
   */

  const exercises: WorkoutExercise[] = [
    ...mandatoryStretching,
  ];

  /*
   * ==========================================================
   * 2. MAIN WORKOUT
   * ==========================================================
   */

  for (const muscle of workoutRule.muscles) {
    const pool =
      exerciseDatabase[
        muscle.muscle as keyof typeof exerciseDatabase
      ];

    if (!pool) {
      continue;
    }

    for (const rule of muscle.rules) {
      const matches = shuffle(
        pool.filter(
          (exercise) =>
            exercise.movement === rule.movement
        )
      ).slice(0, rule.count);

      exercises.push(
        ...matches.map((exercise) =>
          convertExercise(
            exercise,
            rule
          )
        )
      );
    }
  }

  /*
   * ==========================================================
   * 3. MANDATORY FOREARMS
   * ==========================================================
   */

  const forearmExercise =
    generateMandatoryExercise(
      exerciseDatabase.forearms,
      mandatoryForearmRule,
      exercises
    );

  if (forearmExercise) {
    exercises.push(forearmExercise);
  }

  /*
   * ==========================================================
   * 4. MANDATORY CALVES
   * ==========================================================
   */

  const calfExercise =
    generateMandatoryExercise(
      exerciseDatabase.legs,
      mandatoryCalfRule,
      exercises
    );

  if (calfExercise) {
    exercises.push(calfExercise);
  }

  /*
   * ==========================================================
   * 5. MANDATORY ABS
   * ==========================================================
   */

  const absExercise =
    generateMandatoryExercise(
      exerciseDatabase.core,
      mandatoryAbsRule,
      exercises
    );

  if (absExercise) {
    exercises.push(absExercise);
  }

  /*
   * ==========================================================
   * 6. MANDATORY TREADMILL
   * ==========================================================
   */

  exercises.push({
    id: "treadmill-walk-15",
    name: "Treadmill Walk",
    image: "/exercise-images/treadmill.png",
    type: "cardio",
    duration: 15,
    workingSets: [],
    notes: "15 minutes",
    expanded: false,
  });

  /*
   * ==========================================================
   * FINAL WORKOUT
   * ==========================================================
   */

  return exercises;
}