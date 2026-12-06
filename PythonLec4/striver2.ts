class Solution {
    reverseNumber(n: number): void {
        let c_num: number = n; 
        let r_num: number = 0;
        if(n < 0) 
            c_num = -c_num;
        while(c_num > 0) {
            let r: number = c_num % 10;
            r_num = 10 * r_num + r;
            c_num = Math.floor(c_num/10);
        }
        if(n < 0)
            console.log(-r_num);
        else 
            console.log(r_num);
    }
}

const ob = new Solution()
ob.reverseNumber(9243)

export {}