# Content
1. [Introduction](#introduction)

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

In typical applications, databases and caches use storage differently.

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