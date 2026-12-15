class Solution {
    isPalindrome(n: number): boolean {
        let c_num: number = n; 
        let r_num: number = 0;
        if(n < 0) 
            return true;
        while(c_num > 0) {
            let r: number = c_num % 10;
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

export {}