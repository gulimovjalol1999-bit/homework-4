//homeWork

//1-masala
// function longestPalindromicSubstring(s) {
//   let res = "";

//   for (let i = 0; i < s.length; i++) {
//     for (let [l, r] of [[i, i], [i, i + 1]]) {
//       while (l >= 0 && r < s.length && s[l] === s[r]) l--, r++;
//       if (r - l - 1 > res.length) res = s.slice(l + 1, r);
//     }
//   }

//   return res;
// }

// console.log(longestPalindromicSubstring("babad"));

//2-masala
// function rotateArray(arr, num) {
//   num %= arr.length
//   return arr.slice(num).concat(arr.slice(0, num))
// }

// console.log(rotateArray([1, 2, 3, 4, 5], 3));

//3-masala
// function twoSum(arr, num) {
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] + arr[j] === num) {
//         return [i, j];
//       }
//     }
//   }
// }

// console.log(twoSum([2, 7, 11, 15, 8], 9));

//4-masala
// function sumArray(arr, n) {
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
//     if (sum === n) {
//       return true;
//     }
//   }
//   return false;
// }

// console.log(sumArray([2, 4, 1], 7));
// console.log(sumArray([2, 4, 2], 7));
// console.log(sumArray([2, 4, 2, 3], 7));
// console.log(sumArray([5, 2], 7));

//5-masala
// function includesArray(arr1, arr2) {
//   let result = [];
//     for (let i = 0; i < arr1.length; i++) {
//         if (!arr2.includes(arr1[i])) {
//             result.push(arr1[i])
//         }

//     }
//     for (let j = 0; j < arr2.length; j++) {
//         if (!arr1.includes(arr2[j])) {
//             result.push(arr2[j])
//         }

//     }
//   return result;
// }

// console.log(includesArray([2, 4, 1], [2, 3, 8]));

//6-masala
// function mostFrequentElement(arr) {
//   let freq = {};
//   let count = 0;
//   let maxElement;

//   for (const num of arr) {
//     freq[num] = (freq[num] || 0) + 1;
//     if (freq[num] > count) {
//       count = freq[num];
//       maxElement = num;
//     }
//   }
//   return freq
// }

// console.log(mostFrequentElement([1, 3, 1, 3, 2, 1]));


//7-masala
// function increementDigits(str) {
// return str
//     .split("")
//     .map(c => c >= "0" && c <= "9" ? (parseInt(c)+1)%10 : c)
//     .join("")
// }

// console.log(increementDigits("abc123")); 


// function increementDigits(str) {
// let result = ""
// for (const char of str) {
//     if (char >= "0" && char <= "9") {
//         num = (parseInt(char)+1)%10
//         result += num
//     }else{
//        result += char
//     }
// }
// return result
// }

// console.log(increementDigits("abc123"));


//8-masala
// function longestIncreasingSubarray(arr) {
// let maxlen = 0, currentlen = 0
// for (let i = 0; i < arr.length; i++) {    
//   currentlen = (i > 0 && arr[i] > arr[i-1]) ? currentlen + 1 : 1
//   if (currentlen > maxlen) {
//     maxlen = currentlen
//   }
// }
// return maxlen
// }

// console.log(longestIncreasingSubarray([10, 20 , 30, 10, 40, 50 ,52, 55, 6])); 


//9-masala
// function countOccurences(arr) {
// let freq = {}

// for (const num of arr) {
//     freq[num] = (freq[num] || 0) + 1
// }
// return freq
// }

// console.log(countOccurences([1, 2, 2, 3, 4, 4, 4, 5])); 


//10-masala
// function matrixSum(matrix) {
//     return matrix.flat().reduce((a, b) => a + b);
// }

// console.log(matrixSum([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));

