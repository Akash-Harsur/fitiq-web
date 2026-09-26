import { WorkoutExercise } from "@/types/workout";

export const mandatoryStretching: WorkoutExercise[] = [
  {
    id: "mandatory-stretching",
    name: "Stretching",
    image: "/exercise-images/stretching.png",
    type: "stretch",
    duration: 900,
    workingSets: [],
    notes:
      "Arm Circles – 60 sec,\n" +
      "Shoulder Rolls – 60 sec,\n" +
      "Torso Rotations – 60 sec,\n" +
      "Hip Circles – 60 sec,\n" +
      "Bodyweight Squats – 20 reps,\n" +
      "Alternating Reverse Lunges – 10 reps,\n" +
      "Ankle Circles – 60 sec",
    expanded: false,
  },
];