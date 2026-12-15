const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

button.disabled = true;
await wait(1000);
button.disabled = false;
