class Solution {
    print(n: number | string): number | string {            
        return n;
    }
}

const ob = new Solution();
let name: string = 'skndasd';
console.log(ob.print(name));
console.log(ob.print(23));

export {};

// Constructor use case
// class Solution {
//     constructor(n) {
//         console.log(n);
//     }
// }

// const ob = new Solution();
// ob.print(23);