import axios from "axios";

const API_URL = "http://localhost:5123"

/*
  INSTRUCTIONS:
  - create a constant API_URL that contains the base URL for the API
  - create a function fetchCourses that fetches the courses from the API
  - create a function fetchCategories that fetches the categories from the API
  - create a function fetchDifficulties that fetches the difficulties from the API
  - create a function fetchPrices that fetches the prices from the API
*/

export async function fetchCourses(search, category, difficulty, price, sort) {
  try {
    let URL = API_URL + "/courses"

    const Parameters = new URLSearchParams()

    Parameters.append("search", search)
    Parameters.append("category", category)
    Parameters.append("difficulty", difficulty)
    Parameters.append("price", price)
    Parameters.append("sort", sort)

    URL += "?" + Parameters

    const response = await axios.get(URL)

    return response.data
  } catch {
    return []
  }
}

export async function fetchCategories() {
  try {
    const response = await axios.get(API_URL + "/categories")

    return response.data
  } catch {
    return []
  }
}

export async function fetchDifficulties() {
  try {
    const response = await axios.get(API_URL + "/difficulties")

    return response.data
  } catch {
    return []
  }
}

export async function fetchPrices() {
  try {
    const response = await axios.get(API_URL + "/prices")

    return response.data
  } catch {
    return []
  }
}