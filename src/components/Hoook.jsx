import React, { useState } from 'react'

const Hoook = () => {
  const [emp, setEmp] = useState([
    { eid: 30634, ename: "Charitha", esal: 1000 },
    { eid: 30652, ename: "Chaitanya", esal: 2000 },
    { eid: 30660, ename: "Ganga", esal: 3000 },
    { eid: 32493, ename: "Isha", esal: 4000 },
    { eid: 32691, ename: "Sneha", esal: 5000 }
  ]);

  const addsomething = () => {
    const eid = prompt("Add an eid:");
    const ename = prompt("Add a ename:");
    const esal = prompt("Add the esal:");

    if (!eid || !ename || !esal) {
      alert("All fields must be entered");
      return;
    }

    const adddedinfo = {
      eid: parseInt(eid),
      ename,
      esal: parseInt(esal)
    };
    setEmp([...emp, adddedinfo]);
  };

  const deletesomething = () => {
    if (emp.length === 0) {
      alert("No employees to delete!");
      return;
    }
    const newinfo = [...emp];
    newinfo.pop();
    setEmp(newinfo);
  };

  return (
    <div>
      <table border={1} cellPadding={10} cellSpacing={10}>
        <thead>
          <tr>
            <th>EId</th>
            <th>EName</th>
            <th>ESal</th>
          </tr>
        </thead>
        <tbody>
          {emp.map((element, index) => (
            <tr key={element.eid + '-' + index}>
              <td>{element.eid}</td>
              <td>{element.ename}</td>
              <td>{element.esal}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <br />
      <button onClick={addsomething}>Add</button>&emsp;&emsp;
      <button onClick={deletesomething}>Delete</button>
    </div>
  );
};

export default Hoook;
