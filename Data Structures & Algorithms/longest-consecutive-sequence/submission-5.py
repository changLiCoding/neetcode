class Solution:
    def longestConsecutive(self, nums: List[int]) -> int:

        numSet = set(nums)
        longest = 0
        for num in numSet:
            if num - 1 not in numSet:
                count = 1
                while num + 1 in numSet:
                    count += 1
                    num += 1
                longest = max(longest, count)
        return longest

        # numSet = set(nums)
        # longest = 0
        # for num in numSet:
        #     if num - 1 not in numSet:
        #         count = 1
        #         while num + 1 in numSet:
        #           count += 1
        #           num += 1
        #         longest = max(longest, count)
        # return longest

        # nums_set = set(nums)
        # longest_sequence = 0
        # for num in nums_set:
        #     if num - 1 not in nums_set:
        #         current = 1
        #         while num + 1 in nums_set:
        #             current += 1
        #             num += 1
        #         longest_sequence = max(current, longest_sequence)
        # return longest_sequence