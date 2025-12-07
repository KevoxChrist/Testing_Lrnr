describe('Home Page Generate Button', () => {
  it('should navigate to quiz page when generate button is clicked', () => {
    // Visiting the home page
    cy.visit('https://bubbles-quizgen.onrender.com/')

    // Click the generate button (main cta of our site)
    cy.get('button.ctaButton').click();

    // Verify we're on the quiz page (hitting our endpoint to create a quiz)
    cy.url().should('include', '/quiz')
  })
})

describe('Quiz Page Generate Quiz Button', () => {
  it('should navigate to take-quiz page when generate quiz button is clicked', () => {
  
    cy.visit('https://bubbles-quizgen.onrender.com/quiz')

    // Fill out the form with required fields
    cy.get('#topic').type('JavaScript')
    cy.get('#difficulty').select('Beginner')
    cy.get('#questions').select('1')

    // Choosing question style
    cy.get('#questionStyle').type('Normal')

    // Click the generate quiz button
    cy.get('button.submitButton').click()

    // Wait for the API call to complete (increased timeout for AI generation) (Cypress times out at 4 secounds so I had to extend the timeout so we could get a API response)
    cy.url({ timeout: 30000 }).should('include', '/take-quiz')

    // Once we are at /take-quiz, I'm verifying that a input box exists
    cy.get('.input').should('exist')

    //Checking user input
    cy.get(".input").type('This is a Test')
    
    //Checking if the submit answer button works
    cy.get('button.submitButton').click()
  })
})