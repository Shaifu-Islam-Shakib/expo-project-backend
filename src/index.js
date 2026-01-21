import http from 'http';
import path from 'path';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config({ path: './env' });
import app from './app.js';

const server = http.createServer(app);

const databaseConnection = async () => {
  let databaseUrl = process.env.MONGODB_URL;
  databaseUrl = databaseUrl.replace('<db_password>', process.env.BACKEND_PROJECT_PASSWORD);
  const finalDatabaseUrl = `${databaseUrl}/${process.env.DATABASE_NAME}?${process.env.DATABASE_QUERY}`;
  //console.log(finalDatabaseUrl)
  const connectionInstance = await mongoose.connect(finalDatabaseUrl);
  console.log('database connected');
};




databaseConnection().then(() => {
  const port = process.env.PORT ?? 8001;
  server.listen(port, () => {
    console.log(`Server running at ${port}`);
  });
}).catch((error) => {
  console.error('Promise Catch:', error.message);
  process.exit(1);
});
/*const port = process.env.PORT ?? 8001;
server.listen(port, () => {
  console.log(`Server running at ${port}`)
}); */