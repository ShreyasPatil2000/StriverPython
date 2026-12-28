class Solution {
    countFrequencies(nums) {
        const mapper = new Map();
        for (const i of nums) {
            mapper.set(i, (mapper.get(i) || 0) + 1);
        }
        const count_list = [];
        for (const [key, value] of mapper.entries()) {
            count_list.push([key, value]);
        }
        return count_list;
    }
}

const ob = new Solution();
console.log(ob.countFrequencies([1, 2, 2, 3, 3, 3, 4, 4]));