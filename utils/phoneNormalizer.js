export function normalizeIranianPhoneNumber(phoneNumber) {
    phoneNumber = phoneNumber.replace(/\D/g, '');

    if (phoneNumber.startsWith('0098')) {
        phoneNumber = phoneNumber.slice(4);
    } else if (phoneNumber.startsWith('98')) {
        phoneNumber = phoneNumber.slice(2);
    } else if (phoneNumber.startsWith('9')) {
        phoneNumber = '0' + phoneNumber;
    }

    if (phoneNumber.length === 10 && phoneNumber.startsWith('9')) {
        phoneNumber = '0' + phoneNumber;
    }

    return phoneNumber;
}