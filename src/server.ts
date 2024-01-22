import { app } from "./routes"

import "./database";

import "./shared/container";

app.listen(3333, () => console.log("Server is running in port 3333"));