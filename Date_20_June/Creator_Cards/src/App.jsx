import React from "react";
import "./App.css";
import SingleCard from "./Components/CreatorCard/SingleCard";
import Creators from "./CreatorData/Creators";

console.log(Creators);
const App = () => {
  return (
     <div className="cardContainer">
       {Creators.map((item) => (
      
      // <SingleCard data={item}/>
      // console.log(item)
      <SingleCard data={item} key={item.id} />
      ))}
    </div>
  );
};

export default App;
