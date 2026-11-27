class TimeMap {
    constructor() {
        this.keyStore = new Map();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key, value, timestamp) {
        if (!this.keyStore.has(key)) {
            this.keyStore.set(key, [[value, timestamp]])
        } else {
            this.keyStore.get(key).push([value, timestamp]);
        }
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key, timestamp) {
        if (!this.keyStore.has(key)) return ""

        const valueArr = this.keyStore.get(key)
        let l = 0, r = valueArr.length - 1, res = '';

        while (l <= r) {
            const mid = Math.floor((l + r) / 2);
            const subarr = valueArr[mid];
            if (subarr[1] > timestamp) {
                r = mid - 1;
            } else {
                res = subarr[0];
                l = mid + 1
            }
        }

        return res;
    }
}
