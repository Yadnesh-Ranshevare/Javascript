// Simulated cache
const cache = new Map();

// Simulated database
const database: { [key: number]: { name: string; role: string } } = {
    101: { name: "Yadnesh", role: "Developer" },
    102: { name: "Rahul", role: "Designer" },
    103: { name: "Amit", role: "Tester" },
};

// Function to fetch user
function getUser(id: number) {
    // 1. Check cache
    if (cache.has(id)) {
        console.log("Cache HIT! Returning data from cache.");
        return cache.get(id);
    }

    // 2. Cache Miss
    console.log("Cache MISS! Fetching data from database.");

    // 3. Fetch from database
    const user = database[id];

    if (!user) {
        return null;
    }

    // 4. Store data in cache
    cache.set(id, user);

    // 5. Return data
    return user;
}

// First request
console.log(getUser(101));

// Second request
console.log(getUser(101));

// Third request
console.log(getUser(102));


/*
Cache MISS! Fetching data from database.
{
  name: "Yadnesh",
  role: "Developer",
}
Cache HIT! Returning data from cache.
{
  name: "Yadnesh",
  role: "Developer",
}
Cache MISS! Fetching data from database.
{
  name: "Rahul",
  role: "Designer",
}
*/