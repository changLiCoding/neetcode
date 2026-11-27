class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        max_profit = 0
        n = len(prices)
        # for i in range(0, n -1):
        #     for j in range(i + 1, n):
        #        diff = prices[j] - prices[i]

        #        max_profit = max(max_profit, diff) 

        buy = 0
        sell = 1

        while buy < sell and sell < n:
            if prices[buy] < prices[sell]:
                current = prices[sell] - prices[buy]
                max_profit = max(current, max_profit)
                sell += 1
            elif prices[buy] > prices[sell]:
                buy = sell
                sell +=  1

            else:

                sell += 1



        return max_profit
        