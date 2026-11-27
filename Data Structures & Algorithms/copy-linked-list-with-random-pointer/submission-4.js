// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head) {
        // const map = new Map();
        // map.set(null, null);
        // let cur = head;
        // while (cur) {
        //     map.set(cur, new Node(cur.val));
        //     cur = cur.next;
        // }

        // cur = head;

        // while (cur) {
        //     const oldNext = cur.next;
        //     const oldRandom = cur.random;

        //     const newCopy = map.get(cur);
        //     const newNext = map.get(oldNext);
        //     const newRandom = map.get(oldRandom);

        //     newCopy.next = newNext;
        //     newCopy.random = newRandom;
        //     cur = cur.next;
        // }

        // return map.get(head);
    let cur = head;
  const mapCopy = new Map();
  mapCopy.set(null, null);

  while (cur) {
    mapCopy.set(cur, new Node(cur.val));
    cur = cur.next;
  }

  cur = head;

  while (cur) {
    const node = mapCopy.get(cur);
    const next = cur.next;
    const random = cur.random;

    node.next = mapCopy.get(next);
    node.random = mapCopy.get(random);

    cur = cur.next;
  }

  return mapCopy.get(head);
    }


}
