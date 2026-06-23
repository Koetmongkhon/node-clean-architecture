import { AppConfig } from "../../application/types/interface";
import { createHttpApp } from "./app";

export class HttpServer {
  private app = createHttpApp();
  constructor(
    private config: AppConfig
  ) {}

  start() {
    this.app.listen(this.config.port, () => console.log("http server is listening at", this.config.port));
  }
};
