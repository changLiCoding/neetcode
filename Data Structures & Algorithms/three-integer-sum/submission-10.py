class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:
        nums.sort()
        res = []
        n = len(nums)
        # for i in range(n):
        #     if i > 0 and nums[i] == nums[i -1]:
        #         continue

        #     left = i + 1
        #     right =  n - 1
        #     while left < right:
        #         print(nums[i], nums[left], nums[right])
        #         current_sum = nums[i] + nums[right] + nums[left]
        #         if current_sum == 0:
        #             res.append([nums[i], nums[left], nums[right]])
        #             while left < right and nums[left] == nums[left + 1]:
        #                 left += 1

        #             while left < right and nums[right] == nums[right - 1]:
        #                 right -= 1
        #             left += 1
        #             right -= 1
        #         elif current_sum > 0:
        #             right -= 1
        #         else:
        #             left += 1

        for i in range(n):
            if i > 0 and nums[i] == nums[i - 1]:
                continue

            left, right = i + 1, n - 1

            while left < right:
                current_sum = nums[i] + nums[left] + nums[right]

                if current_sum == 0:
                    res.append([nums[i], nums[left], nums[right]])

                    while left < right and nums[left] == nums[left + 1]:
                        left += 1
                    while left < right and nums[right] == nums[right - 1]:
                        right -= 1

                    right -= 1
                    left += 1

                elif current_sum > 0:
                    right -= 1

                else:
                    left += 1

                # else:

                #     res.append([nums[n], nums[left], nums[right]])


        return res



