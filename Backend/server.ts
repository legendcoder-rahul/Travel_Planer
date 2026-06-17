import app from './src/app.js'
import connectDB from './src/config/db.js'
import { config } from './src/config/config.js'

app.listen(config.PORT, async () => {
    await connectDB()
    console.log(`Server is running on port ${config.PORT}`)
})