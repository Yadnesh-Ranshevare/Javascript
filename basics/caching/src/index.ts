// import autocannon from "autocannon";
// import type { Request, Options } from "autocannon";

// interface Endpoint {
//     path: string;
//     weight: number;
// }

// const endpoints: Endpoint[] = [
//     { path: "/", weight: 10 },
//     { path: "/api/products", weight: 25 },
//     { path: "/api/search?q=phone", weight: 15 },
//     { path: "/api/cart", weight: 7 },
// ];

// const popularProducts: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// function chooseWeighted(items: Endpoint[]): Endpoint {
//     const total = items.reduce((sum, item) => sum + item.weight, 0);

//     let random = Math.random() * total;

//     for (const item of items) {
//         random -= item.weight;

//         if (random < 0) {
//             return item;
//         }
//     }

//     return items[items.length - 1] ?? items[0]!;
// }

// function chooseProduct(): number {
//     // 70% popular products, 30% long-tail products
//     if (Math.random() < 0.7) {
//         return popularProducts[Math.floor(Math.random() * popularProducts.length)]!;
//     }

//     return Math.floor(Math.random() * 10000) + 11;
// }

// const options: Options = {
//     url: "http://localhost:3000",
//     connections: 50,
//     duration: 60,

//     requests: [
//         {
//             method: "GET",

//             setupRequest: (req: Request): Request => {
//                 const endpoint = chooseWeighted(endpoints);

//                 if (endpoint.path === "/api/products") {
//                     req.path = `/api/products/${chooseProduct()}`;
//                 } else {
//                     req.path = endpoint.path;
//                 }

//                 return req;
//             },
//         },
//     ],
// };

// autocannon(options, (error, result) => {
//     if (error) {
//         console.error("Load test failed:", error);
//         return;
//     }

//     console.log("Load test completed!");
//     console.log(result);
// });
