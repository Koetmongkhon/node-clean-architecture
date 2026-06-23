import express from "express";

import {
  miscRouter,
} from "./routes";

export function createHttpApp() {
  const app = express();

  app.use("/", miscRouter);

  return app;
};

