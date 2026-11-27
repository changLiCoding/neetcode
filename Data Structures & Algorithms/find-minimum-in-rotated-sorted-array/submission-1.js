class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        let min = nums[0];

        let l = 0, r = nums.length - 1;

        while (l <= r) {
            // sorted array
            if (nums[l] <= nums[r]) {
                min = Math.min(min, nums[l]);
                break;
            }

            const mid = Math.floor((r + l) / 2 );

            if (nums[mid] >= nums[l]) {
                l = mid + 1;

            } else {
                r = mid - 1
                min = Math.min(min, nums[mid])
            }
        }

        return min;
    }
}
