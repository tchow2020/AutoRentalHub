import { app } from "./routes"

import "./database";


app.listen(6661, () => console.log("Server is running in port 6661"));