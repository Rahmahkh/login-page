import styles from "./InputField.module.css";

// Reusable input component used in Login and Register forms
export default function InputField({ label, formik, name, type = "text", placeholder }) {
  const hasError = formik.touched[name] && formik.errors[name];

  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <input
        className={`${styles.input} ${hasError ? styles.inputError : ""}`}
        type={type}
        name={name}
        placeholder={placeholder}
        value={formik.values[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      {hasError && <p className={styles.error}>{formik.errors[name]}</p>}
    </div>
  );
}
