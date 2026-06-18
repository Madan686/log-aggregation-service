const express = require('express');
require('./config/db');

const logRoutes = require('./routes/logs');

const app = express();
app.use(express.json());

app.use('/logs', logRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Log service running on port ${PORT}`);
});
