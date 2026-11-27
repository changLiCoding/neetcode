class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {

        const map = {}

        for (var i = 0; i < s.length; i++) {
            for (var j = i; j < s.length; j++) {
                const long = s.substring(i,j+1);
                // console.log('long: ', long)
                if (this.isSubString(long, t)) {
                    const n = long.length
                    if(map[n]) {
                        map[n].push(long)
                    } else {
                        map[n] = [long]
                    }
                }
            }
        }

        const arr = Object.entries(map);
        console.log('map: ', map, arr);
        const max_map = {
            max: Infinity,
            s: ''
        }
        for (var [key, value] of arr) {
            if (max_map.max > parseInt(key)) {
                console.log('value: ', value)
                max_map.max = key
                max_map.s = value[0]
            }
        }
        return max_map.s
    }

    isSubString(long, short) {

        const counter_long = {};
        const counter_short = {};

        for (var s of long) {
            if (counter_long[s]) {
                counter_long[s]++
            } else {
                counter_long[s] = 1
            }
        }

        for (var s of short) {
            if (counter_short[s]) {
                counter_short[s]++
            } else {
                counter_short[s] = 1
            }
        }
        for (const [s, freq] of Object.entries(counter_short)) {
            if (!counter_long[s] || counter_long[s] < freq) {
                return false
            }
        }

        return true
    }
}
