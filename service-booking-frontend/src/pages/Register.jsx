import React, { useState } from "react";
import { Container, TextField, Button, Typography, MenuItem } from "@mui/material";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const navigate = useNavigate();

  // ✅ Initial state now matches backend enum
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    userType: "CUSTOMER", // must match backend enum
    businessName: "", // only for providers
    address: "",     // only for providers
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Prepare payload for backend
    const payload = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      userType: formData.userType, // must be CUSTOMER or PROVIDER
      businessName: formData.businessName, // only needed if PROVIDER
      address: formData.address,           // only needed if PROVIDER
    };

    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/register",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Register response:", response.data);

      alert("Registered successfully! Please login.");
      navigate("/login");
    } catch (err) {
      console.error(err);
      if (err.response) {
        setError(err.response.data || "Registration failed");
      } else {
        setError("Network error");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" style={{ marginTop: "40px" }}>
      <Typography variant="h5" align="center" gutterBottom>
        Register
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          label="Name"
          name="name"
          fullWidth
          margin="normal"
          onChange={handleChange}
          required
        />

        <TextField
          label="Email"
          name="email"
          fullWidth
          margin="normal"
          onChange={handleChange}
          required
        />

        <TextField
          label="Password"
          type="password"
          name="password"
          fullWidth
          margin="normal"
          onChange={handleChange}
          required
        />

        <TextField
          select
          label="Register as"
          name="userType"
          fullWidth
          margin="normal"
          value={formData.userType}
          onChange={handleChange}
        >
          <MenuItem value="CUSTOMER">User</MenuItem>
          <MenuItem value="PROVIDER">Service Provider</MenuItem>
        </TextField>

        {/* Show businessName and address only if PROVIDER */}
        {formData.userType === "PROVIDER" && (
          <>
            <TextField
              label="Business Name"
              name="businessName"
              fullWidth
              margin="normal"
              onChange={handleChange}
              required
            />
            <TextField
              label="Address"
              name="address"
              fullWidth
              margin="normal"
              onChange={handleChange}
              required
            />
          </>
        )}

        {error && <p style={{ color: "red" }}>{error}</p>}

        <Button
          type="submit"
          variant="contained"
          fullWidth
          style={{ marginTop: "20px" }}
          disabled={loading}
        >
          {loading ? "Registering..." : "Register"}
        </Button>
      </form>

      <Typography align="center" style={{ marginTop: "15px" }}>
        Already registered? <Link to="/login">Login here</Link>
      </Typography>
    </Container>
  );
}
