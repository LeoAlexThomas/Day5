import React, { useCallback, useMemo, useState } from "react";

const MemoizationSection = () => {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([
    "Men",
    "Women",
    "Kids",
    "Electronics",
    "Fashions",
  ]);
  const [search, setSearch] = useState("");

  const filteredItems = useMemo(() => {
    console.log("Filters");
    return items.filter((ele) =>
      ele.toLowerCase().includes(search.toLowerCase())
    );
  }, [items, search]);

  const handleChange = useCallback((e) => {
    setSearch(e.target.value);
    console.log("Search updated");
  }, []);

  console.log("Count: ", count);

  return (
    <div>
      <input
        type="text"
        name="search"
        value={search}
        onChange={handleChange}
        placeholder="Search for Category"
      />
      <ul>
        {filteredItems.map((ele, index) => {
          return (
            <div key={index}>
              <li>{ele}</li>
            </div>
          );
        })}
      </ul>

      <button onClick={() => setCount((val) => val + 1)}>Count: {count}</button>
    </div>
  );
};

export default MemoizationSection;
