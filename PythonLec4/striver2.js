class Solution {
    reverseNumber(n) {
        let c_num = n; 
        let r_num = 0;
        if(n < 0) 
            c_num = -c_num;
        while(c_num > 0) {
            let r = c_num % 10;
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