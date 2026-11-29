/// <reference lib="webworker" />
addEventListener('message', ({ data }: MessageEvent<{ iterations: number }>) => {
  let value = 0;
  for (let i = 0; i < data.iterations; i++) value += Math.sqrt(i);
  postMessage({ value });
});
export {};
