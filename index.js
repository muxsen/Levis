// 1. Eng uzun palindrom substring
let s = "babad";
let start = 0, maxLen = 1;

for (let i = 0; i < s.length; i++) {
  let l = i, r = i;
  while (l >= 0 && r < s.length && s[l] === s[r]) {
    if (r - l + 1 > maxLen) {
      start = l;
      maxLen = r - l + 1;
    }
    l--; r++;
  }

  l = i; r = i + 1;
  while (l >= 0 && r < s.length && s[l] === s[r]) {
    if (r - l + 1 > maxLen) {
      start = l;
      maxLen = r - l + 1;
    }
    l--; r++;
  }
}
console.log(s.substring(start, start + maxLen)); 

// 2. Array rotate
let arr = [1, 2, 3, 4, 5];
let k = 2 % arr.length;
let rotated = arr.slice(k).concat(arr.slice(0, k));
console.log(rotated); 

// 3. Two sum
let nums = [2, 7, 11, 15];
let target = 9;
let map = new Map();
let res = [];
for (let i = 0; i < nums.length; i++) {
  let diff = target - nums[i];
  if (map.has(diff)) {
    res = [map.get(diff), i];
    break;
  }
  map.set(nums[i], i);
}
console.log(res); 


// 4. Array elementlar yig’indisi
let arr2 = [2, 4, 1];
let n = 7;
let sum = arr2.reduce((a, b) => a + b, 0);
console.log(sum === n); // true

arr2 = [2, 4, 2];
n = 7;
sum = arr2.reduce((a, b) => a + b, 0);
console.log(sum === n) 

// 5. Ikki array o’rtasidagi farq
let a1 = [2, 4, 1];
let a2 = [2, 3, 8];
let diff = [
  ...a1.filter(x => !a2.includes(x)),
  ...a2.filter(x => !a1.includes(x))
];
console.log(diff); 

// 6. Eng ko’p uchraydigan element
let arr3 = [1, 3, 1, 3, 2, 1];
let freq = {};
let maxCount = 0, mostFrequent;

for (let num of arr3) {
  freq[num] = (freq[num] || 0) + 1;
  if (freq[num] > maxCount) {
    maxCount = freq[num];
    mostFrequent = num;
  }
}
console.log(mostFrequent); 
