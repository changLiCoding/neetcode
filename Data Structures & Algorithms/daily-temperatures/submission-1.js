class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        const res = [];

        for (let i = 0; i < temperatures.length; i++) {
            let j = i + 1;
            while (j < temperatures.length && temperatures[i] >= temperatures[j]) {
                j++;
            }

            if (j === temperatures.length) {
                res.push(0);

            } else {
                res.push(j - i)
            }

        }

        return res;
    }
}
