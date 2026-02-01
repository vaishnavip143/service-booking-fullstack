import { TextField, Button, Container } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../features/authSlice";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isAuthenticated, loading, error } = useSelector(
    (state) => state.auth
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
const submit = async () => {
  try {
    const res = await dispatch(login({ email, password })).unwrap();

    if (res.userType === "PROVIDER") {
      navigate("/provider/dashboard", { replace: true });
    } else {
      navigate("/user/services", { replace: true });
    }
  } catch (err) {
    console.log("Login failed:", err);
  }
};


  return (
     <>
    <p style={{ marginTop: "10px" }}>
  Not registered?{" "}
  <Link to="/register">Register here</Link>
</p>
    <Container maxWidth="sm">
      <h2>Login</h2>
  
      <TextField
        label="Email"
        fullWidth
        margin="normal"
        onChange={(e) => setEmail(e.target.value)}
      />

      <TextField
        label="Password"
        type="password"
        fullWidth
        margin="normal"
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p style={{ color: "red" }}>{error.message || error}</p>}

      <Button
        variant="contained"
        fullWidth
        onClick={submit}
        disabled={loading}
        style={{ marginTop: "16px" }}
      >
        {loading ? "Logging in..." : "Login"}
      </Button>
    </Container>
      </>
  );
}
