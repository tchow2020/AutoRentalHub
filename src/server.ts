import { app } from './routes/app'

import './database'

app.listen(3333, () => console.log('Server is running in port 3333'))
