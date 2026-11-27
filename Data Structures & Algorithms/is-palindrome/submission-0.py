class Solution:
    def isPalindrome(self, s: str) -> bool:
        new_s = ''
        for c in s:
            if c.isalnum():
                new_s += c.lower()
        reversed_s = new_s[::-1]
        return reversed_s == new_s