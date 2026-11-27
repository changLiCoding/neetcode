# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right

class Solution:
    def goodNodes(self, root: TreeNode) -> int:
        if not root:
            return 0
        res = 0
        def dfs(greatest, cur):
            nonlocal res
            if not cur:
                return

            if cur.val >= greatest:
                res += 1
            max_val = max(greatest, cur.val)

            dfs(max_val, cur.left)
            dfs(max_val, cur.right)
        dfs(float('-inf'), root)
        return res