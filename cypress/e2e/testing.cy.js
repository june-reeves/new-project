describe ('Testing SauceDemo', () => {

it('Logins to SauceDemo',() => {

cy.visit("https://www.saucedemo.com/v1/")
cy.get('#user-name').type('standard_user')
cy.get('#password').type('secret_sauce')
cy.get('#login-button').click()

cy.get('.product_label').should('have.text','Products')
cy.get('.inventory_item').should('have.length.greaterThan', 0)


})
})