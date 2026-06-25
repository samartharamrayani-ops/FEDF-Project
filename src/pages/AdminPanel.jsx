import {
  useState,
  useEffect
} from "react";

export default function AdminPanel() {

  const [users,setUsers] =
    useState(() => {

      return (
        JSON.parse(
          localStorage.getItem(
            "users"
          )
        ) || []
      );
    });

  const [name,setName] =
    useState("");

  const [role,setRole] =
    useState("Technician");

  useEffect(() => {

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

  }, [users]);

  const addUser = () => {

    setUsers([
      ...users,
      {
        id: Date.now(),
        name,
        role
      }
    ]);

    setName("");
  };

  const removeUser = (id) => {

    setUsers(
      users.filter(
        user =>
          user.id !== id
      )
    );
  };

  return (
    <div className="content">

      <h1>
        Admin Panel
      </h1>

      <input
        placeholder="User Name"
        value={name}
        onChange={(e)=>
          setName(
            e.target.value
          )
        }
      />

      <select
        value={role}
        onChange={(e)=>
          setRole(
            e.target.value
          )
        }
      >
        <option>
          Admin
        </option>

        <option>
          Supervisor
        </option>

        <option>
          Technician
        </option>
      </select>

      <button
        onClick={addUser}
      >
        Add User
      </button>

      <br /><br />

      {
        users.map(user => (

          <div
            className="card"
            key={user.id}
          >

            <h3>
              {user.name}
            </h3>

            <p>
              {user.role}
            </p>

            <button
              onClick={() =>
                removeUser(
                  user.id
                )
              }
            >
              Delete
            </button>

          </div>

        ))
      }

    </div>
  );
}