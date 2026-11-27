class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        hashMap = {}
        for i, value in enumerate(nums):
            theOtherValue = target - value
            if theOtherValue in hashMap:
                return [hashMap[theOtherValue], i]
            hashMap[value] = i

        return None