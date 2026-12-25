class Solution {
    GCD(n1, n2) {
        if(n1 < n2) {
            let temp = 0;
            temp = n1;
            n1 = n2;
            n2 = temp;
        }
        while(n2 != 0) {
            let temp = 0;
            temp = n1;
            n1 = n2;
            n2 = temp % n2;
            // n1, n2 = n2, n1 % n2;
        }
        return n1;
    }
}
        
const ob = new Solution();
console.log(ob.GCD(63, 9));