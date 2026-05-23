import "./styles/Roles.css";
import { roleEntries } from "../data/roles";

const Roles = () => {
  return (
    <div className="roles-section section-container" id="roles">
      <h2 className="roles-heading">Roles</h2>
      <p className="roles-intro">
        Leadership positions and contributions to events and societies.
      </p>
      <ul className="roles-list">
        {roleEntries.map((role) => (
          <li className="roles-item" key={role.title}>
            <h3 className="roles-title">{role.title}</h3>
            <p className="roles-desc">{role.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Roles;
