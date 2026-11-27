# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right

class Solution:
    def isValidBST(self, root: Optional[TreeNode]) -> bool:
        # if not root:
        #     return True
        # def isValid(node, left, right) -> bool:
        #     if not node:
        #         return True
        #     if not (left < node.val < right):
        #         return False
        #     return isValid(node.left, left, node.val) and isValid(node.right, node.val, right)    
        # return isValid(root, float("-inf"), float("inf"))

        # if not root:
        #     return True
        # def isValid(node, minV, maxV):
        #     if not node:
        #         return True
        #     if not minV < node.val < maxV:
        #         return False
        #     return isValid(node.right, node.val, maxV) and isValid(node.left, minV, node.val)
        # return isValid(root, float('-inf'), float('inf'))

        if not root:
            return True
        def isValid(node, maxV, minV):
            if not node:
                return True
            if node.val >= maxV or node.val <= minV:
                return False
            return isValid(node.left, node.val, minV) and isValid(node.right, maxV, node.val)
        return isValid(root, float('inf'), float('-inf'))