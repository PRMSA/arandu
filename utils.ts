export async function readStdin(): Promise<string>{
  const input = new Response(Deno.stdin.readable).text();
  return input;
}
