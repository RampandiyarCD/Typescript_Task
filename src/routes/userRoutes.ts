import {
  createUser,
  getUser,
  getUserById,
} from "../controllers/userController.ts";
import express from "express";

const routes = express.Router();

routes.get("/", getUser);
routes.get("/users/:userId", getUserById);
routes.post("/", createUser);

export default routes;
