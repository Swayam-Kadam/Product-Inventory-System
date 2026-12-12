import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { axiosReact } from "@/services/api";
import Cookies, { cookieKeys } from "@/services/cookies";
import { LOGIN, ME, REGISTER } from "@/services/url";
import { getErrorMessage } from "@/utils";

const savedUser = (() => {
  try {
    const raw = Cookies.get(cookieKeys.USER);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
})();

export const loginUser = createAsyncThunk(
  "login/loginUser",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await axiosReact.post(LOGIN, payload);
      return data.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Login failed"));
    }
  }
);

export const registerUser = createAsyncThunk(
  "login/registerUser",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await axiosReact.post(REGISTER, payload);
      return data.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Registration failed"));
    }
  }
);

export const fetchMe = createAsyncThunk(
  "login/fetchMe",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosReact.get(ME);
      return data.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

const persistAuth = (accessToken, user) => {
  if (accessToken) Cookies.set(cookieKeys.TOKEN, accessToken);
  if (user) Cookies.set(cookieKeys.USER, JSON.stringify(user));
};

const loginSlice = createSlice({
  name: "login",
  initialState: {
    user: savedUser,
    token: Cookies.get(cookieKeys.TOKEN) || null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
      Cookies.clear();
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.accessToken;
        state.user = action.payload.user;
        persistAuth(action.payload.accessToken, action.payload.user);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.accessToken;
        state.user = action.payload.user;
        persistAuth(action.payload.accessToken, action.payload.user);
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.user = action.payload;
        Cookies.set(cookieKeys.USER, JSON.stringify(action.payload));
      });
  },
});

export const { logout, clearAuthError } = loginSlice.actions;
export default loginSlice.reducer;
