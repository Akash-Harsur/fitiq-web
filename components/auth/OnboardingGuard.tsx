
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";

import { db } from "@/lib/firebase";
import { useAuth } from "@/contexts/AuthContext";

export default function OnboardingGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (loading) return;

    let cancelled = false;

    const checkOnboarding = async () => {
      if (!user) {
        router.replace("/auth");
        return;
      }

      try {
        const userDoc = await getDoc(
          doc(db, "users", user.uid)
        );

        if (cancelled) return;

        if (
          !userDoc.exists() ||
          !userDoc.data().onboardingCompleted
        ) {
          router.replace("/onboarding");
          return;
        }

        setChecking(false);
      } catch (error) {
        console.error("Onboarding check failed:", error);

        if (!cancelled) {
          router.replace("/onboarding");
        }
      }
    };

    checkOnboarding();

    return () => {
      cancelled = true;
    };
  }, [user, loading, router]);

  if (loading || checking) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  return <>{children}</>;
}
