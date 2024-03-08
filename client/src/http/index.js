import axios from "axios";

const $host = axios.create({
    baseURL: process.env.REACT_APP_API_URL || "https://medicines-delivery-app-fullstack.vercel.app/"
})


export {
    $host
}