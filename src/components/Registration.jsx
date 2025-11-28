import React from "react";
import { TextField, Button, Container, Typography, Box } from "@mui/material";

const Registration = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted!");
  };

  return (
    <Container maxWidth="sm">
      <Box 
        sx={{ 
          mt: 5, 
          p: 3, 
          boxShadow: 3, 
          borderRadius: 2, 
          backgroundColor: "#f9f9f9" 
        }}
      >
        <Typography variant="h4" gutterBottom align="center">
          Registration
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField 
            fullWidth 
            label="Full Name" 
            variant="outlined" 
            margin="normal" 
            required 
          />
          <TextField 
            fullWidth 
            label="Email" 
            type="email" 
            variant="outlined" 
            margin="normal" 
            required 
          />
          <TextField 
            fullWidth 
            label="Password" 
            type="password" 
            variant="outlined" 
            margin="normal" 
            required 
          />
          <TextField 
            fullWidth 
            label="Confirm Password" 
            type="password" 
            variant="outlined" 
            margin="normal" 
            required 
          />
          <Button 
            fullWidth 
            type="submit" 
            variant="contained" 
            color="primary" 
            sx={{ mt: 2 }}
          >
            Register
          </Button>
        </form>
      </Box>
    </Container>
  );
};

export default Registration;
