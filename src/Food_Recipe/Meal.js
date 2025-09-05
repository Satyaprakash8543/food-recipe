import React, { useEffect, useState } from "react";
import "./Meal.css";
const Meal = () => {
  const [mealData, setMealData] = useState([]);
  const [area, setArea] = useState(["indian"]);
  const [inputData, setInputData] = useState(" ");

  useEffect(() => {
    const fetchdatafromAPI = async () => {
      const api = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
      ); //https://www
      const data = await api.json();
      console.log(data.meals);
      setMealData(data.meals);
    };
    fetchdatafromAPI();
  }, [area]);

  const submitHandler = async (e) => {
    e.preventDefault();
    const api = await fetch(
      // www.themealdb.com/api/json/v1/1/search.php?s=Arrabiata  //get data from meal api serch by name url
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${inputData}`
    );
    const data = await api.json();
    console.log("Search data=", data.meals);
    setMealData(data.meals);
    setInputData(' ');
  };

  return (
    <>
      <div className="mx-auto text-center my-2">
        <button
          onClick={() => setArea("indian")}
          type="button"
          className="btn btn-primary mx-3"
        >
          Indian
        </button>
        <button
          onClick={() => setArea("Canadian")}
          type="button"
          className=" btn btn-warning mx-3"
        >
          Canadian
        </button>
        <button
          onClick={() => setArea("american")}
          type="button"
          className="btn btn-secondary mx-3"
        >
          American
        </button>
        <button
          onClick={() => setArea("Thai")}
          type="button"
          className="btn btn-danger mx-3"
        >
          {" "}
          Thai
        </button>
        <button
          onClick={() => setArea("British")}
          type="button"
          className="btn btn-success mx-3"
        >
          {" "}
          British
        </button>
        <button
          onClick={() => setArea("Russian")}
          type="button"
          className="btn btn-warning mx-3"
        >
          {" "}
          Russian
        </button>
      </div>
      <form onSubmit={submitHandler} className="mx-auto text-center my-3">
      <input type="text"  placeholder="Search items "  onChange={(e) => setInputData(e.target.value)} />
      </form>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
           gap: '15px'
        }}
      >
        {mealData.map((data) => (
          <div key={data.idMeal} style={{ textAlign: "center" }}>
            <div>
              <img
                src={data.strMealThumb}
                alt=""
                style={{
                  width: "220px",
                  borderRadius: "10px",
                  border: "2px solid blue",
                }}
              />
            </div>
            <h4>{data.strMeal}</h4>
          </div>
        ))}
      </div>
    </>
  );
};

export default Meal;
