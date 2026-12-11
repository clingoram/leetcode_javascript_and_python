/**
 * 2295. Replace Elements in an Array
 * 
 * replace the number operations[i][0] with operations[i][1]
 * 
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
    /*
    operations[i][0] exists in nums.
    operations[i][1] does not exist in nums.
    */
   // Trick in storing nums in HashTable as [value: index] and then get index and replace value as nums[index].
    let hashTable= new Map();
    for(let i = 0;i < nums.length;++i) {
      hashTable.set(nums[i],i);
    }
    // console.log(hashTable)
    for(const [x,y] of operations){
      const index = hashTable.get(x);
      nums[index] = y;
      hashTable.delete(x);
      hashTable.set(y, index);
    }
    return nums;
};
let nums = [1,2,4,6], operations = [[1,3],[4,7],[6,1]];
/*
Output: [3,2,7,1]
Explanation: We perform the following operations on nums:
- Replace the number 1 with 3. nums becomes [3,2,4,6].
- Replace the number 4 with 7. nums becomes [3,2,7,6].
- Replace the number 6 with 1. nums becomes [3,2,7,1].
We return the final array [3,2,7,1].
*/
console.log(arrayChange(nums,operations));