// Types and blank lines make the transpiled output differ from this file, so a
// debugger that never receives the source map cannot map positions back here.

function tick(n: number): string {
  const line = `tick ${n}`;

  return line;
}

setInterval(() => console.log(tick(1)), 100);
