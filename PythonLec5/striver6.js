class Solution { 
    palindromeCheck(s, n, i) {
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
let s = "toria";
let n = s.length;
let i = 0;
console.log(ob.palindromeCheck(s, n, i));