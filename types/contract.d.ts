import {CivilRegistry} from "~/types/civil_registry";
import {CarRegistry} from "~/types/car_registry";
import {CarBodyConditionEnums} from "~/enums/car_body_condition_enums";
import {CarMotorConditionEnums} from "~/enums/car_motor_condition_enums";
import {ContractPaymentTypeEnums} from "~/enums/contract_payment_type_enums";
import {ContractPaymentStatusEnums} from "~/enums/contract_payment_status_enums";
import {CarKmRangeEnums} from "~/enums/car_km_range_enums";
import type {CarChassisEnums} from "~/enums/car_chassis_enums";
import type {PostAddress} from "~/types/post_address";

export type Contract = {
    id?: string;
    user_id?: string;
    tracking_code?: string;
    car_inquiry_result?: CarRegistry;
    buyer_inquiry_result?: CivilRegistry;
    seller_inquiry_result?: CivilRegistry;
    buyer_mobile?: string;
    buyer_national_code?: string;
    buyer_accepted_contract_at?: string;
    seller_mobile?: string;
    seller_national_code?: string;
    seller_accepted_contract_at?: string;
    car_body_condition?: CarBodyConditionEnums;
    car_motor_condition?: CarMotorConditionEnums;
    amount?: number;
    payment_type?: ContractPaymentTypeEnums;
    payment_description?: string;
    attachments?: string[];
    created_at?: string;
    updated_at?: string;
    drafted_at?: string;
    car_owner_national_code?: string;
    payment_status?: ContractPaymentStatusEnums;
    car_plaque?: string;
    buyer_inquiry_status?: boolean;
    seller_inquiry_status?: boolean;
    car_inquiry_status?: boolean;
    seller_birth_date?: string;
    buyer_birth_date?: string;
    opportunity_edit?: number;
    seller_shahkar_matched?: boolean;
    buyer_shahkar_matched?: boolean;
    seller_otp?: string;
    buyer_otp?: string;
    buyer_signature?: string;
    seller_signature?: string;
    seller_sent_accept_sms_at?: string;
    buyer_sent_accept_sms_at?: string;
    seller_postal_code?: string;
    buyer_postal_code?: string;
    buyer_canceled_contract_at?: string;
    seller_canceled_contract_at?: string;
    km_range?: CarKmRangeEnums,
    km_count?: string,
    front_chassis?: CarChassisEnums,
    back_chassis?: CarChassisEnums,
    delivery_place?: string
    seller_postal_code_result?: PostAddress,
    buyer_postal_code_result?: PostAddress,
    seller_postal_code_inquiry_status?: boolean,
    buyer_postal_code_inquiry_status?: boolean,



};