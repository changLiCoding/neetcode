class Solution:
    def isValidSudoku(self, board: List[List[str]]) -> bool:
        squares = defaultdict(set)

        for i, row in enumerate(board):
            if not self.isValid(row):
                return False

            column = []
            for j in range(len(board[i])):
                column.append(board[j][i])

                if board[i][j] == '.':
                    continue

                if board[i][j] in squares[(i // 3, j // 3)]:
                    return False

                squares[(i // 3, j // 3)].add(board[i][j])

            if not self.isValid(column):
                return False

        return True
        
    def isValid(self, values: List[str]) -> bool:
        nums = [num for num in values if num != '.']
        return len(nums) == len(set(nums))
    #     squares = defaultdict(set)
    #     for i, row in enumerate(board):
    #         if not self.isValid(row):
    #             return False
    #         column = []
    #         for j in range(len(board[i])):
    #             column.append(board[i][j])
    #             if board[i][j] == '.':
    #                 continue
    #             if board[i][j] in squares[(i // 3, j // 3)]:
    #                 return False

    #             squares[(i // 3, j // 3)].add(board[i][j])
                
    #         if not self.isValid(column):
    #             return False               

    #     # r, c = 0, 0
    #     # while c < len(board) and r < len(board):


    #     return True 
        
    # def isValid(self, list: List[str]) -> bool:
    #     nums = []
    #     for num in list:
    #         if num != '.':
    #             nums.append(num)
    #     new_set = set(nums)
    #     if len(nums) != len(new_set):
    #         return False
    #     return True 
