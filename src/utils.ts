import { Effect } from "effect";

export async function readStdin(stdin: boolean): Promise<string>{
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
  if(!stdin)
    return Effect.runPromise(timeout);
  else
    return Effect.runPromise(input)
}
