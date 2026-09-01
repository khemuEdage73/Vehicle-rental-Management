import api from "./axios";
import { Vehicle } from "../types/vehicle.types";


export const getVehicles = async():Promise<Vehicle[]>=>{
    const response = await api.get("/vehicles/fetchVehicles");
    return response.data.data
}