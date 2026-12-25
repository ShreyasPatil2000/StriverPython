class Solution{
    counter(n: number): number {
        let t: number = 0;
        while(n !==  0) {
            n = Math.floor(n/10);
            t += 1;
        }
        return t;
    }
    
    isArmstrong(n: number): boolean {
        let c_num: number = n;
        let count: number = this.counter(c_num);
        let sum: number = 0;
        while(c_num !== 0) {
            let r: number = c_num % 10;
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

export {}