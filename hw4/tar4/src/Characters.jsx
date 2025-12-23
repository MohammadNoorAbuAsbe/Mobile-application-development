import {characters} from "./data";
import { Link } from "react-router-dom";
export default function Characters() {

  return (
    <div>
      <ul>{characters.map(character =>
          <li key={character.id}><Link to={`/characters/${character.id}`}>{character.name}</Link></li>
          )}
        </ul>
    </div>
  );
}