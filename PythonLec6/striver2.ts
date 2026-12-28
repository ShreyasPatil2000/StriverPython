class Solution {
    mostFrequentElement(nums: number[]): number {
        const mapper = new Map<number, number>();
        for(const num of nums) {
            mapper.set(num, (mapper.get(num) ?? 0) + 1);
        }

        let res = -1;
        let maxCount = 0;

        for(const [num, count] of mapper.entries()) {
            if(count > maxCount || (count === maxCount && num < res)) {
                res = num;
                maxCount = count;
            }
        }

        return res;
    }
}

const ob = new Solution();
console.log(ob.mostFrequentElement([4, 5, 4, 4, 4, 4, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3]));

export {};