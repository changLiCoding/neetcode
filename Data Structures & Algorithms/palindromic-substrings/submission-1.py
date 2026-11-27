class Solution:
    def countSubstrings(self, s: str) -> int:
        # res = 0

        # for i in range(len(s)):
        #     l, r = i, i
        #     while l >= 0 and r < len(s) and s[l] == s[r]:
        #         res += 1
        #         l -= 1
        #         r += 1
            
        #     l, r = i, i + 1
        #     while l >= 0 and r < len(s) and s[l] == s[r]:
        #         res += 1
        #         l -= 1
        #         r += 1

        # return res
        

        res = 0

        i = 0

        while i < len(s):
            l, r = i, i
            while l >= 0 and r < len(s) and s[r] == s[l]:
                res += 1
                l -= 1
                r += 1
            
            l, r = i, i + 1

            while l >= 0 and r < len(s) and s[r] == s[l]:
                res += 1
                l -= 1
                r += 1
            i += 1
        return res 