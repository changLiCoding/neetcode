class Solution:
    def twoSum(self, numbers: List[int], target: int) -> List[int]:
        # n = len(numbers)

        # for i in range(0, n - 1):
        #     anotherTarget = target - numbers[i]
        #     for j in range(i + 1, n):
        #         if numbers[j] == anotherTarget:
        #             return [i + 1, j + 1]
        #         elif numbers[j] > anotherTarget:
        #             continue

        # return None

        left, right = 0, len(numbers) - 1

        while left < right:
            current = numbers[left] + numbers[right]

            if current > target:
                right -= 1
            elif current < target:
                left += 1
            else:
                return [left + 1, right + 1]
        
        