class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        const n = nums.length;
        if (n === 1 && nums[0] === target) {
            return 0
        }
        let left = 0;
        let right = n - 1;

        while (left < right) {
            const mid = Math.floor(right - left);

            if (right - left == 1) {
                if (nums[right] === target) {
                    return right
                } else if (nums[left] === target) {
                    return left
                }
            }

            if (nums[mid] > target) {
                right = mid - 1
            } else if (nums[mid] < target) {
                left = mid + 1
            } else {
                return mid
            }
        }

        return -1
    }
}
