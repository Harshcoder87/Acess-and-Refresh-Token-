import express from 'express'
import { registerController,loginController } from './controllers/auth.controller';


let app = express();

let router = express.router();


app.post("/register", registerController);

app.post("/login", loginController);


 export default app;
