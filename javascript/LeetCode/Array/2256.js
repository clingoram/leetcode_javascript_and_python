/**
 * 2256. Minimum Average Difference
 * 
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function(nums) {
    // element i / element i's length - (other elements) / other elements's length
    let n = nums.length;
    let ans = 0 , total = nums.reduce((a, b) => a + b, 0);
    let left = 0 , minDiff = Infinity;
    for (let i = 0; i < n; i++) {
        left += nums[i];
        const leftAvg = Math.floor(left / (i + 1));

        let rightAvg = 0;
        if(i !== n - 1){
          rightAvg = Math.floor((total - left) / (n - i - 1));
        }
        const diff = Math.abs(leftAvg - rightAvg);
        if (diff < minDiff) {
          minDiff = diff;
          ans = i;
        }
    }
    return ans;
};
let nums = [2,5,3,9,5,3];
/*
Output: 3
Explanation:
- The average difference of index 0 is: |2 / 1 - (5 + 3 + 9 + 5 + 3) / 5| = |2 / 1 - 25 / 5| = |2 - 5| = 3.
- The average difference of index 1 is: |(2 + 5) / 2 - (3 + 9 + 5 + 3) / 4| = |7 / 2 - 20 / 4| = |3 - 5| = 2.
- The average difference of index 2 is: |(2 + 5 + 3) / 3 - (9 + 5 + 3) / 3| = |10 / 3 - 17 / 3| = |3 - 5| = 2.
- The average difference of index 3 is: |(2 + 5 + 3 + 9) / 4 - (5 + 3) / 2| = |19 / 4 - 8 / 2| = |4 - 4| = 0.
- The average difference of index 4 is: |(2 + 5 + 3 + 9 + 5) / 5 - 3 / 1| = |24 / 5 - 3 / 1| = |4 - 3| = 1.
- The average difference of index 5 is: |(2 + 5 + 3 + 9 + 5 + 3) / 6 - 0| = |27 / 6 - 0| = |4 - 0| = 4.
The average difference of index 3 is the minimum average difference so return 3.
*/
console.log(minimumAverageDifference(nums));