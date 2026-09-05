import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { registerUser, loginUser, getMe, logoutUser } from "../../api/authApi";
import axios from "axios";
import { RegisterRequest, LoginRequest, User } from "../../types/auth.types";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  loading: boolean;
  error: string | null;
  initialized: boolean;
  registerSuccess: boolean;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  loading: false,
  initialized: false,
  error: null,
  registerSuccess: false,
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

//logout thunk

export const logout = createAsyncThunk<void, void, { rejectValue: string }>(
  "/auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await logoutUser();
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(
          error.response?.data?.message || "Logout failed",
        );
      }

      return rejectWithValue("Logout failed");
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

    setInitialized: (state) => {
  state.initialized = true;
},

    clearError: (state) => {
      state.error = null;
    },

    clearAuth: (state) => {
      state.user = null;
      state.accessToken = null;
      state.error = null;
      state.registerSuccess = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.registerSuccess = false;
      })

      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.registerSuccess = true;
      })

      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Registration failed";
        state.registerSuccess = false;
      })

      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
      })

      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
      })

      .addCase(fetchMe.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchMe.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })

      .addCase(fetchMe.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch user";
      })

      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.accessToken = null;
        state.error = null;
      })

      .addCase(logout.rejected, (state, action) => {
        state.user = null;
        state.accessToken = null;
        state.error = action.payload || "Logout failed";
      });
  },
});

export const { setAccessToken, clearAuth, clearError, setInitialized } = authSlice.actions;

export default authSlice.reducer;
