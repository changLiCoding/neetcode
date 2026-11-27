class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
  const cars = position.map((p, i) => {
    return [p, speed[i]]
  }).sort((a, b) => b[0] - a[0]);

  let prevT = (target - cars[0][0]) / cars[0][1]
  let fleet = 1;
  for (let i = 1; i < cars.length; i++) {
    const currT = (target - cars[i][0]) / cars[i][1];

      if (prevT < currT) {
        fleet++
        prevT = currT
      }

  }

  return fleet;
    }
}
