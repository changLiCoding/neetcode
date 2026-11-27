class Solution:
    def trap(self, height: List[int]) -> int:
        n = len(height)
        total_water = 0

        left, right = 0, n - 1
        max_l, max_r = height[left], height[right]
        while left < right:

            if max_l < max_r:

                left += 1
                max_l = max(max_l, height[left])
                total_water += max_l - height[left]

            else:

                right -= 1
                max_r = max(max_r, height[right])
                total_water += max_r - height[right]



        return total_water
