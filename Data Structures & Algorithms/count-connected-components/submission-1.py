class Solution:
    def countComponents(self, n: int, edges: List[List[int]]) -> int:
        if not n:
            return 0
        visited = set()
        count = 0
        node_map = { i: [] for i in range(n)}
        for n1, n2 in edges:
            node_map[n1].append(n2)
            node_map[n2].append(n1)


        def dfs(val):
            if val not in node_map:
                return
            visited.add(val)
            for num in node_map[val]:
                if num not in visited:
                    dfs(num)


        for num in range(n):
            if num not in visited:
                count += 1
                dfs(num)

        return count

