class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    isEqual(map1, map2) {
        if (map1.size !== map2.size) return false;
        for (let [key, val] of map1) {
            if (map2.get(key) !== val) return false;
        }
        return true;
    }

    checkInclusion(s1, s2) {
        if (s1.length > s2.length) return false;

        const s1Map = new Map();

        for (let s of s1) {
            s1Map.set(s, (s1Map.get(s) || 0) + 1);
        }
        console.log(s1Map);


        const s2Map = new Map();

        for (let i = 0; i < s1.length; i++) {
            s2Map.set(s2[i], (s2Map.get(s2[i]) || 0) + 1);
        }
        console.log('s2Map: ', s2Map)
        if (this.isEqual(s1Map, s2Map)) return true;

        for (let l = s1.length; l < s2.length; l++) {
            const newChar = s2[l];
            const oldChar = s2[l - s1.length];

            s2Map.set(newChar, (s2Map.get(newChar) || 0) + 1);
            s2Map.set(oldChar, s2Map.get(oldChar) - 1);

            if (s2Map.get(oldChar) === 0) {
                s2Map.delete(oldChar);
            }

            if (this.isEqual(s1Map, s2Map)) return true;
        }

        return false;
    }
}
