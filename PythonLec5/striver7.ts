class Solution{
    fib(n: number): number {
        if(n <= 1)
            return n;
        return this.fib(n-1) + this.fib(n-2);
    }
}
    
const ob = new Solution();
console.log(ob.fib(6));

export {};