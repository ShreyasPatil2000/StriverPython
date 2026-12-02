class Solution {
    print(n: number | string): void {            
        console.log(n);
    }
}

const ob = new Solution();
let name: string = 'skndasd';
ob.print(name);
ob.print(23);

export {};

// Constructor use case
// class Solution {
//     constructor(n) {
//         console.log(n);
//     }
// }

// const ob = new Solution();
// ob.print(23);