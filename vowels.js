// function countVowels(str) {
//   let count = 0;
//   for (let char of str.toLowerCase()) {
//     if ('aeiou'.includes(char)) {
//       count++;
//     }
//   }
//   return count;
// }

function countVowels(str) {
  return (str.match(/[aeiou]/gi) || []).length;
}

module.exports = {countVowels};