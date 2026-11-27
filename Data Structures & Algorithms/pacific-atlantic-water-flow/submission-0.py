class Solution:
    def pacificAtlantic(self, heights: List[List[int]]) -> List[List[int]]:
        ROWS, COLS = len(heights), len(heights[0])
        pac_set, atl_set=  set(), set()

        def dfs(r, c, prev, visited):
            if ((r, c) in visited or
                r < 0 or c < 0 or
                r == ROWS or c == COLS or
                heights[r][c] < prev
            ):
                return
            visited.add((r, c))
            curv = heights[r][c]
            dfs(r + 1, c, curv, visited)
            dfs(r, c + 1, curv, visited)
            dfs(r - 1, c, curv, visited)
            dfs(r, c - 1, curv, visited)
            

        for c in range(COLS):

            dfs(0, c, heights[0][c], pac_set)
            dfs(ROWS - 1, c, heights[ROWS - 1][c], atl_set)

        for r in range(ROWS):
            dfs(r, 0, heights[r][0], pac_set)
            dfs(r, COLS - 1, heights[r][COLS - 1], atl_set)
        

        res = []

        for r in range(ROWS):
            for c in range(COLS):
                if (r, c) in pac_set and (r, c) in atl_set:
                    res.append([r, c])

        return res


    #    ROWS, COLS = len(heights), len(heights[0])

    #    pac_set, atl_set=  set(), set()

    #    def dfs(r, c, prev, visited):
     