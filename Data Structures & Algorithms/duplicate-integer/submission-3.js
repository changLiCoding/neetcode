class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
    //     const map = {};

    //     for (var i in nums) {
    //         if (map[nums[i]] || map[nums[i]] === 0) {
    //             return true
    //         } else {
    //             map[nums[i]] = i
    //         }
    //     }
    //     return false
    // }

    const newSet = new Set(nums);

    return newSet.size !== nums.length

    }
}
