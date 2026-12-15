// slow: the second request waits for the first
const user = await loadUser();
const posts = await loadPosts();

// fast: both at once, if they do not depend on each other
const [user2, posts2] = await Promise.all([loadUser(), loadPosts()]);
