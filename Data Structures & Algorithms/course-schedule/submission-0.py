class Solution:
    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:
        pre_map = { i: [] for i in range(numCourses)}

        for crs, req in prerequisites:
            pre_map[crs].append(req)

        visited = set()

        def dfs(crs):
            if crs in visited:
                return False
            if pre_map[crs] == []:
                return True

            visited.add(crs)
            for req in pre_map[crs]:
                if not dfs(req):
                    return False
            visited.remove(crs)
            pre_map[crs] = []

            return True

        for crs in range(numCourses):
            if not dfs(crs):
                return False

        return True
