class Solution {
  hasDuplicate(nums) {
    const numbersSeenSoFar = new Set();

    for (const currentNumber of nums) {
      if (numbersSeenSoFar.has(currentNumber)) {
        return true;
      }
      numbersSeenSoFar.add(currentNumber);
    }


    return false;
  }
}