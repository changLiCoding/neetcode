class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {

        // let sell = 1;
        // let max = 0;
        // let buy = 0
        // while (buy < sell && sell < prices.length) {
        //     const profit = prices[sell] - prices[buy];
        //     if (profit > 0) {
        //         max = Math.max(max, profit);
        //         sell++
        //     } else {
        //         buy = sell
        //         sell++
        //     }
        // }
        // return max



        let buy = 0;
        let sell = 1;
        let max = 0
        while (buy < sell && sell < prices.length) {
            const profile = prices[sell] - prices[buy];
            if (profile > 0) {
                max = Math.max(max, profile)
                sell++
            } else {
                buy = sell
                sell++
            }
        }

        return max











        // let max = 0
        // let sell = 1;
        // let buy = 0;
        // while (buy < sell && buy < prices.length) {
        //     const profit = prices[sell] - prices[buy];

        //     if (profit >= 0) {
        //         max = Math.max(max, profit);
        //         sell++
        //     } else {
        //         buy = sell;
        //         sell++
        //     }
        // }
        // return max
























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

        // let max = 0;

        // for (let i = 0; i < prices.length; i++) {
        //     for (let j = i + 1; j < prices.length; j++) {
        //         const revenue = prices[j] - prices[i];

        //         max = Math.max(max, revenue)
        //     }
        // }
        // return Math.max(max, 0)

        // let max = 0;
        // let buy = 0;
        // let sell = 1;

        // while (sell < prices.length && sell > buy) {
        //     const revenue = prices[sell] - prices[buy]

        //     if (revenue >= 0) {
        //         max = Math.max(max, revenue);
        //         sell++
        //     } else {
        //         buy = sell;
        //         sell++
        //     }
        // }
        // return max
    }
}
