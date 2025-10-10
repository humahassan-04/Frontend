import React, { useState } from "react";
import "../App.css";
import {
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Typography,
  Box,
  InputAdornment,
  IconButton,
  CircularProgress,
  Alert,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useFormik } from "formik";
import { loginUser } from "../services/authService"; //Api function call for login 
//import { loginUser } from "../services/mockAuthService"; //Api function call for login test purpose
 //import { useNavigate } from "react-router-dom"; //may be used later for navigation after login/may be after defining the role
import { loginValidationSchema } from "./Validation/ValidationSchema"; // Import the schema

export default function Login() {
  //const navigate = useNavigate(); //may be used later for navigation after login/may be after defining the role
  const [showPassword, setShowPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  //  Formik setup
  const formik = useFormik({
    initialValues: {
      email: "",
      password: ""
    },
    validationSchema: loginValidationSchema,  //uses the login schema from ValidationSchema.js
    onSubmit: async (values, { setSubmitting, resetForm }) => {
       // Clear previous message and error if exists
      setSuccessMessage('');
      setErrorMessage(''); 
      console.log("Form submitted:", values);

      try {
        // Make POST request to login endpoint
        const data = await loginUser(values);// Call the loginUser (API) from authservice.js 

        console.log('Login successful:', data);
        setSuccessMessage('Login successful!');

        // Save token and user data locally
        if (data.token) {
          localStorage.setItem('token', data.token);
        }
        if (data.user) {
          localStorage.setItem('user', JSON.stringify(data.user));
        }

        // Redirect to dashboard
        //navigate('/dashboard'); //later on this functionality/routing will be changed

        resetForm(); // Clears all fields after submit
      } catch (error) {
        console.error('Login failed:', error);
        setErrorMessage(error.message);
      } finally {
        setSubmitting(false); // re-enable button after submission
      }
    },
  });

  const handleClickShowPassword = () => setShowPassword(!showPassword);
  const handleMouseDownPassword = (event) => event.preventDefault();

  return (
    <div className="login-container">
      <div className="main">
        <div className="Login-left">
          <h2>
            Login into <br /> your account
          </h2>
          <p>
            Enter your email and password <br /> to log in
          </p>
        </div>

        <div className="right">
          <Box
            component="form"
            onSubmit={formik.handleSubmit}
          >
            <Typography variant="h6" gutterBottom align="center">
              Log in
            </Typography>
            <Typography
              variant="body2"
              gutterBottom
              align="center"
              sx={{ mb: 3 }}
            >
              Enter your email and password to log in
            </Typography>

            {/* For Email */}
            <TextField
              id="email"
              name="email"
              label="Email"
              fullWidth
              variant="outlined"
              size="small"
              sx={{ mb: 3 }}
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
            />

            {/* For Password */}
            <TextField
              id="password"
              name="password"
              label="Password"
              fullWidth
              variant="outlined"
              size="small"
              type={showPassword ? "text" : "password"}
              sx={{ mb: 2 }}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* Submit Button with Spinner for login*/}
            <Button
              variant="contained"
              fullWidth
              type="submit"
              disabled={formik.isSubmitting} // disable while submitting
              sx={{ height: 40 }}
            >
              {formik.isSubmitting ? (
                <CircularProgress size={24} sx={{ color: "white" }} />
              ) : (
                "Log in" //text on the button
              )}
            </Button>

            {/* Success Message if the login success */}
            {successMessage && (
              <Alert severity="success" sx={{ mt: 2 }}>
                {successMessage}
              </Alert>
            )}

            {/* Error Message if the login not-success */}
            {errorMessage && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {errorMessage}
              </Alert>
            )}
          </Box>
        </div>
      </div>
    </div>
  );
}
//  Yup validation schema for defining the rules of validation 
// moved to a separate file for better organization and reusability
