"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { authQueryKeys } from "../hooks/usePermissions";
import { setUserInformation } from "../lib/redux/features/auth/authSlice";
import { useAppDispatch, useAppSelector } from "../lib/redux/hooks";
import { authService } from "../services/auth";
import { isLoggedIn } from "../services/auth.service";

/** Loads `GET /users/me` into the store while a session exists. */
export const UserFetcher = () => {
  const dispatch = useAppDispatch();
  // Login sets the id and logout clears it, so this re-renders and re-reads the cookies then.
  useAppSelector((state) => state.auth.userInformation.id);
  const hasSession = typeof window !== "undefined" && isLoggedIn();

  const { data, isSuccess } = useQuery({
    queryKey: authQueryKeys.me(),
    queryFn: authService.getProfile,
    enabled: hasSession,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  // If user data is available, set it in the store
  useEffect(() => {
    if (isSuccess && data) {
      dispatch(setUserInformation(data));
    }
  }, [isSuccess, data, dispatch]);

  return null;
};
