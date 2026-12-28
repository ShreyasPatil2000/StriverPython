class Solution {
    countFrequencies(nums: number[]): [number, number][] {
        const mapper = new Map<number, number>();
        for (const num of nums) {
            mapper.set(num, (mapper.get(num) ?? 0) + 1);
        }
        // const count_list: [number, number][] = [];
        // for (const [key, value] of mapper.entries()) {
        //     count_list.push([key, value]);
        // }
        // return count_list;
        console.log(mapper);
        return [...mapper];
    }
}

const ob = new Solution();
console.log(ob.countFrequencies([1, 2, 2, 3, 3, 3, 4, 4]));

export {};