class Solution:
    def checkInclusion(self, s1: str, s2: str) -> bool:

        s1_len = len(s1)
        s2_len = len(s2)

        if s1_len > s2_len: return False

        for i in range(s2_len - s1_len + 1):
            sub_s = s2[i: (i + s1_len)]
            print(f'sub_s: {sub_s} s1: {s1} s2: {s2}')
            if sorted(sub_s) == sorted(s1):
                return True


        return False
        