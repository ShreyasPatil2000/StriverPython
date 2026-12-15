class Solution {
    countDigits(n: number): number {
        let count: number = 0;
        if(n < 0)
            return -1;
        if(n === 0) 
            return 1;
        let num: number = n;
        while(num > 0) {
            num = Math.floor(num/10); 
            count += 1;
        }
        return count;
    }
}

const ob = new Solution();
console.log(ob.countDigits(23));

export {}