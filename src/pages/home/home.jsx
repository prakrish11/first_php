const Home = () => {
  return (
    <div style={{padding: "2rem", fontFamily: "Arial, sans-serif"}}>
      <h1 style={{color: "#1976d2"}}>Aquarium Fishes</h1>
      <p>
        Welcome to your aquarium guide! Here you’ll find information about popular aquarium fishes, their care, and tips for a healthy tank.
      </p>
      <div style={{display: "flex", gap: "2rem", flexWrap: "wrap"}}>
        <div style={{border: "1px solid #ccc", borderRadius: "8px", padding: "1rem", width: "250px", background: "#f9f9f9"}}>
          <h2>Goldfish</h2>
          <p>
            Goldfish are hardy and easy to care for. They prefer cooler water and need plenty of space to swim.
          </p>
        </div>
        <div style={{border: "1px solid #ccc", borderRadius: "8px", padding: "1rem", width: "250px", background: "#f9f9f9"}}>
          <h2>Betta Fish</h2>
          <p>
            Betta fish are known for their vibrant colors and flowing fins. They thrive in warm water and should be kept alone.
          </p>
        </div>
        <div style={{border: "1px solid #ccc", borderRadius: "8px", padding: "1rem", width: "250px", background: "#f9f9f9"}}>
          <h2>Neon Tetra</h2>
          <p>
            Neon tetras are small, peaceful fish that do well in groups. They enjoy planted tanks and stable water conditions.
          </p>
        </div>
      </div>
      <footer style={{marginTop: "2rem", color: "#555"}}>
        <small>Learn more about aquarium care and fish species to keep your tank healthy and beautiful!</small>
      </footer>
    </div>
  );
};

export default Home;