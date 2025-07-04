import { SupervisionAppointment } from "../models/supervisionAppointmentModel";

export async function saveSupervisionAppointments(supervisorId: string, appointments: any[]) {
    await SupervisionAppointment.deleteMany({
        supervisorId,
        invoiceCreated: 0,
    });
    for (const item of appointments) {
        if (parseInt(item.value) > 0) {
            const appointment = new SupervisionAppointment({
                supervisorId,
                superviseeId: item.superviseeId,
                date: item.date,
                setting: item.setting,
                value: item.value,
            });
            await appointment.save();
        }
    }
    return true;
} 