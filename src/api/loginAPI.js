import axios from "axios";

const loginAPI= axios.create({
  baseURL:'http://localhost:3030',
})

export default loginAPI