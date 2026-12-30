import 'dotenv/config';

function requierEnvVariable(variableName: string): string {
  const value = process.env[variableName];
  if (!value) {
    throw new Error(`Missing required environment variable: ${variableName}`);
  }
  return value;
}

export const env = {
  baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  todoURL: process.env.TODO_URL ?? 'https://demo.playwright.dev/todomvc/',

get qaUser(): string {
  return requierEnvVariable('QA_USER');
},

get qaPassword(): string {
  return requierEnvVariable('QA_PASSWORD');
}

};
