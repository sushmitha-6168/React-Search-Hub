import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch data
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Error fetching data");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Debounce effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchParams({ query: text });
    }, 500);

    return () => clearTimeout(timer);
  }, [text]);

  const query = searchParams.get("query") || "";

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(query.toLowerCase()),
  );

  if (loading) return <h1>Loading...</h1>;
  if (error) return <h1>{error}</h1>;

  return (
    <div>
      <h1>Search Users</h1>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search..."
      />

      {filteredUsers.map((user) => (
        <p
          key={user.id}
          onClick={() => navigate(`/user/${user.id}`)}
          style={{ cursor: "pointer" }}
        >
          {user.name}
        </p>
      ))}
    </div>
  );
}

export default Search;
