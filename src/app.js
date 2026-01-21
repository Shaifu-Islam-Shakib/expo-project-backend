import express from 'express';
import configureMiddlewear from './middlewear/configureMiddlewear.js';
import mainRouter from './routes/index.js';
const app = express();
configureMiddlewear(app)
app.use( mainRouter)

app.use((err, req, res, next) => {
  // format error
  res.status(err.status || 500).json({
    message: err.message,
    errors: err.errors,
  });
});
export default app