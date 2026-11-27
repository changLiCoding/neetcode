class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const counter = {};

        for (var i in nums) {
            if (counter[nums[i]]) {
                counter[nums[i]]++
            } else {
                counter[nums[i]] = 1
            }
        }

        console.log('counter: ', counter)

        const flatArr = [];

        for (const [num, freq] of Object.entries(counter)) {
            console.log('num: ', num, 'freq: ', freq);
            flatArr.push({
                num,
                freq
            })
        }

        flatArr.sort((a, b) => b.freq - a.freq);

        console.log('flat array: ', flatArr);

        const res = [];

        for (var i = 0; i < flatArr.length; i++) {
            if (res.length === k) {
                return res
            } else {
                res.push(flatArr[i].num)
            }
        }

        return res
    }
}
