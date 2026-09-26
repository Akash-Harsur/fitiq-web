export type WorkoutItemType =
  | "exercise"
  | "cardio"
  | "stretch";

export interface WarmupSet {
  percent: number;
  reps: number;
}

export interface WorkingSet {
  label: string;
  reps: number;
}

export interface BackoffSet {
  percent: number;
  reps: number;
}

export interface DropSet {
  percent: number;
  reps: number;
}

export interface SupersetExercise {
  id: string;
  name: string;
  reps: number;
}

export interface WorkoutExercise {
  id: string;

  name: string;

  image: string;

  type?: WorkoutItemType;

  /*
   * Used for cardio and timed stretching.
   *
   * Example:
   * Treadmill = 15
   * Chest Stretch = 30
   */
  duration?: number;

  /*
   * Used for stretching that is repetition based.
   *
   * Example:
   * Leg Swings = 10
   */
  reps?: number;

  warmup?: WarmupSet[];

  workingSets: WorkingSet[];

  backoff?: BackoffSet;

  dropSet?: DropSet[];

  superset?: SupersetExercise;

  notes?: string;

  rest?: string;

  expanded?: boolean;
}

export interface WorkoutDay {
  id: string;

  name: string;

  estimatedDuration: number;

  exercises: WorkoutExercise[];
}

export interface WorkoutProgram {
  id: string;

  name: string;

  trainingDays: number;

  days: WorkoutDay[];
}

export interface WorkoutTemplate {
  id: string;

  name: string;

  muscles: string[];

  exerciseCount: number;
}