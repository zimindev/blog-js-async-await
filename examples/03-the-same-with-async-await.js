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
