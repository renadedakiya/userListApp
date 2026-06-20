import React from "react";
import UserCard from "./UserCard";

function UserList({
  users,
  toggleStatus,
  removeUser,
}) {
  return (
    <div>
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          toggleStatus={toggleStatus}
          removeUser={removeUser}
        />
      ))}
    </div>
  );
}

export default UserList;