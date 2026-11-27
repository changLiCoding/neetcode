class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        counter = Counter(nums)
        def_dict = defaultdict(list)
        res = counter.most_common(k)

        return [item[0] for item in res]

        