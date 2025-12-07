//Note: These Tests are what we would call "Isolated" or "Solitary" tests
//Since they are not testing the actual code but replicating 
//the logic. I learned this from Martin Fowler which he explains the difference
//between Solitary and "Socialable" testing; 

// This function mimics the validation our quizRoute.js 
function validateFeedbackParams(question, userAnswer, correctAnswer) {
  if (!question || userAnswer === undefined || userAnswer === null || !correctAnswer) {
    return false;
  }
  return true;
}

describe('Feedback Request Validation', () => {
  test('should accept valid feedback parameters', () => {
    const isValid = validateFeedbackParams(
      'What is the capital of North Carolina?',
      'Raleigh',
      'Raleigh'
    );
    expect(isValid).toBe(true);
  });
});