class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums, k) {
        const res = [];

        const current = nums.slice(0, k);

        for (let l = 0; l < nums.length - k + 1; l++) {
            const max = Math.max(...current);
            res.push(max)

            current.shift(nums[l]);
            current.push(nums[l + k])

        }

        return res;
    }


}
