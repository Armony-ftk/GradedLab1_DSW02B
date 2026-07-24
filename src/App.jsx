//Importing modules and components
import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ClassList from "./components/ClassList";
import classes from "./classes"; //imports the array of objects


function App() {
  const [classeList, setClasseList] = useState(classes);//contains the array of objects

  useEffect(() => console.log("Class bookings updated."), [classeList]);

  //Function helper for book button
  function bookClass(id) {
    const newClasses = classeList.map((theClass) => {
      if (theClass.id === id && theClass.slots > 0) {
        return { ...theClass, slots: theClass.slots - 1 };
      }
      return theClass;
    });
    setClasseList(newClasses);
  }

  return (
    <>
      <Header />

      <main>
        <ClassList classes={classeList} bookClass={bookClass} />
      </main>

      <Footer />
    </>
  );
}

export default App;
