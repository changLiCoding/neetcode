class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        // const res = Array(temperatures.length).fill(0);
        // const stack = []; // [val, index]
        // console.log(res)

        // for (let i = 0; i < temperatures.length; i++) {
        //     const temp = temperatures[i];
        //     const pair = [temp, i];
        //     console.log('stack: ', stack, 'pair: ', pair, 'temp: ', temp, 'stack.at(-1): ', stack.at(-1))
        //     while (stack.length > 0 && temp > stack.at(-1)[0]) {
        //         const distance = i - stack.at(-1)[1];
        //         res[stack.at(-1)[1]] = distance;
        //         stack.pop();
        //     }
        //     stack.push(pair);
        // }
        
        // return res;

//           const n = temperatures.length
//   const res = Array(n).fill(0);
//   const stack = [];

//   for (let i = 0; i < n; i++) {

//     const temp = temperatures[i];
//     const pair = [temp, i];

//     while (stack.length > 0 && temp > stack.at(-1)[0]) {
//       const currentPair = stack.at(-1);
//       const distance = i - currentPair[1];
//       res[currentPair[1]] = distance;
//       stack.pop();
//     }

//     stack.push(pair);
//   }

//   return res;

        const n = temperatures.length;
        const res = Array(n).fill(0);

        const stack = [];

        for (let i = 0; i < n; i++) {
            const temp = temperatures[i];
            const current = [i, temp];
            console.log(stack, current);
            while (stack.length && stack.at(-1)[1] < temp) {
                const last = stack.pop();

                const distance = i - last[0];

                res[last[0]] = distance;

            }


            stack.push(current)
        }

        return res;
    }
}
