class Solution {
    mostFrequentElement(nums) {
        const mapper = new Map();
        for(const num of nums) {
            mapper.set(num, (mapper.get(num) ?? 0) + 1);
        }

        let res = -1;
        let maxCount = 0;

        for(const [num, count] of mapper.entries()) {
            if(count > maxCount || (count === maxCount && num < res)) {
                maxCount = count;
                res = num;
            }
        }

        return res;
    }
}

const ob = new Solution();
console.log(ob.mostFrequentElement([4, 5, 4, 4, 4, 4, 4, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3]));
