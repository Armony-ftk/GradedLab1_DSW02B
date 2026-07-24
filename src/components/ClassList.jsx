import React from "react";
import ClassCard from "./ClassCard";

function ClassList({classes, bookClass}) {
  return (
    <section>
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
