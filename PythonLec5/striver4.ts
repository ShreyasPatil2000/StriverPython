class Solution {
    factorial(n: number): number {
        if (n === 1)
            return 1;
        return n * this.factorial(n - 1);
    }
}
        
const ob = new Solution();
console.log(ob.factorial(6));

export {};