import { useEffect } from "react";
import { useDispatch } from "react-redux";

import type { AppDispatch } from "../../redux/store";
import {
  fetchMe,
  setAccessToken,
  setInitialized,
} from "../../redux/slices/authSlice";

import { refreshAccessToken } from "../../api/authApi";

const AuthInitializer = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const newAccessToken = await refreshAccessToken();

        dispatch(setAccessToken(newAccessToken));

        await dispatch(fetchMe()).unwrap();
      } catch (error) {
        console.log("User is not authenticated", error);
      } finally {
        dispatch(setInitialized());
      }
    };

    initializeAuth();
  }, [dispatch]);

  return null;
};

export default AuthInitializer;