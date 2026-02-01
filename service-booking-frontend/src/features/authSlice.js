import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { loginService, registerService } from "./api/authService";

// get token from localStorage if user already logged in
const token = localStorage.getItem("token");

// ------------- LOGIN THUNK -------------
export const login = createAsyncThunk(
  "auth/login",
  async (data, thunkAPI) => {
    try {
      return await loginService(data); // call backend
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

// ------------- REGISTER THUNK -------------
export const register = createAsyncThunk(
  "auth/register",
  async (data, thunkAPI) => {
    try {
      const response = await registerService(data);
      return response; // get message like "User registered successfully"
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }

);

// ------------- SLICE -------------
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: token || null,
    isAuthenticated: !!token,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    // ---------------- LOGIN CASES ----------------
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = action.payload.token;
        state.user = {
          name: action.payload.name,
          email: action.payload.email,
          userType: action.payload.userType,
        };
        localStorage.setItem("token", action.payload.token);
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
      })

      // ---------------- REGISTER CASES ----------------
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        // after register, user is not logged in automatically
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Registration failed";
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
