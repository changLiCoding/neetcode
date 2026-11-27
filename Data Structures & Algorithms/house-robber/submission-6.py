class Solution:
    def rob(self, nums: List[int]) -> int:
        # rob1, rob2 = 0, 0
        # for num in nums:
        #     temp = max(num + rob1, rob2)
        #     rob1 = rob2
        #     rob2 = temp

        # return rob2

        # n = len(nums)
        # if n == 0: return nums[0]
        # if n == 1: return max(nums[0], nums[1])

        # def helper(i):
        #     if i == 0: return nums[0]
        #     if i == 1: return max(nums[0], nums[1])
        #     return max((nums[i] + helper(i - 2)), helper(i - 1))



        # return helper(n - 1)

        n = len(nums)
        if n == 0: return 0
        if n == 1: return nums[0]
        max_map = {0: nums[0], 1: max(nums[0], nums[1])}

        for i in range(2, n):
            if i in max_map:
                return max_map[i]

            max_map[i] = max((nums[i] + max_map[i - 2]) , max_map[i - 1])

        return max_map[n - 1]