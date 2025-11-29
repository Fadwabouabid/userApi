import React, { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.error("Erreur lors du chargement des utilisateurs :", error);
      });
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>📋 Liste des Utilisateurs</h1>

      {listOfUser.length === 0 ? (
        <p>Chargement...</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {listOfUser.map((user) => (
            <li
              key={user.id}
              style={{
                margin: "10px auto",
                padding: "15px",
                width: "400px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                textAlign: "left",
              }}
            >
              <h3>{user.name}</h3>
              <p><strong>Email :</strong> {user.email}</p>
              <p><strong>Téléphone :</strong> {user.phone}</p>
              <p><strong>Ville :</strong> {user.address.city}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default UserList;
