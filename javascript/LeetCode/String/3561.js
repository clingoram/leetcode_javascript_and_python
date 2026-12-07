/**
 * 3561. Resulting String After Adjacent Removals
 * 
 * Hints:Traverse the string from left to right and use a stack to perform the removals.
 * 
 * @param {string} s
 * @return {string}
 */
var resultingString = function(s) {
    /**
     * 給定小寫英文字母字串s，每次找出最左側且在字母表中相鄰的兩個字元並移除，兩側字元靠攏後重複操作，直到無法再消除為止。
      • 字母表視為環狀，因此a與z算相鄰。
      • 兩字元x、y相鄰的條件為：abs(ord(x) - ord(y))等於1或25。

      解題思路（Stack）
      1. 依序loop字串s的每個字元c。
      2. 若Stack不為空，且Stack頂端字元與c相鄰，就將Stack頂端彈出（代表這對相鄰字元被消除了）。
      3. 否則將c推入Stack。
      4. 遍歷結束後，Stack內剩下的字元依序串接即為答案。

     */
    let stack = [];
    for(let i = 0;i < s.length;++i){
      if(stack.length > 0){
        let diff = Math.abs(stack[stack.length - 1].charCodeAt(0) - s.charCodeAt(i));
        if(diff === 1 || diff === 25){
          stack.pop();
          continue;
        }
      }
      stack.push(s[i]);
    }
    return stack.join("");
};
let s = "abc";
/*
* "c"
**/
console.log(resultingString(s));