import { Request, Response } from "express";

export class MiscController {
  constructor() {
    this.checkHealth = this.checkHealth.bind(this);
  };

  checkHealth(req: Request, res: Response) {
    return res.json({ server: "express", status: "Healthy" });
  }
};
