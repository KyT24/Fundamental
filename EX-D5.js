//SLIDE 1

//1

function getStatsWithSort(arr) {
    const sorted = [...arr].sort((a, b) => a - b);
    const lowest = sorted[0];
    const highest = sorted[sorted.length - 1];
    const sum = arr.reduce((total, num) => total + num, 0);
    const average = sum / arr.length;

    return { lowest: lowest, highest: highest, average: average };
}

console.log(getStatsWithSort([12, 5, 23, 18, 4, 45, 32]));
// { lowest: 4, highest: 45, average: 19.857142857142858 }

function getStatsWithoutSort(arr) {
    let lowest = arr[0];
    let highest = arr[0];
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < lowest) {
            lowest = arr[i];
        }
        if (arr[i] > highest) {
            highest = arr[i];
        }
        sum += arr[i];
    }

    const average = sum / arr.length;

    return { lowest: lowest, highest: highest, average: average };
}

console.log(getStatsWithoutSort([12, 5, 23, 18, 4, 45, 32]));
// { lowest: 4, highest: 45, average: 19.857142857142858 }

//2
function joinWithAnd(arr) {
    if (arr.length === 1) return arr[0];

    const allButLast = arr.slice(0, arr.length - 1); // everything except the last word
    const last = arr[arr.length - 1];

    return allButLast.join(",") + ", and " + last;
}

console.log(joinWithAnd(["apple", "banana", "cherry", "date"]));
// "apple,banana,cherry, and date"

//3
function secondSmallest(arr) {
    const sorted = [...arr].sort((a, b) => a - b);
    return sorted[1];
}

console.log(secondSmallest([5, 2, 8, 1, 9])); // 2

//4
function CombineArrays(arr1, arr2) {
       let result = [];

    for (let i = 0; i < arr1.length; i++) {
        result.push(arr1[i] + arr2[i]);
    }

    return result;
}

console.log(CombineArrays([3, 1, 4], [2, 5, 0]));// [5, 6, 4]

//5
function addIfNotExists(arr, newElement) {
    if (!arr.includes(newElement)) {
        arr.push(newElement);
    }
    return arr;
}

console.log(addIfNotExists([1, 2, 3, 4], 4)); // [1, 2, 3, 4]
console.log(addIfNotExists([1, 2, 3, 4], 7)); // [1, 2, 3, 4, 7]

//SLIDE 2

//1
function sumNumbers(mixedArray) {
    let sum = 0;

    for (let i = 0; i < mixedArray.length; i++) {
        if (typeof mixedArray[i] === "number") {
            sum += mixedArray[i];
        }
    }

    return sum;
}

console.log(sumNumbers(["3", 1, "string", null, false, undefined, 2])); // 3