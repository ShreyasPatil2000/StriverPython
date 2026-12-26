class Solution {
    NnumbersSum(n) {
        if (n === 1)
            return 1;
        return n + this.NnumbersSum(n - 1);
    }
}
        
const ob = new Solution();
console.log(ob.NnumbersSum(6));