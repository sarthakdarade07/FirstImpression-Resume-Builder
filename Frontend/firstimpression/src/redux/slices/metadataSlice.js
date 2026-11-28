import { createSlice } from "@reduxjs/toolkit";
import { fetchEducationMetadata } from "../thunks/metadataThunks";

const initialState = {
  educationTypes: [],
  scoreTypes: [],
  loading: false,
  error: null,
};

const metadataSlice = createSlice({
  name: "metadata",
  initialState,
  reducers: {
    setEducationTypes: (state, action) => {
      state.educationTypes = action.payload;
    },
    setScoreTypes: (state, action) => {
      state.scoreTypes = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEducationMetadata.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEducationMetadata.fulfilled, (state, action) => {
        state.loading = false;
        if (
          action.payload?.educationTypes &&
          action.payload.educationTypes.length > 0
        ) {
          state.educationTypes = action.payload.educationTypes;
        }
        if (
          action.payload?.scoreTypes &&
          action.payload.scoreTypes.length > 0
        ) {
          state.scoreTypes = action.payload.scoreTypes;
        }
      })
      .addCase(fetchEducationMetadata.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setEducationTypes, setScoreTypes } = metadataSlice.actions;
export default metadataSlice.reducer;
