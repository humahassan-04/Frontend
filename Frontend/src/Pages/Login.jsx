import React, { useState } from "react";
import "../App.css";
import { TextField, Button, Checkbox, FormControlLabel, Link, Typography, Box, InputAdornment, IconButton } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({ email: '', password: '' });

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  }
  
  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = { email: '', password: '' };
    if (!formData.email) {
      newErrors.email = 'Email is required';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    setErrors(newErrors);
    if (!newErrors.email && !newErrors.password) {
      // Proceed with login logic
      console.log('Form submitted:', formData);
    }
  };

  return (
    <>
      <div className="login-container">
        <div className="main">
          <div className="Login-left">
            <h2>Login into <br /> your account</h2>
            <p>Enter your email and password <br /> to logged in</p>
          </div>
          <div className="right">
            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{
                backgroundColor: 'white',
                padding: 4,
                borderRadius: 2,
                boxShadow: 3,
                maxWidth: 400,
                margin: 'auto',
                color: 'black',
              }}
              noValidate
              autoComplete="off"
            >
              <Typography variant="h6" gutterBottom align="center">
                Log in
              </Typography>
              <Typography variant="body2" gutterBottom align="center" sx={{ mb: 3 }}>
                Enter your email and password to logged in
              </Typography>
              <Typography variant="subtitle1" sx={{ mb: 1 }}>
                Enter Email
              </Typography>

              {/* inputFeild with text type */}
              <TextField
                id = "email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
                required
                fullWidth
                placeholder="Enter your email....."
                variant="outlined"
                size="small"
                sx={{ mb: 3 }}
              />

              <Typography variant="subtitle1" sx={{ mb: 1 }}>
                Enter Password
              </Typography>
              <TextField
               id = "password"
               name="password"
               value={formData.password}
               onChange={handleChange}
               error={!!errors.password}
               helperText={errors.password}
               required
                fullWidth
                placeholder="Enter your password....."
                variant="outlined"
                size="small"
                type={showPassword ? 'text' : 'password'}
                sx={{ mb: 1 }}
                InputProps={{
                  endAdornment: (
                    // use for icons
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
              <FormControlLabel
                control={<Checkbox size="small" />}
                label="Remember me"
                sx={{ mb: 3 }}
              />
              <Button variant="contained" fullWidth type="submit">
                Log in
              </Button>

            </Box>
          </div>
        </div>
      </div>
    </>
  );
}
