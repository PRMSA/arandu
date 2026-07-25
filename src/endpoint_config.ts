import {ClientOptions} from "@openai/openai"

import { loadSync } from "@std/dotenv";

loadSync({
  envPath: "./.env", 
  export: true
});
loadSync({
  envPath: "./.env.secrets", 
  export: true
});

export function getAPIKey(): string{
  const key: string|undefined = Deno.env.get("ARANDU_API_KEY");
  if(!key){
    throw new Error("Api Key not defined")
  }
  return key;
}

export function getBaseURL(): string{
  const url: string|undefined = Deno.env.get("ARANDU_BASE_URL");
  if(!url){
    throw new Error("base url not defined")
  }
  return url;
}

export function setEndpointAuth(baseUrl: string = "", apiKey: string = ""){
  const endpointAuth: ClientOptions = {
    apiKey: apiKey || getAPIKey(),
    baseURL: baseUrl || getBaseURL()
  }

  return endpointAuth;
}

