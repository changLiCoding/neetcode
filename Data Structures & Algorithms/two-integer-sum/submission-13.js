class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {

        const map = new Map();
        for (const index in nums) {
            const numberLookingFor = target - nums[index];

            if (map.has(numberLookingFor)) {
                return [map.get(numberLookingFor), parseInt(index)]
            }

            map.set(nums[index], parseInt(index))
        }
        return []

        // const map = new Map();
        // for (let i = 0; i < nums.length; i++) {
        //     const numberLookingFor = target - nums[i];

        //     if (map.has(numberLookingFor)) {
        //         return [i, map.get(numberLookingFor)];
        //     }

        //     map.set(nums[i], i)
        // }

        // return []
    }
}
