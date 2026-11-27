class Solution:

    def isAnagrams(self, strA: str, strB: str) -> bool:
        return Counter(strA) == Counter(strB)

    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        # defaultStrList = defaultdict(list)
        # for s in strs:
        #     sorted_s = "".join((sorted(s)))
        #     defaultStrList[sorted_s].append(s)
        
        # return list(defaultStrList.values())

        res = defaultdict(list)

        for str in strs:
            sorted_s = "".join(sorted(str))
            res[sorted_s].append(str)

        return list(res.values())