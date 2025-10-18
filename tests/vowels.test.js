 const { countVowels } = require('../vowels.js');

 describe("count vowels ", () => {
  
//   test("count vowels with invalid functionality ", () => {
//     expect(countVowels("hello")).toEqual(2);
//   });
  
  test("count vowels with valid string ", () => {
    expect(countVowels("employee")).toEqual(4);
  });

  test("count vowels with valid string 2 ", () => {
    expect(countVowels("hursha")).toEqual(2);
  });
});