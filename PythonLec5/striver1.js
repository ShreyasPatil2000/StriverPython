class Solution{
    printNumbers(i, n){
        if(i > n)
            return
        console.log(i);
        this.printNumbers(i + 1, n)
    }
}
        
const ob = new Solution();
ob.printNumbers(1, 7);