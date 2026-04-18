const http = require('http');
const app = require('../index');
const { connectDB } = require('../config/db');
const PORT = 3000;

const server = http.createServer(app);
connectDB();
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
