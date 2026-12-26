class Solution { 
    palindromeCheck(s: string, n: number, i: number): boolean {
        if(n <= 1)
            return true;
        if(i >= Math.floor(n/2))
            return true;
        if(s[i] !== s[n-1-i])
            return false;
        return this.palindromeCheck(s, n, i + 1);
    }
}
    
const ob = new Solution();
let s: string = "toria";
let n: number = s.length;
let i: number = 0;
console.log(ob.palindromeCheck(s, n, i));

export {};