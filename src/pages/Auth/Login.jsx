import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import InputField from "../../components/UI/InputField";
import styles from "./Auth.module.css";

// Yup validation schema for login
const loginSchema = Yup.object({
  email: Yup.string().email("Invalid email address").required("Email is required"),
  password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
});

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: loginSchema,
    onSubmit: (values) => {
      setServerError("");
      try {
        login(values.email, values.password);
        navigate("/");
      } catch (err) {
        setServerError(err.message);
      }
    },
  });

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h2 className={styles.title}>Welcome Back</h2>
        <p className={styles.subtitle}>Sign in to your account</p>

        <form onSubmit={formik.handleSubmit} className={styles.form} noValidate>
          <InputField label="Email" name="email" type="email" placeholder="you@example.com" formik={formik} />
          <InputField label="Password" name="password" type="password" placeholder="••••••••" formik={formik} />

          {serverError && <p className={styles.serverError}>{serverError}</p>}

          <button type="submit" className={styles.btn} disabled={formik.isSubmitting}>
            Login
          </button>
        </form>

        <p className={styles.switchText}>
          Don&apos;t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}
