class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        // const counter = {};

        // for (var i in nums) {
        //     if (counter[nums[i]]) {
        //         counter[nums[i]]++
        //     } else {
        //         counter[nums[i]] = 1
        //     }
        // }

        // console.log('counter: ', counter)

        // const flatArr = [];

        // for (const [num, freq] of Object.entries(counter)) {
        //     console.log('num: ', num, 'freq: ', freq);
        //     flatArr.push({
        //         num,
        //         freq
        //     })
        // }

        // flatArr.sort((a, b) => b.freq - a.freq);

        // console.log('flat array: ', flatArr);

        // const res = [];

        // for (var i = 0; i < flatArr.length; i++) {
        //     if (res.length === k) {
        //         return res
        //     } else {
        //         res.push(flatArr[i].num)
        //     }
        // }

        // return res

        const counter = new Map();

        nums.forEach((v) => {
            if (!counter.has(v)) {
                counter.set(v, 0)
            }

            const current = counter.get(v);
            counter.set(v, current + 1)
        })

        const bucket = [];

        nums.forEach((n) => {
            bucket.push([])
        })


        for (const [k, v] of counter) {
            const index = v - 1;

            bucket[index].push(k)
        }
        bucket.reverse()

        console.log(bucket)
        const res = [];

        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i].length === 0) continue

            for (let j = 0; j < bucket[i].length; j++) {
                if (res.length === k) break;
                res.push(bucket[i][j])
            }

            if (res.length === k) break;

        }
        return res
    }
}
