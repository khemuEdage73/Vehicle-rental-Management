import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { RootState, AppDispatch } from "../../redux/store";
import {
  fetchMe,
  setAccessToken,
} from "../../redux/slices/authSlice";

import { refreshAccessToken } from "../../api/authApi";

const AuthInitializer = () => {
  const dispatch = useDispatch<AppDispatch>();

  const accessToken = useSelector(
    (state: RootState) => state.auth.accessToken
  );

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        if (!accessToken) {
          const newAccessToken = await refreshAccessToken();

          dispatch(setAccessToken(newAccessToken));
        }

        await dispatch(fetchMe()).unwrap();
      } catch (error) {
        console.log("User is not authenticated", error);
      }
    };

    initializeAuth();
  }, [dispatch, accessToken]);

  return null;
};

export default AuthInitializer;