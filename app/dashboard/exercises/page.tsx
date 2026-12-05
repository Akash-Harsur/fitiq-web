
"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import ExerciseLibrary from "@/components/workout/ExerciseLibrary";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function ExercisesPage() {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-zinc-50">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="min-w-0 flex-1 overflow-x-hidden">
          <ExerciseLibrary />
        </main>
      </div>
    </ProtectedRoute>
  );
}
