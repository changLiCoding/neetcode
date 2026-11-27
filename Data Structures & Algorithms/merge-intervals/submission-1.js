class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {
        intervals.sort((a, b) => {
            if (a[0] === b[0]) {
                return a[1] - b[1]
            }
            return a[0] - b[0]
        })
        console.log(intervals)

        const res = [intervals[0]];
        for (const interval of intervals) {
            const [curFirst, curLast] = interval;
            const [resFirst, resLast] = res.at(-1);

            if (curFirst > resLast) {
                res.push(interval);
            } else {
                if (curLast > resLast) {
                    res.at(-1)[1] = curLast
                }
            }

        }

        return res
    }
}
