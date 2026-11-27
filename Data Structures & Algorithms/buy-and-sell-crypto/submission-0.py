class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        max_profit = 0
        n = len(prices)
        for i in range(0, n -1):
            for j in range(i + 1, n):
               diff = prices[j] - prices[i]

               max_profit = max(max_profit, diff) 

        return max_profit
        