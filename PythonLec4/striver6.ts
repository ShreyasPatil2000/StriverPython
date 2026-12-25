class Solution {
    divisors(n: number): number[] {
        let divisors = [1];
        for(let i=2; i<=Math.floor(n/2); i++) {
            if(n % i === 0)
                divisors.push(i);
        }
        divisors.push(n);
        return divisors;
    }
}
    
const ob = new Solution();
console.log(ob.divisors(81));

export {}