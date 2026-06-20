import React from "react";

function UserCard({
  user,
  toggleStatus,
  removeUser,
}) {
  return (
    <div
      className={
        user.active
          ? "user-card active"
          : "user-card inactive"
      }
    >
      <h2 className="nameuser">{user.name}</h2>

      <p className="email">Email: {user.email}</p>

      <p className="status">
        Status:
        {user.active
          ? " Active"
          : " Inactive"}
      </p>

      <button
        onClick={() =>
          toggleStatus(user.id)
        }
      >
        Toggle Status
      </button>

      <button
        className="delete-btn"
        onClick={() =>
          removeUser(user.id)
        }
      >
        Remove User
      </button>
    </div>
  );
}

export default UserCard;