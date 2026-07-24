import React from "react";
import ClassCard from "./ClassCard";

function ClassList({ classes, bookClass }) {
  const listStyles = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
    gap: "20px",
    width: "100%",
    marginTop: "20px",
  };
  return (
    <section style={listStyles}>
      {classes.map((theClass) => {
        return (
          <ClassCard
            key={theClass.id}
            id={theClass.id}
            name={theClass.name}
            trainer={theClass.trainer}
            slots={theClass.slots}
            bookClass={() => bookClass(theClass.id)}
          />
        );
      })}
    </section>
  );
}

export default ClassList;
