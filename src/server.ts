import { app } from "./routes"

import "./database";


app.listen(3333, () => console.log("Server is running in port 3333"));