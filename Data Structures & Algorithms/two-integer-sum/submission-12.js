class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        // const map = new Map();
        // for (let i = 0; i < nums.length; i++) {
        //     const numberLookingFor = target - nums[i];

        //     if (map.has(numberLookingFor)) {
        //         return [i, map.get(numberLookingFor)];
        //     }

        //     map.set(nums[i], i)
        // }

        // return []

        const map = {};

        for (let i = 0; i < nums.length; i++) {
            const numberToFound = target - nums[i];

            if (map[numberToFound] !== undefined) {
                return [i, map[numberToFound]]
            }

            map[nums[i]] = i
        }

        return []
    }
}
