class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = {}

        for (var i in strs) {
            // const sortedS = strs[i].sort();
            const sortedS = (strs[i].split("").sort()).join("");

            const str_arr = strs[i].split("").sort();

            if (map[sortedS]) {
                map[sortedS].push(strs[i]);
            } else {
                map[sortedS] = [strs[i]]
            }
        }

        const res = [];

        for (const [key, value] of Object.entries(map)) {
            res.push([...value])
        }

        return res
    }
}
