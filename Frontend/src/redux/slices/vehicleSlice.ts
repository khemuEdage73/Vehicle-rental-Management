import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getActiveVehicles } from "../../api/vehicle.api";
import { Vehicle } from "../../types/vehicle.types";

interface VehicleState{
    vehicles: Vehicle[];
    loading: boolean;
    error: string | null;
}

const initialState: VehicleState ={
    vehicles: [],
    loading: false,
    error: null,
}

export const fetchVehicles = createAsyncThunk<Vehicle[], void, {rejectValue:string}>
("/vehicles/fetchVehicles", async(_, {rejectWithValue})=>{
    try {
        const vehicles = await getActiveVehicles();

        return vehicles;
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch vehicles"
      );
    }

    return rejectWithValue("Failed to fetch vehicles");
  }
    
})


const vehicleSlice = createSlice({
    name: "vehicle",
    initialState,
    reducers:{
        clearVehicleError: (state) =>{
            state.error = null
        },
    },
    extraReducers: (builder) =>{
        builder
        .addCase(fetchVehicles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

       .addCase(fetchVehicles.fulfilled, (state, action) => {
        state.loading = false;
        state.vehicles = action.payload;
      })

      .addCase(fetchVehicles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch vehicles";
      });
    }
})

export const { clearVehicleError } = vehicleSlice.actions;
export default vehicleSlice.reducer;




// createAsyncThunk<Vehicle[], void, { rejectValue: string }>
// rejectWithValue("Failed to fetch vehicles")
// They are related, but they do different jobs

// rejectValue : tells TypeScript:"If this async thunk fails using rejectWithValue, the rejected action's payload will be a string."


// rejectWithValue : is an actual function provided by createAsyncThunk.
// "The API request failed. Don't just throw the error. I want to send this specific value to my rejected reducer."