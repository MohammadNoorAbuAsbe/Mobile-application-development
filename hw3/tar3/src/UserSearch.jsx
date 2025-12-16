import { use, useEffect, useState } from "react";

export default function UserSearch() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(data => {
      setUsers(data);
      setLoading(false);
    })
    .catch(error => {
      console.error('Error:', error);
      setLoading(false);
    });
}, []);

  return (
    <div>
      {loading && <div>...טוען נתונים</div>}
      {!loading &&  
        <ul>{users.filter(user => user.name.toLowerCase().includes(search.toLowerCase())).map(user =>
          <li key={user.id}>{user.name}</li>
          )}
        </ul>}
      <input
        type="text"
        value={search}
        onChange={e => setSearch(e.target.value)}>
        </input>
    </div>
  );
}
