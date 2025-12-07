// Solitary test for quiz count
//Goal is to test 

// This function mimics the logic from quizRoute.js
function validateQuestionCount(count) {
  return Math.max(1, Math.min(15, parseInt(count, 10) || 5));
}

//In range of 1-15
describe('Quiz Question Count Validation within the 1-15 question range', () => {
  test('should allow 1 question to be generated', () => {
    expect(validateQuestionCount(1)).toBe(1);
  });
});

//Above max questions
describe('Quiz Question Count Validation above the max of 15 questions', () => {
  test('should allow 1 question to be generated', () => {
    expect(validateQuestionCount(16)).toBe(15);
  });
});

//Under min amount of questions
describe('Quiz Question Count Validation under the min of 1 question', () => {
  test('should allow 1 question to be generated', () => {
    expect(validateQuestionCount(-1)).toBe(1);
  });
});
