import styles from "./contact.module.css";

export default function ContactPage() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Get in Touch</h1>

      <p className={styles.text}>
        Have a question, a project in mind, or just want to say hello?
        <br />
        Feel free to reach out — I’d love to hear from you!
      </p>

      <div className={styles.contactInfo}>
        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:abdelrahmanmekkawy308@gmail.com">
            abdelrahmanmekkawy308@gmail.com
          </a>
        </p>

        <p>
          <strong>LinkedIn:</strong>{" "}
          <a
            href="https://www.linkedin.com/in/abdelrahman-mekkawy-1b559332a/"
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin.com/in/abdelrahman-mekkawy
          </a>
        </p>

        <p>
          <strong>GitHub:</strong>{" "}
          <a
            href="https://github.com/abdelrahman-mekkawy"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/abdelrahman-mekkawy
          </a>
        </p>
      </div>
    </main>
  );
}
