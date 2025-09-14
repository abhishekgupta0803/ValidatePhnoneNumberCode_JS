function validatePhoneNumber(number){
    let pattern = /^[6-9]\d{9}$/;

    return pattern.test(number);
}

console.log(validatePhoneNumber("9756153300"));