class Solution:

    def isAnagrams(self, strA: str, strB: str) -> bool:
        return Counter(strA) == Counter(strB)

    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        defaultStrList = defaultdict(list)
        for s in strs:
            sorted_s = "".join((sorted(s)))
            defaultStrList[sorted_s].append(s)
        
        return list(defaultStrList.values())