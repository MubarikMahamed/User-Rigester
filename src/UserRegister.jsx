import { useState } from "react";

function UserRegister() {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [address, setAddress] = useState("");
  const [fee, setFee] = useState("");
  const [childrenCount, setChildrenCount] = useState(0);
  const [childrenNames, setChildrenNames] = useState([]);
  const [childrenDobs, setChildrenDobs] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  function handleChildrenCount(e) {
    let count = Number(e.target.value);
    setChildrenCount(count);

    let names = [];
    let dobs = [];
    for (let i = 0; i < count; i++) {
      names.push("");
      dobs.push("");
    }
    setChildrenNames(names);
    setChildrenDobs(dobs);
  }

  function handleChildName(index, value) {
    let newNames = [...childrenNames];
    newNames[index] = value;
    setChildrenNames(newNames);
  }

  function handleChildDob(index, value) {
    let newDobs = [...childrenDobs];
    newDobs[index] = value;
    setChildrenDobs(newDobs);
  }

  function handleSubmit() {
    setSubmitted(true);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Register</h2>

      <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <br /><br />

      <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
      <br /><br />

      <textarea placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
      <br /><br />

      <input type="text" placeholder="Fee" value={fee} onChange={(e) => setFee(e.target.value)} />
      <br /><br />

      <input type="number" placeholder="Children" value={childrenCount} onChange={handleChildrenCount} />
      <br /><br />

      {childrenNames.map((n, index) => (
        <div key={index}>
          <p>Child {index + 1}</p>
          <input
            type="text"
            placeholder="Name"
            value={childrenNames[index]}
            onChange={(e) => handleChildName(index, e.target.value)}
          />
          <br />
          <input
            type="date"
            value={childrenDobs[index]}
            onChange={(e) => handleChildDob(index, e.target.value)}
          />
          <br /><br />
        </div>
      ))}

      <button onClick={handleSubmit}>Submit</button>

      {submitted && (
        <div style={{ marginTop: "20px" }}>
          <h3>Display Info</h3>
          <p>Name: {name}</p>
          <p>DOB: {dob}</p>
          <p>Address: {address}</p>
          <p>Fee: {fee}</p>
          {childrenNames.map((n, i) => (
            <p key={i}>Child {i + 1}: {n} - {childrenDobs[i]}</p>
          ))}
        </div>
      )}
    </div>
  );
}

export default UserRegister;