import { generateWorkoutFromRule } from "./ruleGenerator";
import { lowerRule } from "../workout-rules/lower";
import { WorkoutDay } from "./types";

export function generateLowerWorkout(): WorkoutDay {
  const exercises = generateWorkoutFromRule(lowerRule);

  console.log(
    "LOWER WORKOUT COUNT:",
    exercises.length
  );

  console.log(
    "LOWER WORKOUT EXERCISES:",
    exercises.map((exercise) => ({
      id: exercise.id,
      name: exercise.name,
      type: exercise.type,
    }))
  );
  return {
    id: crypto.randomUUID(),
    name: "Lower Body",
    estimatedDuration: 65,
    exercises,
  };
}