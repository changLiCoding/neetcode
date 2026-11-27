class Solution:
    def longestConsecutive(self, nums: List[int]) -> int:
        nums_set = set(nums)

        longest_sequence = 0
        
        # current_length = 0

        for num in nums:
            if (num - 1) not in nums_set:
                current_length = 0
                while (num + current_length) in nums_set:
                    current_length += 1
                longest_sequence = max(current_length, longest_sequence)
            # if (num + 1) in nums_set:
            #     current_length += 1
            #     start = num
            #     while start + 1 in nums_set:
            #         current
            # else:
            #     longest_sequence = max(current_length, longest_sequence)


            

        return longest_sequence