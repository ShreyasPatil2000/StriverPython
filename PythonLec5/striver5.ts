class Solution{
    reverse(arr: number[], n: number, i: number): number[]{
        if(i >= Math.floor(n / 2))
            return arr;
        let temp: number = arr[i];
        arr[i] = arr[n-i-1];
        arr[n-i-1] = temp;
        return this.reverse(arr, n, i + 1)
    }
}

const ob = new Solution();
let arr: number[] = [1, 2, 3, 4, 5];
let n: number = arr.length;
let i: number = 0;
console.log(ob.reverse(arr, n, i));

export {};