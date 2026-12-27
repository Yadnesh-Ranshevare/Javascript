const SIZE: number = 4000;

// Contiguous memory allocation (1D array)
const arr: Float64Array = new Float64Array(SIZE * SIZE);

// Initialize array
for (let i = 0; i < arr.length; i++) {
    arr[i] = 1;
}

// 1. Good cache locality (row-wise)
function rowWise(): number {
    let sum: number = 0;

    for (let i = 0; i < SIZE; i++) {
        for (let j = 0; j < SIZE; j++) {
            // Convert 2D position (row, column) into a 1D index.
            // Formula: index = (row * numberOfColumns) + column
            //@ts-expect-error
            sum += arr[i * SIZE + j];
        }
    }

    return sum;
}

// 2. Poorer cache locality (column-wise)
function columnWise(): number {
    let sum: number = 0;

    for (let j = 0; j < SIZE; j++) {
        for (let i = 0; i < SIZE; i++) {
            // Convert 2D position (row, column) into a 1D index.
            // Formula: index = (row * numberOfColumns) + column
            //@ts-expect-error
            sum += arr[i * SIZE + j];
        }
    }

    return sum;
}

// Warm-up (helps reduce JIT compilation effects)
rowWise();
columnWise();

// Benchmark
console.time("Row-wise access");
rowWise();
console.timeEnd("Row-wise access");

console.time("Column-wise access");
columnWise();
console.timeEnd("Column-wise access");

/*
[24.73ms] Row-wise access
[122.37ms] Column-wise access
*/
