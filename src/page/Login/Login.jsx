import React, { useContext, useState } from "react";
import "./Login.css";
import Header from "../../components/Header/Header";
import InputField from "../../components/InputField/InputField";
import Button from "../../components/Button/Button";
import { Link, useNavigate } from "react-router-dom";
import userContext from "../../context/userContext";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // ensure this is imported once (e.g., here or in App)

const Login = () => {
  const navigate = useNavigate();
  const { authUser } = useContext(userContext);

  // use 'username' to match comparisons with authUser.userName
  const [data, setData] = useState({ username: "", password: "" });

  // field-level errors (object) + form-level error (string)
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");
    //validate if data is filled
    const next = {};
    if (!data.username) next.username = "Username is required";
    if (!data.password) next.password = "Password is required";
    setErrors(next);
    if (Object.keys(next).length) return;

    // ensure we have a registered user
    if (!authUser || !authUser.userName) {
      setFormError("No registered user found. Please sign up first.");
      toast.error("No registered user found. Please sign up first."); //error toast
      return;
    }
    const ok =
      data.username === authUser.userName &&
      data.password === authUser.password;

    if (!ok) {
      setFormError("Invalid username or password.");
      toast.error("Invalid username or password.");
      return;
    }

    toast.success("Logged in successfully!");  //success toast
    setData({ username: "", password: "" });
    navigate("/", { replace: true }); 
  };

  return (
    <div className="login-page">
      <Header>
        <div
          aria-roledescription="heading"
          aria-label="heading"
          className="heading-title"
        >
          Login
        </div>
        <p className="heading-description">Sign in to continue</p>
      </Header>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="login-input-container"
      >
        {formError && (
          <div className="form-error" role="alert">
            {formError}
          </div>
        )}

        <InputField
          label="Username"
          type="text"
          name="username"
          value={data.username}
          onChange={handleChange}
          error={errors.username}
          autoComplete="username"
/>

        <InputField
          label="Password"
          type="password"
          name="password"
          value={data.password}
          onChange={handleChange}
          placeholder="••••••••"
          error={errors.password}
          autoComplete="current-password"
        />

        <Button title="Sign in" type="submit" className="login-btn"/>
      </form>

      <div className="login-page-navigation-container">
        <span>Don't Have Account?</span>
        <span>
          <Link to="/signup">Signup</Link>
        </span>
      </div>

      <ToastContainer />
    </div>
  );
};

export default Login;
