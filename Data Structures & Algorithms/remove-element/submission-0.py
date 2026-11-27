class Solution:
    def removeElement(self, nums: List[int], val: int) -> int:
        tmp = []
        for num in nums:
            if num == val:
                continue
            tmp.append(num)

        for i in range(len(tmp)):
            nums[i] = tmp[i]

        print(nums, tmp)
        return len(tmp)