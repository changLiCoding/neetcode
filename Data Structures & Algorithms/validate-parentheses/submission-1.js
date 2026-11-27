class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        // const map = {
        //     "(": ")",
        //     ")": "(",
        //     "[": "]",
        //     "]": "[",
        //     "{": "}",
        //     "}": "{",
        // }

        // let l = 0, r = s.length - 1;

        // while (l < r) {

        //     console.log (map[s[l]], r, l, map[s[r]]);
        //     console.log (map[s[l]] !== r, l !== map[s[r]]);

        //     if (map[s[l]] !== s[r]) return false;
        //     if (s[l] !== map[s[r]]) return false;
        //     l++;
        //     r--;
        // }

        // return true;

                while (s.includes("()") || s.includes("{}") || s.includes("[]")) {
            s = s.replace("{}", "");
            s = s.replace("()", "");
            s = s.replace("[]", "");
        }
        return s === "";
    }
}
