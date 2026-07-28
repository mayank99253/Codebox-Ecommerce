// start your server here

import { app } from "./src/app.js";
import { ENV } from "./src/config/env.js"
import { connectDB } from "./src/config/db.js"

const PORT = ENV.PORT || 5000

app.listen(PORT, () => {
    connectDB()
    console.log(`Server is running on PORT ${PORT}`)
})