class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        const cars = position
            .map((p, i) => {
                return [p, speed[i]];
            })
            .sort((a, b) => b[0] - a[0]);

        // let prevT = (target - cars[0][0]) / cars[0][1]
        const stack = [];
        for (let i = 0; i < cars.length; i++) {
            const currT = (target - cars[i][0]) / cars[i][1];
            stack.push(currT);
            console.log(stack)
            if (stack && stack.length >= 2 && stack.at(-1) <= stack.at(-2)) {

                    stack.pop();
            }
        }

        return stack.length;
    }
}
