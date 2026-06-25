import {
  useState,
  useEffect
} from "react";

export default function TechnicianAssignment() {

  const [assignments,
         setAssignments] =
    useState(() => {

      return (
        JSON.parse(
          localStorage.getItem(
            "assignments"
          )
        ) || []
      );
    });

  const [name,setName] =
    useState("");

  const [task,setTask] =
    useState("");

  useEffect(() => {

    localStorage.setItem(
      "assignments",
      JSON.stringify(
        assignments
      )
    );

  }, [assignments]);

  const assign = () => {

    setAssignments([
      ...assignments,
      {
        id: Date.now(),
        name,
        task
      }
    ]);
  };

  return (
    <div className="content">

      <h1>
        Technician Assignment
      </h1>

      <input
        placeholder="Technician"
        onChange={(e)=>
          setName(
            e.target.value
          )
        }
      />

      <input
        placeholder="Task"
        onChange={(e)=>
          setTask(
            e.target.value
          )
        }
      />

      <button onClick={assign}>
        Assign
      </button>

      <br />
      <br />

      {
        assignments.map(a => (

          <div
            className="card"
            key={a.id}
          >

            <h3>{a.name}</h3>

            <p>{a.task}</p>

          </div>

        ))
      }

    </div>
  );
}