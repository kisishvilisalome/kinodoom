import styles from "./page.module.css";

const features = [
  {
    title: "Browse",
    text: "Explore movies and TV shows, from new releases to all-time classics.",
  },
  {
    title: "Compare",
    text: "IMDb, Rotten Tomatoes and community ratings, side by side.",
  },
  {
    title: "Manage",
    text: "Add, edit and delete titles from the Manage page.",
  },
];

const About = () => {
  return (
    <main className={styles.mainCont}>
      <h1 className={styles.title}>About Kinodoom</h1>
      <p className={styles.intro}>
        Kinodoom is a movie and TV ratings hub built with Next.js and React as
        a final project for the course, themed around the release of Avengers:
        Doomsday.
      </p>
      <div className={styles.featuresGrid}>
        {features.map((feature) => (
          <div key={feature.title} className={styles.featureCard}>
            <span className={styles.icon}>{feature.icon}</span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </div>
        ))}
      </div>
    </main>
  );
};

export default About;