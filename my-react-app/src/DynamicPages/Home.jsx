import { Link } from "react-router-dom";
import users from "../DynamicData/Users";

const Home = () => {
  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      {users.map((user) => (
        <div
          key={user.username}
          style={{
            border: "1px solid #ccc",
            padding: "20px",
            width: "200px",
            borderRadius: "8px",
          }}
        >
          <h3>{user.name}</h3>
          <p>{user.role}</p>

          {/* Dynamic Routing */}
          <Link to={`/profile/${user.username}`}>View Profile</Link>
        </div>
      ))}
    </div>
  );
};

export default Home;

