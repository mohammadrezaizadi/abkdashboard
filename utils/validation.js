
function validationNationalCode(code) {
    if (!/^\d{10}$/.test(code)) {
        return false;
    }

    const check = +code[9];
    const sum = Array.from(code).slice(0, 9).reduce((acc, num, i) => acc + (+num * (10 - i)), 0) % 11;

    return (sum < 2 && check === sum) || (sum >= 2 && check === (11 - sum));
}


function validateMobileWithZero(mobile) {
    const regex = /^09\d{9}$/;
    return regex.test(mobile);
}



export {validationNationalCode, validateMobileWithZero}