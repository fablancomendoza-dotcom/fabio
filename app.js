/** 
 *configuracion principal de express.
 */

 const express = require ("express");
 const cors = require ("cors");


 const routers = require ("./routes");
 const { erroMiddleware}= require ("./middlerwares/error.middleware");

 const app = express();

 app.use(express.json());
 app.use(cors());

 app.use("/api/v1", routers);

 app.use(errorMiddleware);

 module.exports = app;
 