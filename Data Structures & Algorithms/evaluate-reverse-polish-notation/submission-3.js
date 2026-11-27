class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        let res;
        const stack = [];
        tokens.forEach((c, i) => {
            if ('*+-/'.includes(c)) {

                const num2 = stack.shift();
                const num1 = stack.shift();
                const res = this.cal(c, num1, num2);
                stack.unshift(res);

            } else {
                stack.unshift(parseInt(c))
            }

            console.log('stack: ', stack)

        })

        return stack[0];
    }

    cal(op, num1, num2) {
        if (op === "+") return num1 + num2
        if (op === "-") return num1 - num2
        if (op === "*") return num1 * num2
        if (op === "/") return Math.trunc(num1 / num2)
    }
}
