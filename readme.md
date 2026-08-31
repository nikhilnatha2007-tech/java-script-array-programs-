# Array Operations Assignment

This is my assignment where I created JavaScript functions that take an array and perform some basic operations on it.

## What it does

The script does 3 main things with an array:

1. Finds the maximum number in the array
2. Calculates the sum of all the elements
3. Counts how many odd numbers are in the array

I also made a dummy array to test everything and logged the results to the console using `console.log`.

## Files

- `index.html` - just a basic html file that links to the script
- `script.js` - this is where all the actual code is
- `style.css` - empty for now, wasn't really needed for this assignment

## How I built it

The instructions asked me to use different types of functions, so I tried to mix it up instead of just using one style everywhere:

- `findMaximum` - regular function declaration
- `calculateSum` - arrow function
- `countOddNumbers` - anonymous function expression (assigned to a const)

Each function takes the array as a parameter and loops through it to do its job (max, sum, odd count).

## Test array

```js
const dummyArray = [12, 7, 25, 4, 9, 18, 33, 6, 21, 10];
```

## How to run it

Just open `index.html` in the browser and check the console (right click > Inspect > Console), or run `script.js` directly in Node.

## Output

```
Array: [12, 7, 25, 4, 9, 18, 33, 6, 21, 10]
Maximum number: 33
Sum of all elements: 145
Count of odd numbers: 4
```
