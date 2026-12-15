// wrong
ids.forEach(async (id) => { await remove(id); });
console.log('Done'); // printed too early

// right
for (const id of ids) await remove(id);
// or in parallel
await Promise.all(ids.map((id) => remove(id)));
