import mongoose, {Document, Schema} from "mongoose";

export interface User extends Document{
  name:string;
  email: string;
  password: string;
  phone: string;
  role : "user" | "admin"
  status: "active" | "inactive";
  createdAt: Date;
  updatedAt:Date;
}

const userSchema = new Schema<User>(
    {
        name:{
            type: String,
            required: true,
            trim: true,
            minlength:2,
            maxlength: 50
        },
        email:{
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        password:{
            type: String,
            required: true, 
            minlength: 6,
            select: false,
        },
        phone:{
            type: String,
            required: true,
            unique : true,
            trim : true,

        },
        role:{
            type: String,
            enum:["user", "admin"],
            default:"user",
        },
        status:{
            type: String,
            enum:["active", "inactive"],
            default:"active"
        }
    },
    {
        timestamps: true,
    }
)

const User = mongoose.model<User>("User", userSchema);

export default User;