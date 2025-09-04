import React, { useContext } from "react";
import ListItem from "./ListItem";
import TransContext from "../context/TransContext";

const ListGroup = () => {

  const {trans} =useContext(TransContext)
  return (
    <ul className="mt-8">
      {trans.map((trans) => {
        return (
          <ListItem
            key={trans.id}
            trans={trans}
          />
        );
      })}
    </ul>
  );
};

export default ListGroup;
