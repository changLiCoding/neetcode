class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        // const map = {
        //     ")": "(",
        //     "]": "[",
        //     "}": "{",
        // };
        // const stack = [];
        // for (let c of s) {

        //     if (map[c]) {
        //         if (stack && stack.length > 0 && stack[stack.length - 1] === map[c]) {
        //             stack.pop();
        //         } else {
        //             return false;
        //         }

        //     } else {
        //         stack.push(c)
        //     }
        // }

        // return stack.length === 0;

        const map = {
            "(": ")",
            "[": "]",
            "{": "}"
        }

        const stack = [];

        for (const p of s) {
            if (map[p]) {
                stack.push(map[p]);
            } else {
                if (stack.length > 0 && stack.at(-1) === p) {
                    stack.pop();
                } else {
                    return false;
                }
            }
        }

        return stack.length === 0;
    }
}
