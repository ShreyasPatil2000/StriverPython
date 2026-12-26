class Solution {
    printNumbers(n: number): void {
        if (n === 0) 
            return;
        console.log(n);
        this.printNumbers(n - 1);
    }
}
        
const ob = new Solution();
ob.printNumbers(7);

export {};