class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        // let all = 1;
        // let zeroCount = 0;

        // for (var num of nums) {
        //     if (!num) {
        //         zeroCount++
        //     } else {
        //         all = all * num
        //     }
        // }

        // if (zeroCount > 1) {
        //     return Array(nums.length).fill(0);
        // }

        // const res = Array(nums.length).fill(1);

        // for (var i in nums) {
        //     if (nums[i] === 0) {
        //         res[i] = all
        //     } else if (nums[i] !== 0 && zeroCount === 1) {
        //         res[i] = 0
        //     } else {
        //         res[i] = all / nums[i]
        //     }
        // }

        // return res
        // const res = [];
        // for (let i = 0; i < nums.length; i ++) {
        //     const num = nums.reduce((acc, curr, index) => {
        //         if (index === i) {
        //             return acc;
        //         } else {
        //             return acc * curr
        //         }
        //     }, 1)

        //     res.push(num)
        // }

        // return res;

        let zeroCount = 0;
        let timeProduct = 1;

        nums.forEach((n) => {
            if (n === 0) {
                zeroCount++
            } else {
                timeProduct *= n
            }
        })

        if (zeroCount > 1) {
            return nums.map((_) => {
                return 0
            })
        }

        const res = [];

        nums.forEach((n) => {
            if (zeroCount > 0) {
                if (n === 0) {
                    res.push(timeProduct)
                } else {
                    res.push(0)
                }
            } else {
                res.push(timeProduct / n)
            }
        })

        return res
    }
}
