import {
  useState,
  useEffect
} from "react";

export default function PartsInventory() {

  const [parts,setParts] =
    useState(() => {

      return (
        JSON.parse(
          localStorage.getItem(
            "parts"
          )
        ) || []
      );
    });

  const [name,setName] =
    useState("");

  const [qty,setQty] =
    useState("");

  useEffect(() => {

    localStorage.setItem(
      "parts",
      JSON.stringify(parts)
    );

  }, [parts]);

  const addPart = () => {

    setParts([
      ...parts,
      {
        id: Date.now(),
        name,
        qty
      }
    ]);
  };

  return (
    <div className="content">

      <h1>
        Parts Inventory
      </h1>

      <input
        placeholder="Part Name"
        onChange={(e)=>
          setName(
            e.target.value
          )
        }
      />

      <input
        placeholder="Quantity"
        onChange={(e)=>
          setQty(
            e.target.value
          )
        }
      />

      <button onClick={addPart}>
        Add Part
      </button>

      <br />
      <br />

      {
        parts.map(part => (

          <div
            key={part.id}
            className="card"
          >

            <h3>
              {part.name}
            </h3>

            <p>
              Qty: {part.qty}
            </p>

          </div>

        ))
      }

    </div>
  );
}