import axios from "axios";

const $host = axios.create({
    baseURL: process.env.REACT_APP_API_URL || "https://medicines-delivery-app-fullstack-dj9bgjp9y.vercel.app/"
})


export {
    $host
}