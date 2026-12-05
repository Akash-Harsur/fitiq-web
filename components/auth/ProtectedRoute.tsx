
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { reload } from "firebase/auth";

import { useAuth } from "@/contexts/AuthContext";

type ProtectedRouteProps = {
  children: React.ReactNode;
};

export default function ProtectedRoute({
  children,
}: ProtectedRouteProps) {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const verifyUser = async () => {
      if (loading) return;

      setChecking(true);

      if (!user) {
        router.replace("/auth");
        return;
      }

      try {
        // Fetch the latest user information from Firebase
        await reload(user);

        if (cancelled) return;

        // Check the refreshed email verification status
        if (!user.emailVerified) {
          router.replace("/auth/verify-email");
          return;
        }

        setChecking(false);
      } catch (error) {
        console.error("User verification failed:", error);

        if (!cancelled) {
          router.replace("/auth");
        }
      }
    };

    verifyUser();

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

  if (!user || !user.emailVerified) {
    return null;
  }

  return <>{children}</>;
}
