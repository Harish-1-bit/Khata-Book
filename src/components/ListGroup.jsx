import React from "react";
import ListItem from "./ListItem";

const ListGroup = ({ remove, trans, edittrans, handleConfirm }) => {
  return (
    <ul className="mt-8">
      {trans.map((trans) => {
        return (
          <ListItem
            key={trans.id}
            trans={trans}
            remove={remove}
            edittrans={edittrans}
            handleConfirm={handleConfirm}
          />
        );
      })}
    </ul>
  );
};

export default ListGroup;
