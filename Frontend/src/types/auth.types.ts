import "axios";

declare module "axios" {
  export interface InternalAxiosRequestConfig {
    _retry?: boolean;
  }
}



export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  phone: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  status: string;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  data: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    accessToken: string;
  };
}

// Why are we creating these types?

// Our backend registration API expects:

// {
//   "name": "John",
//   "email": "john@gmail.com",
//   "password": "123456",
//   "phone": "9876543210"
// }

// So this:

// export interface RegisterRequest {
//   name: string;
//   email: string;
//   password: string;
//   phone: string;
// }

// ensures TypeScript knows exactly what we're sending.

// The backend returns the created user, so we define:

// export interface User {
//   id: string;
//   name: string;
//   email: string;
//   phone: string;
//   role: string;
//   status: string;
// }

// And finally:

// export interface RegisterResponse {
//   success: boolean;
//   message: string;
//   data: User;
// }

// represents the complete response:

// RegisterResponse
// ├── success
// ├── message
// └── data
//     └── User
// One important point

// We do not include password in User.

// The password is sent during registration, but the backend should never return the hashed password to the frontend.