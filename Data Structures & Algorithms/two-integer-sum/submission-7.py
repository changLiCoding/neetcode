class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:


        # map = defaultdict(int)
        # n = len(nums)
        # for i in range(0, n, 1):
        #     targetNum = target - nums[i]
        #     if (targetNum in map):
        #         return [map[targetNum], i]
        #     map[nums[i]] = i
        # return None

        # map = defaultdict(int)
        # for i in range(len(nums)):
        #     anotherN = target - nums[i]
        #     if anotherN in map:
        #         return [map[anotherN], i]
        #     map[nums[i]] = i
        # return None
        
        # map = {}
        # for i, val in enumerate(nums):
        #     key = target - val
        #     if key in map:
        #         return [map[key], i]
        #     map[val] = i
        # return None

        # map = defaultdict(int)
        # n = len(nums)
        # for i in range(0, n, 1):
        #     targetNum = target - nums[i]
        #     if (targetNum in map):
        #         return [map[targetNum], i]
        #     map[nums[i]] = i
        # return None

        # hashMap = {}
        # for i, value in enumerate(nums):
        #     theOtherValue = target - value
        #     if theOtherValue in hashMap:
        #         return [hashMap[theOtherValue], i]
        #     hashMap[value] = i
        # return None

        map = defaultdict(int)
        for i, n in enumerate(nums):
            tar = target - n
            if tar in map:
                return [map[tar], i]
            map[n] = i
