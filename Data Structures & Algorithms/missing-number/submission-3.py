class Solution:
    def missingNumber(self, nums: List[int]) -> int:
        nums = sorted(nums)
        if nums[0] != 0:
            return 0
        q = deque([nums[0]])
        for i in range(1, len(nums)):
            ele = q.popleft()
            if ele + 1 != nums[i]:
                return ele + 1
            q.append(nums[i])

        return nums[-1] + 1
        