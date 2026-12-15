class Solution {
    reverseNumber(n: number): number {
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
            return -r_num;
        else 
            return r_num;
    }
}

const ob = new Solution();
console.log(ob.reverseNumber(9243));

export {}