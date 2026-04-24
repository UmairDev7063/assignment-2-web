import { programs } from "../data/programs";
import { Link } from "react-router-dom";

const Programs = () => {
  return (
    <div className="container">
      <h2>Programs Offered</h2>

      {programs.map((prog) => (
        <div key={prog.id} className="card">
          <h3>{prog.name}</h3>
          <Link to={`/program/${prog.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
};

export default Programs;