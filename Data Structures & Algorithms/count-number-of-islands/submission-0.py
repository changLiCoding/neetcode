class Solution:
    def numIslands(self, grid: List[List[str]]) -> int:
        if not grid:
            return 0
        count = 0
        visited = set()
        COLS, ROWS = len(grid[0]), len(grid)

        def bfs(r, c):
            q = deque([(r, c)])
            visited.add((r, c))
            directions = [[1, 0], [-1, 0], [0, 1], [0, -1]]

            while q:
                row, col = q.popleft()

                for dr, dc in directions:
                    r, c = row + dr, col + dc
                    if r in range(ROWS) and c in range(COLS) and grid[r][c] == '1' and (r, c) not in visited:
                        visited.add((r, c))
                        q.append((r, c))


        for r in range(ROWS):
            for c in range(COLS):
                if grid[r][c] == '1' and (r, c) not in visited:

                    bfs(r, c)
                    count += 1



        return count