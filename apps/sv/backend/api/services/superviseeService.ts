import { Supervisee } from "../models/superviseeModel";

export async function saveSupervisees(supervisorId: string, supervisees: any[], deletedIds: string[] = []) {
    for (const item of supervisees) {
        if (item?._id) {
            // Update existing supervisee
            const existing = await Supervisee.findOne({ _id: item._id });
            if (existing) {
                existing.firstName = item?.firstName;
                existing.lastName = item?.lastName;
                existing.streetAndHouseNumber = item?.streetAndHouseNumber;
                existing.postalCode = item?.postalCode;
                existing.city = item?.city;
                existing.country = item?.country;
                existing.email = item?.email ? item?.email.toLowerCase() : "";
                existing.costBearer = item?.costBearer;
                existing.updatedAt = new Date();
                await existing.save({ validateBeforeSave: false }); // Skip validation to allow duplicate emails
            }
        } else {
            // Create new supervisee
            const supervisee = new Supervisee({
                supervisorId,
                firstName: item?.firstName,
                lastName: item?.lastName,
                streetAndHouseNumber: item?.streetAndHouseNumber,
                postalCode: item?.postalCode,
                city: item?.city,
                country: item?.country,
                email: item?.email ? item?.email.toLowerCase() : "",
                costBearer: item?.costBearer,
            });
            await supervisee.save({ validateBeforeSave: false }); // Skip validation to allow duplicate emails
        }
    }

    // Handle deletions
    if (deletedIds.length > 0) {
        await Supervisee.deleteMany({ _id: { $in: deletedIds } });
    }
}

export async function getAllSupervisees(supervisorId: string) {
    return Supervisee.find({ supervisorId }).select("-__v");
} 