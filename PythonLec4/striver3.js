class Solution {
    isPalindrome(n) {
        c_num = n; 
        r_num = 0;
        if(n < 0) 
            return false;
        while(c_num > 0) {
            r = c_num % 10;
            r_num = 10 * r_num + r;
            c_num = Math.floor(c_num/10);
        }
        if(r_num === n)
            return true;
        else
            return false;
    }
}
        
const ob = new Solution();
console.log(ob.isPalindrome(999));