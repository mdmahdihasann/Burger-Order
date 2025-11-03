import { useState } from "react";
import { burgerSlice } from "../data/data";
import GetImage from "../utils/GetImage";
import BurgerHeader from "./BurgerHeader";
import BurgerBody from "./BurgerBody";
import BurgerFooter from "./BurgerFooter";

const HomePage = () => {
  const [items] = useState(burgerSlice);
  const [burgerItems, setBurgerItems] = useState([]);

  function onAddItems(item) {
      setBurgerItems([ ...burgerItems, item]);
  }

  return (
    <div className="grid grid-cols-2 gap-2 justify-center">
      <div className="border justify-center p-20">
        <BurgerHeader/>
        <BurgerBody burgerItems={burgerItems}/>
        <BurgerFooter/>
        <button className="border px-4 py-2 bg-blue-500 text-white mt-[40px] rounded hover:bg-blue-400">Process Order</button>
      </div>
      <div className="border">
        <div className="grid grid-cols-2 gap-2 justify-center">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => onAddItems(item)}
              className="border"
            >
              <h2>{item.name}</h2>
              <img src={GetImage(item.image)} alt="Vegetable" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
