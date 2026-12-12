import React from "react";
import { useParams, Link } from "react-router-dom";

function ItemDetail() {
  const { id } = useParams();

  const item = {
    1: {
      name: "Item 1",
      description: "Description for Item 1",
    },
    2: {
      name: "Item 2",
      description: "Description for Item 2",
    },
    3: {
      name: "Item 3",
      description: "Description for Item 3",
    },
  };

  const selectedItem = item[id];

  if (!selectedItem) {
    return <h1>Item Not Found</h1>;
  }

  return (
    <div>
      <h1>{selectedItem.name}</h1>
      <p>{selectedItem.description}</p>

      <Link to="/">Back to Item List</Link>
    </div>
  );
}

export default ItemDetail;
