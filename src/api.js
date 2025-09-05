import axios from "axios";

const API_URL = "http://localhost:8080/api/questions/sample";

export const getQuestions = () => axios.get(API_URL);