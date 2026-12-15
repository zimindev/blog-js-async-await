# JavaScript Promises and async/await Without Headaches ⏳

![JavaScript Promises and async/await Without Headaches](cover.png)

> How promises, async and await work, how to run several tasks in parallel, handle errors and avoid the most typical mistakes.

📖 Read on the blog: [blog.zimin.dev/javascript-promises-and-async-await](https://blog.zimin.dev/javascript-promises-and-async-await/)

▶️ Live demo: [zimindev.github.io/blog-js-async-await](https://zimindev.github.io/blog-js-async-await/)

Hi, friends! Loading data takes time, and the page must not freeze. In JavaScript promises are responsible for waiting. Press Run and compare the two times.

```javascript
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
```

## What a promise is

Imagine a number in a queue at a café. You have paid, the coffee is not ready yet, but you already have a number. A promise has three states: it is waiting (pending), done (fulfilled) or failed (rejected).

```javascript
fetch('/api/user')
  .then((response) => response.json())
  .then((user) => console.log(user.name))
  .catch((error) => console.error(error))
  .finally(() => hideLoader());
```

## The same with async/await

```javascript
async function showUser() {
  try {
    const response = await fetch('/api/user');
    const user = await response.json();
    console.log(user.name);
  } catch (error) {
    console.error(error);
  } finally {
    hideLoader();
  }
}
```

`await` pauses only this function and not the whole page. It can be used inside `async` functions and at the top level of modules. An `async` function always returns a promise.

## Sequentially or in parallel

```javascript
// slow: the second request waits for the first
const user = await loadUser();
const posts = await loadPosts();

// fast: both at once, if they do not depend on each other
const [user2, posts2] = await Promise.all([loadUser(), loadPosts()]);
```

## The family of methods

- `Promise.all`: wait for all. One error, and everything fails.
- `Promise.allSettled`: wait for all and learn the result of each one.
- `Promise.race`: the first to finish, even with an error.
- `Promise.any`: the first successful one.

```javascript
const results = await Promise.allSettled([loadNews(), loadWeather()]);

for (const result of results) {
  if (result.status === 'fulfilled') console.log(result.value);
  else console.warn(result.reason);
}
```

## Your own promise

Most often it is needed to wrap a timer or old code with callbacks:

```javascript
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

button.disabled = true;
await wait(1000);
button.disabled = false;
```

## What runs first

```javascript
console.log('1');
setTimeout(() => console.log('4'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('2');
```

First all the ordinary code, then the promises, and only then the timers, even with a zero delay.

## Typical mistakes

A forgotten `await`:

```javascript
const user = loadUser();
console.log(user.name); // undefined: it is a promise and not a user
```

`forEach` does not wait:

```javascript
// wrong
ids.forEach(async (id) => { await remove(id); });
console.log('Done'); // printed too early

// right
for (const id of ids) await remove(id);
// or in parallel
await Promise.all(ids.map((id) => remove(id)));
```

An error without `catch` will remain only in the console, and the visitor will look at an eternal loader. Always think about what you will show in case of failure.

Read more: [Using promises on MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises).

## Code examples

The demo is in `index.html`, `style.css` and `script.js`. All snippets from the article as separate files:

- [01-intro.js](examples/01-intro.js)
- [02-what-a-promise-is.js](examples/02-what-a-promise-is.js)
- [03-the-same-with-async-await.js](examples/03-the-same-with-async-await.js)
- [04-sequentially-or-in-parallel.js](examples/04-sequentially-or-in-parallel.js)
- [05-the-family-of-methods.js](examples/05-the-family-of-methods.js)
- [06-your-own-promise.js](examples/06-your-own-promise.js)
- [07-what-runs-first.js](examples/07-what-runs-first.js)
- [08-typical-mistakes.js](examples/08-typical-mistakes.js)
- [09-typical-mistakes.js](examples/09-typical-mistakes.js)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)
