class AppointmentPage {

    fillForm() {
        cy.get('#combo_facility').select('Seoul CURA Healthcare Center');
        cy.get('#chk_hospotal_readmission').click();
        cy.get('#radio_program_medicaid').click();

        cy.get('#txt_visit_date').click();
        cy.contains('.day', '30').click();
        cy.get('body').click(0, 0);

        cy.get('#txt_comment').type('CURA Healthcare Service');
    }

    book() {
        cy.get('#btn-book-appointment').click();
    }

    validate() {
        cy.get('#summary').should('be.visible');
        cy.contains('Seoul CURA Healthcare Center').should('be.visible');
        cy.contains('Medicaid').should('be.visible');
        cy.contains('CURA Healthcare Service').should('be.visible');
    }
}

export default AppointmentPage;