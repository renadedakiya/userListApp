import React, { useState } from "react";
import UserList from "./UserList";
import "./App.css";


function App() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Rena",
      email: "rena@gmail.com",
      active: true,
    },
    {
      id: 2,
      name: "Aditi",
      email: "aditi@gmail.com",
      active: false,
    },
    {
      id: 3,
      name: "Dharmi",
      email: "dharmi@gmail.com",
      active: true,
    },
  ]);
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [active, setActive] = useState(true);
const addUser = () => {
  if (!name.trim() || !email.trim()) {
    alert("Please fill all fields");
    return;
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    active,
  };

  setUsers([...users, newUser]);

  setName("");
  setEmail("");
  setActive(true);
};

  // Toggle User Status
  const toggleStatus = (id) => {
    setUsers(
      users.map((user) =>
        user.id === id
          ? { ...user, active: !user.active }
          : user
      )
    );
  };

  // Remove User
  const removeUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div className="app">
      <h1> Welcome to User List App</h1>
      <h2 className="title">User's List </h2>
      <table className="user-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                {user.active ? "Active" : "Inactive"}
              </td>
            </tr>
          ))}   
          
        </tbody>
      </table>
      <input
      className="input-name"
  type="text"
  placeholder="Enter Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

<input
  className="input-email"
  type="email"
  placeholder="Enter Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

<select
  className="input-active"
  value={active}
  onChange={(e) => setActive(e.target.value === "true")}
>
  <option value="true">Active</option>
  <option value="false">Inactive</option>
</select>
      <button onClick={addUser}>
  Add User
</button>

      

      {users.length === 0 ? (
        <h2 className="empty">
          No Users Available
        </h2>
      ) : (
        <UserList
          users={users}
          toggleStatus={toggleStatus}
          removeUser={removeUser}
        />
      )}
    </div>
  );
}

export default App;