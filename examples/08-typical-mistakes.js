const user = loadUser();
console.log(user.name); // undefined: it is a promise and not a user
