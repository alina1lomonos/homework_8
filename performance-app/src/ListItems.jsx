import React, { useState, useEffect } from "react";

const ListItems = () => {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState("");

  // ❌ Намеренно избыточный useEffect
  //useEffect(() => {
  // console.log("Компонент ListItems обновлен");
  //}, [items]);

  useEffect(() => {
    console.log("Компонент ListItems смонтирован");
  }, []); //выполнится один раз при монтировании

  const addItem = () => {
    if (inputValue.trim() === "") return;
    setItems([...items, inputValue]);
    setInputValue("");
  };

  return (
    <div>
      <h2>Список элементов</h2>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Введите элемент"
      />
      <button onClick={addItem}>Добавить</button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default ListItems;
