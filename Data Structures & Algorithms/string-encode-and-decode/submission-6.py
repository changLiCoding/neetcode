class Solution:

    def encode(self, strs: List[str]) -> str:
        # return ''.join(f"{len(s)}#{s}" for s in strs)
        return ''.join(f"{len(s)}#{s}" for s in strs)



    def decode(self, s: str) -> List[str]:
        res = []

        i = 0

        while i < len(s):
            j = i + 1

            while s[j] != "#":
                j += 1
            lengthN = int(s[i:j])
            word = s[j + 1: j + 1 + lengthN]
            print(word, lengthN)
            res.append(word)

            i = j + lengthN + 1
       
       
        return res
       
       
       
       
       
       
       
       
       
       
       
       
        # res = []
        # i = 0
        # while (i < len(s)):
        #     j = i + 1
        #     while (s[j] != "#"):
        #         j += 1
        #     length = int(s[i:j])
        #     word = s[j + 1 : j + length + 1]
        #     res.append(word)
        #     i = j + length + 1
        # return res


        # res = []
        # i = 0
        # while (i < len(s)):
        #     j = i
        #     while (s[j] != '#'):
        #         j += 1
        #     # sLength = int(s[i:j])
        #     length = int(s[i:j])
        #     word = s[j + 1 : j+1+length]
        #     res.append(word)
        #     i = j + length + i
        # return res



   # return ''.join(f"{len(s)}#{s}" for s in strs)
        # res = []
        # i = 0
        # while i < len(s):
        #     j = i
        #     while s[j] != '#':
        #         j += 1
        #     length = int(s[i:j])
        #     word = s[j + 1 : j+1+length]
        #     res.append(word)
        #     i = j + 1 + length
        # return res