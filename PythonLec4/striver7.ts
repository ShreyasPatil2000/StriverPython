class Solution {
    isPrime(n: number): boolean {
        if(n <= 1)
            return false;
        if(n <= 3)
            return true;
        if(n % 2 == 0)
            return false;
        for(let i = 3; i <= Math.sqrt(n); i += 2) {
            if(n % i == 0)
                return false; 
        }
        return true;
    }
}
        
const ob = new Solution();
console.log(ob.isPrime(23));

export {};