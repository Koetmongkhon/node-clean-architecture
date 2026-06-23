import dotenv from "dotenv";
import { AppConfig } from "../../application/types/interface";

dotenv.config();

function readStringEnv(key: string, defaultVal: string): string {
  const val = process.env[key];
  return val !== undefined ? val : defaultVal;
}

function readNumberEnv(key: string, defaultVal: number): number {
  const val = readStringEnv(key, String(defaultVal));
  const num = Number(val);

  if (Number.isNaN(num)) {
    return defaultVal; // safer than Infinity
  }

  return num;
}

function readBooleanEnv(key: string, defaultVal: boolean): boolean {
  const val = process.env[key];
  if (val === undefined) return defaultVal;
  return val.toLowerCase() === "true";
}

function initConfig(): AppConfig {
  return {
    port: readNumberEnv("PORT", 8080),
  };
}

const config: AppConfig = initConfig();

export default config;