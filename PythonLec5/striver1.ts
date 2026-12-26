class Solution{
    printNumbers(i: number, n: number): void {
        if(i > n)
            return
        console.log(i);
        this.printNumbers(i + 1, n)
    }
}
        
const ob = new Solution();
ob.printNumbers(1, 7);

export {};