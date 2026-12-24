class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums.sort((a, b) => a - b);
        let i = 0; 
        const res = []
        // console.log('nums: ', nums)
        while (i < nums.length) {
            if (nums[i] > 0) break
            if (i > 0 && nums[i] === nums[i -1]) {
                i++
                continue
            }

            let l = i + 1;
            let r = nums.length - 1;
            while (r > l) {
                const sum = nums[i] + nums[l] + nums[r]
                // console.log('sum: ', sum)
                if (sum === 0) {
                    res.push([nums[i], nums[l], nums[r]])
                    l++
                    r--
                    while (nums[l] === nums[l-1]) {
                        l++
                    }
                } else if (sum < 0) {
                    l++
                } else {
                    r--
                }
            }
            i++
        }
        return res


        // nums.sort((a, b) => a - b);
        // const res = [];
        // console.log('nums: ', nums)

        // for (var i in nums) {
        //     if (nums[i] > 0) break;
        //     if (i > 0 && nums[i] === nums[i - 1]) continue;

        //     let left = i + 1;
        //     let right = nums.length - 1;

        //     while (left < right) {
        //         const sum = nums[i] + nums[left] + nums[right];

        //         if (sum < 0) {
        //             left++
        //         } else if (sum > 0) {
        //             right--
        //         } else {
        //             res.push([nums[i], nums[left], nums[right]])
        //             right--
        //             left++
        //             while (left < right && nums[left] === nums[left - 1]) {
        //                 left++;
        //             }
        //         }
        //     }

        // } 
        // return res;
        // nums.sort((a, b) => a - b);
        // const res = [];

        // let i = 0;
        // while (i < nums.length) {
        //     if (nums[i] > 0) break
        //     while (i > 0 && nums[i] === nums[i - 1]) i++

        //     let l = i + 1;
        //     let r = nums.length - 1;

        //     while (l < r) {
        //         const sum = nums[i] + nums[l] + nums[r];
        //         if (sum > 0) {
        //             r--
        //         } else if (sum < 0) {
        //             l++
        //         } else {
        //             res.push([nums[i], nums[l], nums[r]]);
        //             l++;
        //             r--;

        //             while (l < r && nums[l] === nums[l - 1]) {
        //                 l++
        //             }
        //         }

        //     }
        //     i++
        // }


        // return res

        // const res = [];
        // nums.sort((a, b) => a - b)
        // let i = 0;
        // while (i < nums.length) {
        //     if (nums[i] > 0) break;
        //     while (nums[i] === nums[i - 1]) i++
        //     let l = i + 1;
        //     let r = nums.length - 1;

        //     while (l < r) {
        //         const temp = nums[i] + nums[l] + nums[r];

        //         if (temp > 0) {
        //             r--
        //         } else if (temp < 0) {
        //             l++
        //         } else {
        //             res.push([nums[i], nums[l], nums[r]])
        //             r--
        //             l++

        //             while (nums[l] === nums[l - 1]) {
        //                 l++
        //             }
        //         }
        //     }
        //     i++
        // }

        // return res;

        // nums.sort((a, b) => a - b)
        // const res = [];
        // let i = 0;
        // while (i < nums.length) {
        //     if (nums[i] > 0) break
        //     while (nums[i] === nums[i - 1]) i++

        //     let l = i + 1;
        //     let r = nums.length - 1;
        //     while (l < r) {
        //         const value = nums[i] + nums[l] + nums[r];
        //         if (value < 0) {
        //             l++
        //         } else if (value > 0) {
        //             r--
        //         } else {
        //             res.push([nums[i], nums[l], nums[r]]);
        //             r--
        //             l++
        //             while (l < r && nums[l] === nums[l - 1]) {
        //                 l++
        //             }

        //         }
        //     }
        //     i++
        // }

        // return res
    }
}
