class Solution {
    countDigits(n: number): void {
        let count: number = 0;
        if(n < 0) {
            console.log(-1);
        }
        if(n === 0) {
            console.log(1);
        }
        let num: number = n;
        while(num > 0) {
            num = Math.floor(num/10); 
            count += 1;
        }
        console.log(count);
    }
}

const ob = new Solution();
ob.countDigits(23);

export {}