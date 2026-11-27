class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
    // let l = 0, r = nums.length - 1, min = nums[0];

    // while (l <= r) {
    //     console.log(min)
    //   if (nums[l] <= nums[r]) {
    //     min = Math.min(min, nums[l]);
    //     break;
    //   }

    //   const mid = Math.floor((l + r) / 2);
    //   console.log('mid: ', mid)
    //   min = Math.min(min, nums[mid]);

    //   if (nums[mid] >= nums[l]) {
    //     l = mid + 1;
    //   } else {
    //     r = mid - 1;
    //   }
    // }

    // return min;
    let l = 0, r = nums.length - 1, min = nums[0];

    while (l <= r) {
        const mid = Math.floor((l + r) / 2);

        if (nums[l] <= nums[r]) {
            min = Math.min(min, nums[l]);
            break;
        }

        min = Math.min(min, nums[mid]);

        if (nums[l] <= nums[mid]) {
            l = mid + 1;
        } else {
            r = mid - 1;
        }
    }

    return min;
    }
}
