const arr = [1, 2, 3, 4, 5];
console.log("Initial:", arr);

// Add element
arr.push(6);
console.log("After push(6):", arr);

// Remove last element
arr.pop();
console.log("After pop():", arr);

// Remove first element
arr.shift();
console.log("After shift():", arr);

// Add element at start
arr.unshift(0);
console.log("After unshift(0):", arr);

// Find element
const found = arr.find(x => x === 3);
console.log("Found 3:", found);

// Filter elements
const filtered = arr.filter(x => x > 2);
console.log("Filtered > 2:", filtered);

// Map elements
const mapped = arr.map(x => x * 2);
console.log("Mapped * 2:", mapped);

// Check if all elements are > 0
const allPositive = arr.every(x => x > 0);
console.log("All > 0:", allPositive);

// Check if some elements are > 4
const someGreaterThan4 = arr.some(x => x > 4);
console.log("Some > 4:", someGreaterThan4);

// Reduce (sum)
const sum = arr.reduce((acc, val) => acc + val, 0); // 14
console.log("Sum:", sum);


const fruits = ["Apple", "Banana", "Cherry"];
console.log("Initial:", fruits);

// Add element (push)
fruits.push("Mango");
console.log("After push('Mango'):", fruits);

// Remove last element (pop)
fruits.pop();
console.log("After pop():", fruits);

// Get length
console.log("Length:", fruits.length);

// Insert at position 1 (splice)
fruits.splice(1, 0, "Orange"); // Insert "Orange" at index 1
console.log("After inserting 'Orange' at position 1:", fruits);

// Convert to string
const fruitsString = fruits.toString();
console.log("To string:",fruitsString);