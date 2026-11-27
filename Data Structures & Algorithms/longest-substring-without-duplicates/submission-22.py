class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:

        seenChart = set()
        longest = 0
        l = 0
        for r in range(len(s)):
            while s[r] in seenChart:
                seenChart.remove(s[l])
                l += 1
            seenChart.add(s[r])
            longest = max(longest, r - l + 1)

        return longest

        # seen = set()
        # l = 0
        # res = 0
        # for r in range(len(s)):
        #     while s[r] in seen:
        #         seen.remove(s[l])
        #         l += 1
        #     seen.add(s[r])
        #     res = max(res, r - l + 1)
        # return res

        # seen = set()
        # l, res = 0, 0
        # for r in range(len(s)):
        #     while s[r] in seen:
        #         seen.remove(s[l])
        #         l += 1
        #     seen.add(s[r])
        #     res = max(res, r - l + 1)
        # return res

        # seen = set()
        # left = 0
        # max_len = 0
        # for right in range(len(s)):
        #     while s[right] in seen:
        #         seen.remove(s[left])
        #         left += 1
        #     seen.add(s[right])
        #     max_len = max(max_len, right - left + 1)
        # return max_len

        # seenChart = set()
        # l = 0
        # max_len = 0
        # for r in range(len(s)):
        #     while s[r] in seenChart:
        #         seenChart.remove(s[l])
        #         l += 1
        #     seenChart.add(s[r])
        #     max_len = max(max_len, r - l + 1)
        # return max_len