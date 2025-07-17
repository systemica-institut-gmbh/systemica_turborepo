'use client';

import { useEffect } from "react";
import { useAuth } from "@context/auth.context";
import { useLoading } from "@context/loading.context";
import { useRouter } from "next/navigation";

const Logout = () => {
  const router = useRouter();
  const { dispatch } = useAuth();
  const { setLoading } = useLoading();

  useEffect(() => {
    const handleLogout = async () => {
      setLoading(true);
      try {
        localStorage.removeItem("sv-loggedin");
        localStorage.removeItem("sv-token");
        localStorage.removeItem("sv-user-data");
        localStorage.removeItem("sv-is-admin");
        dispatch({
          type: "INITIAL_STATE",
        });
        await router.push("/");
      } finally {
        setLoading(false);
      }
    };

    handleLogout();
  }, [dispatch, router, setLoading]);

  return <></>;
};

export default Logout;
