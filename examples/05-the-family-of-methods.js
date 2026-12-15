const results = await Promise.allSettled([loadNews(), loadWeather()]);

for (const result of results) {
  if (result.status === 'fulfilled') console.log(result.value);
  else console.warn(result.reason);
}
