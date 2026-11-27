class Solution:
    def trap(self, height: List[int]) -> int:
        n = len(height)
        total_water = 0

        # left, right = 0, n - 1
        # max_l, max_r = height[left], height[right]
        # while left < right:

        #     if max_l < max_r:

        #         left += 1
        #         max_l = max(max_l, height[left])
        #         total_water += max_l - height[left]

        #     else:

        #         right -= 1
        #         max_r = max(max_r, height[right])
        #         total_water += max_r - height[right]

        left_max = [0] * n
        right_max = [0] * n
        max_height = 0
        for i in range(0, n):
            if height[i] > max_height:
                max_height = height[i]

            left_max[i] = max_height
        max_height = 0

        for i in range(n - 1, -1, -1):
            print(f"i: {i}, height[i]: {height[i]}")
            if height[i] > max_height:
                max_height = height[i]

            right_max[i] = max_height

        print(f"max_height_left: {left_max}, max_height_right: {right_max}")

        for i in range(n):
            min_height = min(left_max[i], right_max[i])
            current = min_height - height[i]
            if current > 0:
                total_water += current


        return total_water
