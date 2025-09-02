import React, { useEffect, useState, useContext } from "react";
import "./Signup.css";
import Header from "../../components/Header/Header";
import InputField from "../../components/InputField/InputField";
import Button from "../../components/Button/Button";
import {
  validateName,
  validateUsername,
  validatePassword,
  validateConfirm,
  validateEmail,
  validatePhone,
} from "../../utils/validator";
import { useNavigate } from "react-router-dom";
import userContext from "../../context/userContext";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Signup = () => {
  const navigate = useNavigate();
  const { setAuthUser } = useContext(userContext);
  const [user, setUser] = useState({
    name: "",
    userName: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});

  const handleUserChange = (e) => {
    const key = e.target.name;
    const value = e.target.value;
    setUser((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const next = {
      name: validateName(user.name),
      userName: validateUsername(user.userName),
      email: validateEmail(user.email),
      phone: validatePhone(user.phone),
      password: validatePassword(user.password, user.userName),
      confirm: validateConfirm(user.confirm, user.password),
    };

    setErrors(next);

    const hasErrors = Object.values(next).some(Boolean);
    if (hasErrors) {
      toast.error("Please fix the highlighted errors"); // error toast
      return;
    }

    // Normalize and commit to auth context
    const cleaned = {
      name: user.name.trim(),
      userName: user.userName.trim(),
      email: user.email.trim().toLowerCase(),
      phone: user.phone.trim(),
      password: user.password,
    };

    setAuthUser(cleaned);

    toast.success("Account created successfully!"); // success toast
    setErrors({});
    setUser((prev) => ({ ...prev, confirm: "" }));

    // Redirect after a short delay
    setTimeout(() => navigate("/", { replace: true }), 1000);
  };

 
  return (
    <div className="signup-page">
      <Header>
        <p className="heading-description">Create new Account</p>
      </Header>

      <div className="signup-container">
        <form className="signup-form" noValidate>
          <InputField
            label="Name"
            name="name"
            value={user.name}
            onChange={handleUserChange}
            placeholder="e.g., John Doe"
            error={errors.name}
            autoComplete="name"
          />

          <InputField
            label="Username"
            name="userName"
            value={user.userName}
            onChange={handleUserChange}
            placeholder="your_username"
            error={errors.userName}
            autoComplete="username"
          />

          <InputField
            label="Email (Gmail only)"
            type="email"
            name="email"
            value={user.email}
            onChange={handleUserChange}
            placeholder="name@gmail.com"
            error={errors.email}
            autoComplete="email"
          />

          <InputField
            label="Phone (with country code)"
            name="phone"
            value={user.phone}
            onChange={handleUserChange}
            placeholder="+919876543210"
            error={errors.phone}
            autoComplete="tel"
          />

          <InputField
            label="Password"
            type="password"
            name="password"
            value={user.password}
            onChange={handleUserChange}
            placeholder="Create a strong password"
            error={errors.password}
            autoComplete="new-password"
          />

          <InputField
            label="Confirm password"
            type="password"
            name="confirm"
            value={user.confirm}
            onChange={handleUserChange}
            placeholder="Re-enter your password"
            error={errors.confirm}
            autoComplete="new-password"
          />
        </form>

        <Button
          title="Sign Up"
          className="sign-up-btn"
          type="Submit"
          onClick={handleSubmit}
        ></Button>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Signup;
