class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        // const map = {}

        // for (var i in strs) {
        //     // const sortedS = strs[i].sort();
        //     const sortedS = (strs[i].split("").sort()).join("");

        //     const str_arr = strs[i].split("").sort();

        //     if (map[sortedS]) {
        //         map[sortedS].push(strs[i]);
        //     } else {
        //         map[sortedS] = [strs[i]]
        //     }
        // }

        // const res = [];

        // for (const [key, value] of Object.entries(map)) {
        //     res.push([...value])
        // }

        // return res

        // const res = new Map();

        // for (let s of strs) {
        //     const sorted = s.split('').sort().join('');
        //     // console.log(sorted)
        //     if (!res.has(sorted)) {
        //         res.set(sorted, [s]);
        //     } else {
        //         res.get(sorted).push(s);
        //     }
        //     // console.log(res)
        // }
        // // const values = Object.values(res)
        // // console.log(res, values);
        // const values = Array.from(res.values());
        // return values

        const res = [];
        const map = new Map();

        for (let i = 0; i < strs.length; i++) {
            const sortedS = strs[i].split('').sort().join('');

            if (!map.has(sortedS)) {
                map.set(sortedS, [])
            }

            const current = map.get(sortedS);
            current.push(strs[i])
        }

        console.log(map)

        for (const [k, v] of map) {
            res.push(v)
        }

        return res
    }
}
