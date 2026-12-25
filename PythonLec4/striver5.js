class Solution{
    counter(n) {
        let t = 0;
        while(n !==  0) {
            n = Math.floor(n/10);
            t += 1;
        }
        return t;
    }
    
    isArmstrong(n) {
        let c_num = n;
        let count = this.counter(c_num);
        let sum = 0;
        while(c_num !== 0) {
            let r = c_num % 10;
            sum += Math.pow(r, count);
            c_num = Math.floor(c_num/10);
        }
        if(sum === n)
            return true;
        else
            return false;
    }
}
    
const ob = new Solution();
console.log(ob.isArmstrong(153));