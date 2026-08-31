
function findMaximum(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

const calculateSum = (arr) => {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
};


const countOddNumbers = function(arr) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 !== 0) {
            count++;
        }
    }
    return count;
};

const dummyArray = [12, 7, 25, 4, 9, 18, 33, 6, 21, 10];


console.log("Array:", dummyArray);
console.log("Maximum number:", findMaximum(dummyArray));
console.log("Sum of all elements:", calculateSum(dummyArray));
console.log("Count of odd numbers:", countOddNumbers(dummyArray));