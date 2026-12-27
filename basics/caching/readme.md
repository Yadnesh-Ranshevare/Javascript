# Content
1. [Introduction](#introduction)
2. [Cache Hit VS Cache Miss](#cache-hit-vs-cache-miss)
3. [Memory (RAM) vs Disk Storage](#memory-ram-vs-disk-storage)
4. [CPU Cache](#cpu-cache)
5. [Cache Locality](#cache-locality)

--- 
# Introduction

Caching is the process of temporarily storing frequently accessed data so that it can be retrieved faster in the future instead of repeatedly fetching or computing it.

Think of it as keeping frequently used information nearby rather than repeatedly searching for it.

## Database vs Cache

The difference is not that databases cannot retrieve data quickly. It's that repeatedly querying a database for frequently accessed data can introduce unnecessary processing, network communication, and database load.

### 1. Reduce Response Time

Imagine your application needs to fetch user details from MongoDB.

- Database query takes 200 ms.
- Cache lookup takes 2 ms.

If the same user requests their profile 100 times:

| Approach | Approx. total time |
|---|---:|
| Without caching | 100 × 200 = 20,000 ms |
| With caching | 200 + (99 × 2) = 398 ms |

The first request fetches data from the database and stores it in the cache. Subsequent requests retrieve the cached data.

This significantly reduces response time.

### 2. Reduce Database Load

Imagine 10,000 users requesting the same product details.

**Without caching:**

```text
10,000 users
     |
     v
10,000 database queries
     |
     v
Database processing
```

**With caching:**

```text
10,000 users
     |
     v
   Cache
     |
     v
Cached product data
```

The first request retrieves the product from the database and stores it in the cache. Subsequent requests can reuse the stored result.

This reduces repeated database queries and helps prevent unnecessary database load.

## Other Use Cases

### 3. Reduce Computational Resources

Consider an expensive operation:

```js
function calculateResult(data) {
    // Complex mathematical computation
    return expensiveCalculation(data);
}
```

If the same input is provided repeatedly, why perform the same computation every time?

You can store the previously calculated result and reuse it.

This saves:
- CPU cycles
- Computational time
- Repeated processing resources

### 4. Reduce Network Dependency

Suppose your application depends on an external API.

If the API becomes temporarily unavailable, previously cached data might still allow your application to serve responses.

This improves application resilience, provided the cached data is still available and sufficiently up to date.

### 5. Reduce API Costs

Some external APIs charge based on the number of requests.

For example:

- 10,000 API requests = $10
- 1,000 API requests = $1

If caching eliminates 90% of unnecessary API requests, you can significantly reduce API costs.



[Go To Top](#content)

---

# Cache Hit VS Cache Miss

**Cache Hit vs Cache Miss** are two fundamental concepts in caching systems. They describe whether the data requested by an application is already available in the cache or needs to be fetched from its original source.

### Cache Hit (Fast)

A **Cache Hit** occurs when the requested data is already present in the cache.

Instead of fetching the data from the original source (database, server, disk, etc.), the system directly retrieves it from the cache.

**Example:**

Imagine you're building a MERN application.

1. A user requests their profile.
2. Your backend checks Redis for the profile.
3. Redis already contains the profile.
4. Redis returns the data immediately.

### Cache Miss (Slow)


A **Cache Miss** occurs when the requested data is NOT present in the cache.

The system must fetch the data from its original source and may store it in the cache for future requests.

**Example:**

1. A user requests their profile.
2. Your backend checks Redis.
3. Redis doesn't contain the profile.
4. Backend fetches the profile from MongoDB.
5. Backend stores the result in Redis.
6. Backend returns the data to the user.

## Cache Hit vs Cache Miss

| Parameter         | Cache Hit          | Cache Miss                  |
| ----------------- | ------------------ | --------------------------- |
| Data availability | Available in cache | Not available               |
| Data retrieval    | From cache         | From original source        |
| Response time     | Usually faster     | Usually slower              |
| Database load     | Lower              | Higher                      |
| Cache operation   | Read               | Fetch and potentially write |

### Example Code

```js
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
```
output:
```json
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
```

### Cache Hit Ratio

One important metric used to evaluate caching performance is the **Cache Hit Ratio**.

It tells us what percentage of total cache requests were successfully served from the cache.

Formula:

$$Hit\ Ratio = \frac{Cache\ Hits}{Total\ Cache\ Requests}\times100$$

Where:

$$Total\ Requests = Hits + Misses$$

**Example:**

Suppose your application receives 1,000 cache requests:

- Cache Hits = 800
- Cache Misses = 200

$$Hit\ Ratio = \frac{800}{1000}\times100 = 80\% $$



**One important thing to understand:** A cache hit doesn't necessarily mean the data is up-to-date. Cached data can become stale if the original database changes and the cache isn't invalidated or refreshed.

That's why real caching systems also need **TTL (Time To Live), cache invalidation, and cache eviction policies**.

[Go To Top](#content)

---

# Memory (RAM) vs Disk Storage

RAM and disk storage are both used to store data, but their primary purposes are different.

- **RAM (Random Access Memory):** Temporarily stores data and instructions that the CPU needs to access quickly.
- **Disk Storage:** Stores data persistently, such as applications, files, databases, and operating systems.

Think of RAM as your working desk and disk storage as your cupboard. Your desk holds the things you're currently working with, while your cupboard stores everything you need to keep for the long term.

## Comparison

| Factor | RAM (Memory) | Disk Storage (SSD/HDD) |
|---|---|---|
| Purpose | Temporary working storage | Long-term data storage |
| Speed | Very fast | Comparatively slower |
| Data persistence | Volatile | Non-volatile |
| Data after shutdown | Lost | Retained |
| Capacity | Usually smaller | Usually larger |
| Cost per GB | Higher | Lower |
| CPU access | Directly accessible by CPU | Accessed through I/O systems |
| Examples | DDR4, DDR5 | SSD, HDD |

## How Are They Used in Applications?

In typical applications, caches store frequently accessed data in volatile main memory (RAM) for faster retrieval, whereas databases persist data on secondary storage (disk) for long-term storage and reliability.

- **Database:** Primarily stores data persistently on disk (SSD/HDD) so that information is retained even after a system shutdown.
- **Cache:** Primarily stores frequently accessed data in RAM to make data retrieval faster.

**Example**

Suppose you have a database containing 1 million records.

**Without an application-level cache:**

```text
Application
     |
     v
Database
     |
     v
    Disk 
     |
     v
Return data
```

**With an in-memory cache:**

```text
Application
     |
     v
RAM Cache (Redis)
     |
     +---- HIT ----> Return data
     |
     +---- MISS
            |
            v
         Database
            |
            v
       Retrieve data
            |
            v
       Store in RAM Cache
            |
            v
        Return data
```

The first request retrieves data from the database and stores it in the RAM cache. Subsequent requests can retrieve the same data directly from the cache instead of repeatedly querying the database.

This reduces response time, database load, and unnecessary disk I/O.

##  Why Can't We Use RAM as Our Primary Database?

If RAM is significantly faster than disk storage, why don't we simply store our entire database in RAM?

There are three major reasons:

### 1. Limited Capacity

RAM is generally much smaller in capacity than disk storage.

For example, consider a server with:

- 16 GB RAM
- 1 TB SSD

Suppose your database contains 500 GB of data.

You cannot fit the entire database into 16 GB of RAM, especially because the operating system, applications, and database itself also need memory.

Therefore, storing everything in RAM is impractical for large datasets.

### 2. Higher Cost

RAM is significantly more expensive per GB than SSD storage.

Storing hundreds of gigabytes or terabytes entirely in RAM would increase infrastructure costs considerably.

### 3. Volatile Nature

RAM is volatile, meaning its contents are lost when power is removed.

Imagine storing all your customer records in RAM. If the server suddenly loses power, all the stored data could disappear unless it has been persisted elsewhere.

Disk storage, on the other hand, is non-volatile and retains data even after shutdown.

## The Practical Solution: Use Both

Instead of choosing between RAM and disk storage, applications use both to balance performance, capacity, cost, and persistence.

```text
             Application
                  |
                  v
             RAM Cache
             (Redis)
                  |
             Cache HIT?
              /      \
            Yes       No
             |         |
             v         v
          Return    Database
                    (RAM + Disk)
                        |
                        v
                  Retrieve data
                        |
                        v
                  Update cache
                        |
                        v
                   Return data
```

- **Disk Storage:** Stores the complete persistent dataset.
- **Database RAM Cache:** Keeps frequently accessed database pages in memory.
- **Application RAM Cache:** Stores selected frequently accessed data for faster application-level retrieval.

This approach allows applications to handle large datasets without requiring all data to fit in RAM.

## Conclusion

RAM and disk storage serve different purposes:

- **RAM:** Provides fast access to temporarily stored data.
- **Disk:** Provides large-capacity, persistent storage.
- **Database:** Manages and stores persistent application data.
- **Cache:** Reduces repeated data retrieval and computation by keeping frequently accessed results readily available.


[Go To Top](#content)

---
# CPU Cache

**CPU Cache** is a small, extremely fast memory located inside or very close to the CPU. It stores frequently or recently used data and instructions so that the CPU doesn't have to repeatedly fetch them from RAM.

Think of it as a temporary storage area between the CPU and RAM.

### Why do we need CPU Cache?

The CPU can process data much faster than RAM can supply it.

Consider these approximate access times:
Converted everything to **nanoseconds (ns)**:

| Memory       | Approximate access time |
| ------------ | ----------------------- |
| CPU Register | \~0.3 ns                |
| L1 Cache     | \~1 ns                  |
| L2 Cache     | \~3–5 ns                |
| L3 Cache     | \~10–20 ns              |
| RAM          | \~50–100 ns             |
| SSD          | \~50,000–500,000 ns     |


>The exact values vary by processor and hardware.


Without CPU cache, the CPU would frequently sit idle waiting for data from RAM.

### Three levels of CPU Cache

Modern CPUs generally have three cache levels.

**L1 Cache**

- Smallest and fastest cache.
- Usually around 32–128 KB per CPU core, depending on architecture.
- Often divided into instruction cache and data cache.

**L2 Cache**

- Larger than L1 but slower.
- Often hundreds of KB to several MB per core.
- Stores data that doesn't fit in L1.

**L3 Cache**

- Usually much larger than L1 and L2.
- Slower than both.
- Often shared between multiple CPU cores.

### How does CPU Cache Hit vs Cache Miss work?

Let's say your CPU needs to access a variable stored in memory.

```
CPU Requests Data
       |
       v
 Check L1 Cache
       |
       v
   Cache Hit?
    /     \
  Yes      No
   |        |
   v        v
Return    Check L2 Cache
 Data        |
             v
         Cache Hit?
          /     \
        Yes      No
         |        |
         v        v
       Return   Check L3 Cache
        Data       |
                   v
               Cache Hit?
                /     \
              Yes      No
               |        |
               v        v
             Return  Fetch Data
              Data   from RAM
                        |
                        v
                  Load into Cache
                        |
                        v
                   Return Data
                        |
                        v
                CPU Continues Execution
```


A miss in L1 doesn't necessarily mean a RAM access. The data might be available in L2 or L3.

### How does CPU Cache actually help?

Consider this simple C program:

```c
int arr[1000];

int sum = 0;

for (int i = 0; i < 1000; i++) {
    sum += arr[i];
}
```

The CPU accesses array elements sequentially.

When it fetches `arr[0]`, it typically brings a whole cache line (often 64 bytes) into the cache.

That cache line may also contain `arr[1]`, `arr[2]`, etc.

So, when the CPU accesses those next elements, it can often find them already in cache.

This is an example of **spatial locality**.

There are two important principles:

- **Temporal locality:** Recently accessed data is likely to be accessed again.
- **Spatial locality:** Data near recently accessed data is likely to be accessed soon.


**The key takeaway:** CPU cache reduces the time the processor spends waiting for data. A higher cache hit rate generally means better memory-access performance, although actual CPU performance also depends on many other factors.


[Go To Top](#content)

---
# Cache Locality
Cache locality is the tendency of a program to access data that is stored close to recently accessed data, either in time or in memory.

In simple terms, if your CPU accesses some data, there's a high probability that it will need the same data or nearby data again soon. Cache locality allows the CPU to keep that data in its fast cache memory instead of repeatedly fetching it from RAM.

Better cache locality means:
- More cache hits.
- Fewer RAM accesses.
- Faster program execution.
- Better CPU performance.

There are two main types of cache locality.

### 1. Temporal Locality
- If you access data once, you are likely to access the same data again soon.
- Example:
    ```js
    int count = 0;

    for (int i = 0; i < 1000; i++) {
        count++;
    }
    ```
    - Here, `count` is accessed repeatedly.
    - Instead of fetching count from RAM every time, the CPU can keep it in cache.
### 2. Spatial Locality
- If you access one memory location, you are likely to access nearby memory locations soon.
- Example:
    ```js
    int arr[100];

    for (int i = 0; i < 100; i++) {
        console.log(arr[i]);
    }
    ```
    - Array elements are stored in contiguous memory locations.
    - When the CPU fetches `arr[0]`, it typically fetches a whole cache line containing nearby elements too.
    - So accessing `arr[1]`, `arr[2]`, etc. is likely to be faster.

### Temporal vs Spatial Locality
Feature| 	Temporal Locality |	Spatial Locality
--- | --- | ---
Meaning| 	Reuse same data |	Access nearby data
Focus  |    Time |	Memory address
Example| 	Repeatedly accessing a variable |	Iterating through an array
Benefit| 	Avoids repeated memory fetches |	Fetches nearby data together


### **Why does Cache Locality Matter?**

Cache locality improves program performance by reducing the time the CPU spends fetching data from RAM.

- More cache hits.
- Fewer RAM accesses.
- Faster program execution.

**A Practical Example: Row-major vs Column-major Access**

In a 2D array, elements can be accessed row by row or column by column.

Consider this TypeScript example:

```typescript
const SIZE = 4000;
// Contiguous memory allocation (1D array)
const arr = new Float64Array(SIZE * SIZE);

// Initialize array
for (let i = 0; i < arr.length; i++) {
    arr[i] = 1;
}

// Row-wise access
function rowWise(): number {
    let sum = 0;

    for (let i = 0; i < SIZE; i++) {
        for (let j = 0; j < SIZE; j++) {
            // Convert 2D position (row, column) into a 1D index.
            // Formula: index = (row * numberOfColumns) + column
            sum += arr[i * SIZE + j];
        }
    }

    return sum;
}

// Column-wise access
function columnWise(): number {
    let sum = 0;

    for (let j = 0; j < SIZE; j++) {
        for (let i = 0; i < SIZE; i++) {
            // Convert 2D position (row, column) into a 1D index.
            // Formula: index = (row * numberOfColumns) + column
            sum += arr[i * SIZE + j];
        }
    }

    return sum;
}

// Benchmark
rowWise();
columnWise();

console.time("Row-wise access");
rowWise();
console.timeEnd("Row-wise access");

console.time("Column-wise access");
columnWise();
console.timeEnd("Column-wise access");
```

**Output:**

```plaintext
[24.73ms] Row-wise access
[122.37ms] Column-wise access
```

*Note: Execution times may vary depending on the CPU, JavaScript runtime, and system conditions.*

### **Why is there a difference?**

JavaScript TypedArrays store their elements in a contiguous underlying buffer (1D array). In our example, we access this buffer using row-major indexing.

**1. Row-wise access:**

- Accesses consecutive memory locations.
- Takes better advantage of spatial locality.
- Results in fewer cache misses.

**2. Column-wise access:**

- Jumps between distant memory locations.
- Makes less efficient use of cache lines.
- Can result in more cache misses.

**Conclusion:**

Row-wise access took approximately 24.73 ms, whereas column-wise access took 122.37 ms in this experiment.

This demonstrates how better cache locality can significantly improve program execution speed.


[Go To Top](#content)

---
