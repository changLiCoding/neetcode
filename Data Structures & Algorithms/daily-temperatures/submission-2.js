class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        const res = Array(temperatures.length).fill(0);
        const stack = []; // [val, index]
        console.log(res)

        for (let i = 0; i < temperatures.length; i++) {
            const temp = temperatures[i];
            const pair = [temp, i];
            console.log('stack: ', stack, 'pair: ', pair, 'temp: ', temp, 'stack.at(-1): ', stack.at(-1))
            while (stack.length > 0 && temp > stack.at(-1)[0]) {
                const distance = i - stack.at(-1)[1];
                res[stack.at(-1)[1]] = distance;
                stack.pop();
            }
            stack.push(pair);
        }
        
        return res;
    }
}
