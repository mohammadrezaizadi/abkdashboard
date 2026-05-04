import {CarBodyConditionEnums} from "~/enums/car_body_condition_enums";
import {CarKmRangeEnums} from "~/enums/car_km_range_enums";
import {ContractPaymentTypeEnums} from "~/enums/contract_payment_type_enums";
import {CarMotorConditionEnums} from "~/enums/car_motor_condition_enums";
import {CarChassisEnums} from "~/enums/car_chassis_enums";

function findContractCarBodyConditionName(item){

    switch (item) {
        case CarBodyConditionEnums.healthyAndWithoutScratches:
            return "سالم و بی خط و خش";
        case CarBodyConditionEnums.minorScratches:
            return "خط و خش جزئی";
        case CarBodyConditionEnums.colorlessSmoothing:
            return "صافکاری بی رنگ";
        case CarBodyConditionEnums.discolorationIn1Area:
            return "رنگ شدگی در ۱ ناحیه";
        case CarBodyConditionEnums.discolorationIn2Area:
            return "رنگ شدگی در ۲ ناحیه";
        case CarBodyConditionEnums.discolorationInSeveralAreas:
            return "رنگ شدگی در چند ناحیه";
        case CarBodyConditionEnums.aroundTheColor:
            return "دور رنگ";
        case CarBodyConditionEnums.fullColor:
            return "تمام رنگ";
        case CarBodyConditionEnums.crashed:
            return "تصادفی";
        case CarBodyConditionEnums.destroyed:
            return "اوراقی";
        default:
            return "نامشخص";
    }

}
function findCarChassisName(item){

    switch (item) {
        case CarChassisEnums.healthyAndSeals:
            return "سالم و پلمپ";
        case CarChassisEnums.damaged:
            return "ضربه خورده";
        case CarChassisEnums.colored:
            return "رنگ شده";
        default:
            return "نامشخص";
    }

}



function findContractCarMotorConditionName(item){

    if(item === CarMotorConditionEnums.healthy){
        return "سالم";
    }

    if(item === CarMotorConditionEnums.needRepair){
        return "نیاز به تعمیر";
    }

    if(item === CarMotorConditionEnums.replaced){
        return "تعمیر شده";
    }

    return "نامشخص";
}



function findContractPaymentTypeName(item){

    if(item === ContractPaymentTypeEnums.cash){
        return "نقدی";
    }

    if(item === ContractPaymentTypeEnums.installments){
        return "اقساطی";
    }

    return "نامشخص";
}

function findContractKmRangeName(item){

    if(item === CarKmRangeEnums.zero){
        return "صفر (زیر ۱۰۰ کیلومتر)";
    }

    if(item === CarKmRangeEnums.count){
        return "کارکرده";
    }

    return "نامشخص";
}


export {findContractCarBodyConditionName, findContractCarMotorConditionName, findContractPaymentTypeName, findContractKmRangeName, findCarChassisName}
