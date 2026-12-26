class Solution{
    reverse(arr, n, i) {
        if(i >= Math.floor(n / 2))
            return arr;
        let temp = arr[i];
        arr[i] = arr[n-i-1];
        arr[n-i-1] = temp;
        return this.reverse(arr, n, i + 1)
    }
}

const ob = new Solution();
let arr = [1, 2, 3, 4, 5]
let n = arr.length;
let i = 0;
console.log(ob.reverse(arr, n, i));