const wait = (ms, value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

let start = performance.now();
const past = () => Math.round((performance.now() - start) / 100) / 10 + ' s';

await wait(500, 'coffee');
await wait(500, 'cake');
console.log('one after another:', past());

start = performance.now();
const order = await Promise.all([wait(500, 'coffee'), wait(500, 'cake')]);
console.log('together:', past(), order);
