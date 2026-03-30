class LoginPage {

    open() {
        cy.visit('https://katalon-demo-cura.herokuapp.com/');
    }

    clickMakeAppointment() {
        cy.contains('Make Appointment').click();
    }

    login() {
        cy.get('#txt-username').type('John Doe');
        cy.get('#txt-password').type('ThisIsNotAPassword');
        cy.get('#btn-login').click();
    }
}

export default LoginPage;