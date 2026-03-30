class HistoryPage {

    openMenu() {
        cy.get('#menu-toggle').click();
    }

    validateSidebar() {
        cy.get('#sidebar-wrapper').should('be.visible');
    }

    openHistory() {
        cy.contains('History').click();
    }

    validateEmpty() {
        cy.contains('No appointment').should('be.visible');
    }
}

export default HistoryPage;