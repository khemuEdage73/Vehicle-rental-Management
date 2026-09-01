import mongoose, { Document } from "mongoose";
export interface Ivehicle extends Document {
    basicInfo: {
        brand: string;
        model: string;
        variant?: string;
        registrationNumber: string;
        vehicleType: "Bike" | "Scooter";
        manufacturingYear: number;
    };
    specifications: {
        engineCC?: number;
        fuelType?: "Petrol" | "Electric";
        transmission?: "Manual" | "Automatic";
        mileage?: number;
        seatingCapacity: number;
    };
    pricing: {
        pricePerDay: number;
        dailyKmLimit: number;
        extraKmCharge: number;
        lateReturnChargePerHour: number;
    };
    location: {
        city: string;
        address: string;
    };
    images: {
        url: string;
        publicId: string;
    }[];
    status: "Available" | "Booked" | "Rented" | "Maintainance" | "Inactive";
}
export declare const Vehicle: mongoose.Model<Ivehicle, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, Ivehicle, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<Ivehicle & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<Ivehicle, mongoose.Model<Ivehicle, any, any, any, any, any, Ivehicle>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Ivehicle, mongoose.Document<unknown, {}, Ivehicle, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<Ivehicle & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, {
    _id?: mongoose.SchemaDefinitionProperty<mongoose.Types.ObjectId, Ivehicle, mongoose.Document<unknown, {}, Ivehicle, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ivehicle & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    status?: mongoose.SchemaDefinitionProperty<"Available" | "Booked" | "Rented" | "Maintainance" | "Inactive", Ivehicle, mongoose.Document<unknown, {}, Ivehicle, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ivehicle & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    basicInfo?: mongoose.SchemaDefinitionProperty<{
        brand: string;
        model: string;
        variant?: string;
        registrationNumber: string;
        vehicleType: "Bike" | "Scooter";
        manufacturingYear: number;
    }, Ivehicle, mongoose.Document<unknown, {}, Ivehicle, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ivehicle & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    specifications?: mongoose.SchemaDefinitionProperty<{
        engineCC?: number;
        fuelType?: "Petrol" | "Electric";
        transmission?: "Manual" | "Automatic";
        mileage?: number;
        seatingCapacity: number;
    }, Ivehicle, mongoose.Document<unknown, {}, Ivehicle, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ivehicle & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    pricing?: mongoose.SchemaDefinitionProperty<{
        pricePerDay: number;
        dailyKmLimit: number;
        extraKmCharge: number;
        lateReturnChargePerHour: number;
    }, Ivehicle, mongoose.Document<unknown, {}, Ivehicle, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ivehicle & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    location?: mongoose.SchemaDefinitionProperty<{
        city: string;
        address: string;
    }, Ivehicle, mongoose.Document<unknown, {}, Ivehicle, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ivehicle & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    images?: mongoose.SchemaDefinitionProperty<{
        url: string;
        publicId: string;
    }[], Ivehicle, mongoose.Document<unknown, {}, Ivehicle, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Ivehicle & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
}, Ivehicle>, Ivehicle>;
//# sourceMappingURL=vehicle.model.d.ts.map