class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(t) != len(s):
            return False

        count = [0] * 26

        for i in range(len(s)):
            count[ord(s[i]) - ord('a')] += 1
            count[ord(t[i]) - ord('a')] -= 1

        for val in count:
            if val != 0:
                return False

        return True

        # if len(set(t)) != len(set(s)):
        #     return False
        # for i in t:
        #     if i not in s:
        #         return False
        # return True
        # sortedT = ''.join(sorted(t))
        # sortedS = ''.join(sorted(s))
        # return  sortedT == sortedS

        # sorted_s = sorted(s)
        # sorted_t = sorted(t)

        # return sorted_s == sorted_t