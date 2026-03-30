import LoginPage from '../pages/loginPage';
import AppointmentPage from '../pages/appointmentPage';

describe('Make Appointment', () => {

    const login = new LoginPage();
    const appointment = new AppointmentPage();

    it('Book appointment', () => {

        login.open();
        login.clickMakeAppointment();
        login.login();

        appointment.fillForm();
        appointment.book();
        appointment.validate();
    });
});