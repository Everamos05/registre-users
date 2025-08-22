// src/services/api.js
import axios from "axios"

const API_URL = "http://localhost:5000/api/persons"

export const personService = {
  getAll: async () => {
    const res = await axios.get(API_URL)
    return res.data
  },
  create: async (formData) => {
    const res = await axios.post(API_URL, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
    return res.data
  },
}
