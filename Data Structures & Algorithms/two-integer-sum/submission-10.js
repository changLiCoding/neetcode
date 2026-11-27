class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {

        // const map = {};

        // for (var i = 0; i < nums.length; i++) {
        //     const numToFind = target - nums[i]

        //     console.log('numToFind: ', numToFind, 'map: ', map)
            

        //     if (map[numToFind] === undefined) {
        //         map[nums[i]] = i
        //     } else {
        //         return [i, map[numToFind]]
        //     }
        // }

        // return [];

        const map = new Map();
        for (let i = 0; i < nums.length; i++) {
            const numberNeeded = target - nums[i];

            if (map.has(numberNeeded)) {
                return [i, map.get(numberNeeded)]
            }


            map.set(nums[i], i);
        }

        return [];
    }
}
