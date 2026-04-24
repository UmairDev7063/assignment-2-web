import { useParams } from "react-router-dom";
import { programs } from "../data/programs";

const ProgramDetail = () => {
  const { id } = useParams();
  const program = programs.find((p) => p.id === parseInt(id));

  return (
    <div className="container">
      <h2>{program.name}</h2>
      <p><strong>Duration:</strong> {program.duration}</p>
      <p><strong>Eligibility:</strong> {program.eligibility}</p>

      <h4>Key Subjects:</h4>
      <ul>
        {program.subjects.map((sub, i) => (
          <li key={i}>{sub}</li>
        ))}
      </ul>
    </div>
  );
};

export default ProgramDetail;