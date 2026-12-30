import axios from "axios";   // include axios package

export default axios.create({
    baseURL : "http://localhost:5000", // https not require
});