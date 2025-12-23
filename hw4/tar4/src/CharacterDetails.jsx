import {characters} from "./data";
import { useParams } from "react-router-dom";
export default function CharacterDetails(props) {
    const { id } = useParams();
    const character = characters.find(character => character.id === parseInt(id));

  if (!character) {
  return <div>דמות לא נמצאה</div>;
}

return (
  <div>
    <h2>{character.name}</h2>
    <p>role: {character.role}</p>
    <p style={{color: character.side === "Light" ? "blue" : "red"}}>side: {character.side}</p>
  </div>
);
}