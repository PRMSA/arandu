export function getAPIKey(): string{
  const key: string|undefined = Deno.env.get("DEFAULT_API_KEY");
  if(!key){
    throw new Error("Api Key not defined")
  }
  return key;
}

export function getBaseURL(): string{
  const url: string|undefined = Deno.env.get("DEFAULT_BASE_URL");
  if(!url){
    throw new Error("base url not defined")
  }
  return url;
}

export async function readStdin(): Promise<string>{
  const input = new Response(Deno.stdin.readable).text();
  return input;
}
