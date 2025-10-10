// Easily use the schemas for other forms (e.g., registration, profile update) here as needed.
// This keeps your validation logic organized and reusable across different components.
//The fields i need for any specific form can be picked from the base schema using Yup's pick method.
import * as Yup from "yup";
// The single, Validation schema with all fields for login and create account
const baseUserSchema = Yup.object({
  name: Yup.string()
    .min(2, "Name is too short") //later use
    .max(50, "Name is too long")
    .required("Name is required"),
  email: Yup.string()
    .email("Enter a valid email")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string() //later use
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Confirm password is required"),
  phone: Yup.string()
    .matches(/^\d{10}$/, "Phone number must be 10 digits") //later use
    .required("Phone number is required"),
});

// Export the login-specific schema by picking from the base schema which is the need of the hour
export const loginValidationSchema = baseUserSchema.pick(['email', 'password']);

// Export the base schema itself for reuse in other files like registration or profile update forms as needed
export default baseUserSchema;
