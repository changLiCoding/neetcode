class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        if len(s) <= k: return len(s)
        n = len(s)
        max_len = 0
        left = 0

        count = defaultdict(int)

        for right in range(n):
            count[s[right]] += 1

            while right - left + 1 - max(count.values()) > k:
                count[s[left]] -= 1
                left += 1
                
            max_len = max( max_len, right - left + 1)
        return max_len