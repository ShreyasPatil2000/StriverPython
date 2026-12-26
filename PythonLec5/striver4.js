class Solution {
    factorial(n) {
        if (n === 1)
            return 1;
        return n * this.factorial(n - 1);
    }
}
        
const ob = new Solution();
console.log(ob.factorial(6));