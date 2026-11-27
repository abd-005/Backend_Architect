import app from "./app";
import config from "./config";
import { initDB } from "./db";

export const startServer = async() => {
  try {
    initDB();

    app.listen(config.port, () => {
  console.log(`Server is walking on ${config.port}`);
});
  } catch (error) {
   console.log(`Server got some issues!\n\n ${error}`);
    
  }
}

startServer()