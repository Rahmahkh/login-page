import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import InputField from "../../components/UI/InputField";
import styles from "./Auth.module.css";

// Yup validation schema for register
const registerSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email address").required("Email is required"),
  password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords do not match")
    .required("Please confirm your password"),
});

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const formik = useFormik({
    initialValues: { name: "", email: "", password: "", confirmPassword: "" },
    validationSchema: registerSchema,
    onSubmit: (values) => {
      setServerError("");
      try {
        register(values.name, values.email, values.password);
        navigate("/");
      } catch (err) {
        setServerError(err.message);
      }
    },
  });

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h2 className={styles.title}>Create Account</h2>
        <p className={styles.subtitle}>Join us today</p>

        <form onSubmit={formik.handleSubmit} className={styles.form} noValidate>
          <InputField label="Name" name="name" placeholder="John Doe" formik={formik} />
          <InputField label="Email" name="email" type="email" placeholder="you@example.com" formik={formik} />
          <InputField label="Password" name="password" type="password" placeholder="••••••••" formik={formik} />
          <InputField label="Confirm Password" name="confirmPassword" type="password" placeholder="••••••••" formik={formik} />

          {serverError && <p className={styles.serverError}>{serverError}</p>}

          <button type="submit" className={styles.btn} disabled={formik.isSubmitting}>
            Register
          </button>
        </form>

        <p className={styles.switchText}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
