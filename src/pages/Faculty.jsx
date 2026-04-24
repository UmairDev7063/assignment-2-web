import { faculty } from "../data/faculty";

const Faculty = () => {
  return (
    <div className="container">
      <h2>Faculty Members</h2>

      {faculty.map((f, index) => (
        <div className="card" key={index}>
          <img src={f.image} alt={f.name} />
          <h3>{f.name}</h3>
          <p>{f.designation}</p>
          <p><strong>Expertise:</strong> {f.expertise}</p>
        </div>
      ))}
    </div>
  );
};

export default Faculty;