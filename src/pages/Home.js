import profile from "../profile.jpg";

function Home() {
  return (
    <div>
      <h1>Rachamallu Laasya Reddy</h1>

      <img src={profile} alt="Profile" width="150" />

      <h2>About Me</h2>
      <p>
        I am a B.Tech Computer Science student interested in Machine Learning,
        Data Structures, and problem solving.
      </p>

      <h2>Research Interests</h2>
      <p>Machine Learning, AI, Data Science</p>

      <h2>Personal Details</h2>
      <p>Email: laasyareddy1212@gmail.com</p>
      <p>College Email: se23ucse149@mahindrauniversity.edu.in</p>

      <h2>Skills</h2>
      <p>C, C++, Python</p>
    </div>
  );
}

export default Home;