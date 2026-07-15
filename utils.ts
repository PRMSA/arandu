import { Effect } from "effect";

export async function readStdin(): Promise<string>{
  const input = Effect.promise(()=>
      new Response(Deno.stdin.readable).text()
  );
  const timeout = input.pipe(Effect.timeoutTo({
    duration: "100 millis",
    onSuccess: (v) => v,
    onTimeout: () => {
      Deno.stdin.close();
      return "";
    }
  }))
  return Effect.runPromise(timeout);
}
