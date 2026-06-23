import config from "./infrastructure/config";
import { HttpServer } from "./presentation/http/server";

export class App {
  private http: HttpServer;
  constructor() {
    this.http = new HttpServer(config);
  }

  start() {
    this.http.start();
  }
};
