import styles from "./projects.module.css";

export default function ProjectsPage() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>My Projects</h1>

      <p className={styles.subtitle}>
        A selection of projects that showcase my skills in front-end development
        and UI design.
      </p>

      <div className={styles.projectsGrid}>
        {/* Project 1 */}
        <div className={styles.card}>
          <h2>Portfolio Website</h2>
          <p>
            Personal portfolio built using Next.js to showcase my skills,
            projects, and contact information.
          </p>
          <span>Next.js · TypeScript · CSS</span>
          <div className={styles.links}>
            <a href="#" target="_blank">Live Demo</a>
            <a href="#" target="_blank">GitHub</a>
          </div>
        </div>

        {/* Project 2 */}
        <div className={styles.card}>
          <h2>Dashboard UI</h2>
          <p>
            Responsive dashboard interface with clean layout and modern design.
          </p>
          <span>React · CSS · Responsive Design</span>
          <div className={styles.links}>
            <a href="#" target="_blank">Live Demo</a>
            <a href="#" target="_blank">GitHub</a>
          </div>
        </div>

        {/* Project 3 */}
        <div className={styles.card}>
          <h2>To-Do App</h2>
          <p>
            Simple task management app with user-friendly UI and smooth
            interactions.
          </p>
          <span>JavaScript · HTML · CSS</span>
          <div className={styles.links}>
            <a href="#" target="_blank">Live Demo</a>
            <a href="#" target="_blank">GitHub</a>
          </div>
        </div>
      </div>
    </main>
  );
}
