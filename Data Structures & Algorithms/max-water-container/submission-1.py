class Solution:
    def maxArea(self, heights: List[int]) -> int:
        # n = len(heights)

        # left = 0
        # right = n - 1
        # max_area = 0

        # while left < right:
        #     current_area = (right - left) * min(heights[left], heights[right])
        #     max_area = max(max_area, current_area)
            
        #     if heights[left] > heights[right]:
        #         right -= 1
        #         continue
        #     else:
        #         left += 1
        #         continue


        # return max_area

        max_area = 0
        n = len(heights)
        left, right = 0, n - 1

        while left < right:
            print(f'right: {right} left: {left}')
            low_h = min(heights[right], heights[left])
            current = low_h * (right - left)
            max_area = max(max_area, current)

            if heights[left] > heights[right]:
                right -= 1

            else:
                left += 1


        return max_area