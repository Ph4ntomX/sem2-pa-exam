import React, { useState, useEffect } from "react";
/*
  INSTRUCTION:
  - import fetchCourses, fetchCategories, fetchDifficulties, fetchPrices functions from the utils/api.js file
*/

import { fetchCategories, fetchCourses, fetchDifficulties, fetchPrices } from "./utils/api";

function App() {
  /*
  INSTRUCTIONS:
  - use useState to store the data for the courses, categories, difficulties, and prices
  - use useState to store the data for the category, difficulty, price, search, and sort
  */

  const [courses, setCourses] = useState([])
  const [categories, setCategories] = useState([])
  const [difficulties, setDifficulties] = useState([])
  const [prices, setPrices] = useState([])

  const [category, setCategory] = useState("")
  const [difficulty, setDifficulty] = useState("")
  const [price, setPrice] = useState("")
  const [search, setSearch] = useState("")
  const [sort, setSort] = useState("")

  const [loaded, setLoaded] = useState(false)

  /*
  INSTRUCTIONS:
  - use useEffect to fetch the data for the courses using the fetchCourses function
  - use useEffect to fetch the data for the categories using the fetchCategories function
  - use useEffect to fetch the data for the difficulties using the fetchDifficulties function
  - use useEffect to fetch the data for the prices using the fetchPrices function
  */

  useEffect(() => {
    setLoaded(false)

    fetchCourses(search, category, difficulty, price, sort).then(data => {
      setCourses(data)
      setLoaded(true)
    })

    fetchCategories().then(data => setCategories(data))
    fetchDifficulties().then(data => setDifficulties(data))
    fetchPrices().then(data => setPrices(data))
  }, [search, category, difficulty, price, sort])

  return (
    <div className="app">
      <h1>Top 20 Programming Courses</h1>
      {/*
      INSTRUCTIONS:
      - Add a search input for searching by title
      - Add a selector for filtering by category
      - Add a selector for filtering by difficulty
      - Add a selector for filtering by price
      - Add a selector for sorting
      */}

      <div className="filters">
        <input type="text" placeholder="Search by title" value={search} onChange={(e) => setSearch(e.target.value)} />

        <select value={category} onChange={(e) => setCategory(e.target.value)} >
          <option value="">All Categories</option>
          {categories.map((category, index) => (
            <option key={index} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} >
          <option value="">All Difficulties</option>
          {difficulties.map((difficulty, index) => (
            <option key={index} value={difficulty}>
              {difficulty}
            </option>
          ))}
        </select>

        <select value={price} onChange={(e) => setPrice(e.target.value)} >
          <option value="">All Prices</option>
          {prices.map((price, index) => (
            <option key={index} value={price}>
              {price}
            </option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)} >
          <option value="">No Sorting</option>
          <option value="title">Sort by title</option>
          <option value="difficulty">Sort by difficulty</option>
        </select>
      </div>

      {/*
      INSTRUCTIONS:
      - Display the courses in the following card format:
        - 3 columns in a row for desktop
        - 2 columns in a row for tablet
        - 1 column in a row for mobile
      - For each course, display the following information in the card:
        - Course category
        - Course title
        - Course difficulty
        - Course price
      - If no courses are found, display a message saying "No courses found"
      */}

      <div className="card-container">
        {
          (courses.length > 0 || !loaded) ?
            courses.map((course, index) => (
              <div className="card" key={index}>
                <p className="card-category">{course.category}</p>
                <h5 className="card-title">{course.title}</h5>
                <div className="flex">
                  <p className="card-difficulty">Difficulty: {course.difficulty}</p>
                  <p className="card-price">Price: {course.price}</p>
                </div>
              </div>
            )) : <h3>No courses found</h3>
        }
      </div>
    </div>
  );
}

export default App;
