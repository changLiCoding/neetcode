class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        # if len(t) != len(s):
        #     return False
        # if len(set(t)) != len(set(s)):
        #     return False
        # # for i in t:
        # #     if i not in s:
        # #         return False
        # # return True
        # sortedT = ''.join(sorted(t))
        # sortedS = ''.join(sorted(s))
        # return  sortedT == sortedS

        sorted_s = sorted(s)
        sorted_t = sorted(t)

        return sorted_s == sorted_t