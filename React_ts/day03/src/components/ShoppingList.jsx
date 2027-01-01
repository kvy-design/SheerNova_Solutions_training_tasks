import React, { useState } from "react";

export default function ShoopingList() {
  const [item, setItem] = useState("");
  const [price, setPrice] = useState("");
  const [items, setItems] = useState([]);

  function handleAdd(e) {
    e.preventDefault();

    if (!item.trim() || !price) return;
    const newItem = {
      id: Date.now(),
      name: item,
      bought: false,
      editing: false,
      totalPrice: price,
    };
    setItems([...items, newItem]);
    setItem("");
    setPrice("");
  }

  function handleDelete(id) {
    setItems(items.filter((item) => item.id !== id));
  }

  function handleEdit(id) {
    setItems(
      items.map((item) => (item.id === id ? { ...item, editing: true } : item)),
    );
  }

  function handleEditChange(id , val , field) {
    setItems(items.map((item) => (item.id === id ? {...item , [field] : val } : item)))
  }

  function handleUpdate(id){
    setItems(
      items.map((item) =>(item.id === id ? {...item ,totalPrice : Number(item.totalPrice), editing : false} : item) )
    )
  }

  function handleBought(id){
    setItems(
      items.map((item) => item.id === id ? {...item , bought : !item.bought} : item)
    )
  }
  const total = items.reduce((acc, curr) => (acc += curr.totalPrice), 0);
  return (
    <div>
      <h1>
       Ex 6 : Create a Shopping List — add items, mark bought, remove, edit inline,
        total price
      </h1>

      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="item name.."
          value={item}
          onChange={(e) => setItem(e.target.value)}
        />
        <input
          type="number"
          placeholder="price"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
        />
        <button type="submit">Add item</button>
      </form>
      {items &&
        items.map((item) => (
          <div key={item.id} style={{display : 'flex' , alignItems : 'center'}}>
            {item.editing ? (
              <>
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => handleEditChange(item.id, e.target.value , 'name')}
                />
                <input
                  type="number"
                  value={item.totalPrice}
                  onChange={(e) => handleEditChange(item.id, e.target.value , 'totalPrice')}
                />
                <button type="submit" onClick={() => handleUpdate(item.id)}>
                  Save
                </button>
              </>
            ) : (
              <>
                <input type="checkbox" checked={item.bought} onChange={() => handleBought(item.id)} />
                <li style={{ marginRight: 19, display : 'flex' ,alignItems : 'center' , textDecoration : item.bought ? 'line-through' : 'none' }}>{item.name} :
                  <p style={{marginLeft : 19}}>rs. {item.totalPrice}</p>
                </li>
                <button onClick={() => handleEdit(item.id)}>Edit</button>
                <button onClick={() => handleDelete(item.id)}>Delete</button>
              </>
            )}
          </div>
        ))}
      <p>Total {total}</p>
    </div>
  );
}
