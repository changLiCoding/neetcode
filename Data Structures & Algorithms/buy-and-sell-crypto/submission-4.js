class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        // let max = 0;

        // let l = 0;
        // let r = 1;

        // while (r < prices.length && l < r) {
        //     const profit = prices[r] - prices[l]
        //     max = Math.max(max, profit);

        //     if (prices[l] > prices[r]) {
        //         l = r;
        //         r++;
        //     } else {
        //         r++;
        //     }
        // }

        // return max;

        let max = 0;

        for (let i = 0; i < prices.length; i++) {
            for (let j = i + 1; j < prices.length; j++) {
                const revenue = prices[j] - prices[i];

                max = Math.max(max, revenue)
            }
        }

        return Math.max(max, 0)
    }
}
