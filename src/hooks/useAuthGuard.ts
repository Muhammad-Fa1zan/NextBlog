"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type user  = {
    id : string,
    name : string,
    emaail : string,
}
export function useAuthGuard() {
  const router = useRouter();
  const [loader, setLoader] = useState(true);
  const [user, setUser] = useState<user | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/user", {
          credentials: "include",
        });

        if (!res.ok) {
          router.push("/login"); 
          return;
        }

        const data = await res.json();
        setUser(data.user); 
      } catch (err) {
        router.push("/login");
      } finally {
        setLoader(false);
      }
    };

    checkAuth();
  }, [router]);

  return { user, loader };
}
