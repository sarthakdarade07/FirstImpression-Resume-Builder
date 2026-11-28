import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../apis/axios";

export const fetchEducationMetadata = createAsyncThunk(
  "metadata/fetchEducationMetadata",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/api/profile/education-metadata");
      return response.data;
    } catch (err) {
      // Fallback: try individual endpoints
      try {
        const [eduRes, scoreRes] = await Promise.all([
          api.get("/api/profile/education-types"),
          api.get("/api/profile/score-types"),
        ]);
        return {
          educationTypes: eduRes.data,
          scoreTypes: scoreRes.data,
        };
      } catch (innerErr) {
        return rejectWithValue(
          innerErr.response?.data?.message ||
            err.response?.data?.message ||
            err.message
        );
      }
    }
  },
  {
    condition: (arg, { getState }) => {
      if (arg?.forceRefresh) return true;
      const { metadata } = getState();
      // In-flight guard: don't send another request if one is already loading
      if (metadata?.loading) return false;
      if (
        metadata?.educationTypes?.length > 0 &&
        metadata?.scoreTypes?.length > 0
      ) {
        return false; // Already cached in Redux - skip network call!
      }
      return true;
    },
  }
);
