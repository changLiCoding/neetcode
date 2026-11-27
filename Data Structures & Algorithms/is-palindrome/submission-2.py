class Solution:
    def isPalindrome(self, s: str) -> bool:
        n = len(s)
        right = n - 1
        left = 0

        while (right > left):

            while right > left and not s[right].isalnum():
                right -= 1

            while right > left and not s[left].isalnum():
                left += 1

            if (s[right].lower() != s[left].lower()):
                return False
            right -= 1
            left += 1

        return True

        # new_s = ''
        # for c in s:
        #     if c.isalnum():
        #         new_s += c.lower()
        # reversed_s = new_s[::-1]
        # return reversed_s == new_s