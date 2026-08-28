import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { registerUser, loginUser, getMe } from "../../api/authApi";
import axios from "axios";
import { RegisterRequest, LoginRequest, User } from "../../types/auth.types";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  loading: boolean;
  error: string | null;
  success: boolean;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  loading: false,
  error: null,
  success: false,
};

export const register = createAsyncThunk<
  User,
  RegisterRequest,
  { rejectValue: string }
>("/auth/register", async (data, { rejectWithValue }) => {
  try {
    const response = await registerUser(data);
    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(
        error.response?.data?.message || "Registration failed",
      );
    }

    return rejectWithValue("Registration failed");
  }
});

//login thunk
export const login = createAsyncThunk<
  {
    user: User;
    accessToken: string;
  },
  LoginRequest,
  { rejectValue: string }
>("/auth/login", async (data, { rejectWithValue }) => {
  try {
    const response = await loginUser(data);

    return response.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(error.response?.data?.message || "Login failed");
    }
    return rejectWithValue("Login failed");
  }
});

//getMe thunk
export const fetchMe = createAsyncThunk<User, void, { rejectValue: string }>(
  "/auth/getMe",
  async (_, { rejectWithValue }) => {
    try {
      const user = await getMe();
      return user;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(
          error.response?.data?.message || "Failed to fetch user",
        );
      }

      return rejectWithValue("Failed to fetch user");
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAccessToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
    },

    clearAuth: (state) => {
      state.user = null;
      state.accessToken = null;
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })

      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.success = true;
      })

      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Registration failed";
        state.success = false;
      })

      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })

      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.success = true;
      })

      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
        state.success = false;
      })

      .addCase(fetchMe.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchMe.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.success = true;
      })

      .addCase(fetchMe.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch user";
        state.success = false;
      });
  },
});

export const { setAccessToken, clearAuth } = authSlice.actions;

export default authSlice.reducer;
