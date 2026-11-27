# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right

class Solution:
    def kthSmallest(self, root: Optional[TreeNode], k: int) -> int:
        res = []
        q = deque([root])

        while q: 
            level_num = len(q)
            curr_vals = []
            for _ in range(level_num):
                node = q.popleft()
                if node.left:
                    q.append(node.left)
                if node.right:
                    q.append(node.right)
                curr_vals.append(node.val)
            res.extend(curr_vals)
        
        sorted_res = sorted(res)
        print(sorted_res)

        # if not 

        return sorted_res[k - 1] 
        