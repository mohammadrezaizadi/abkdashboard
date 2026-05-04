import {CivilRegistryTypeEnums} from "~/enums/civil_registry_type_enums";

export type CivilRegistry = {
    document_id?: string;
    message?: string;
    matched?: boolean;
    first_name?: string;
    last_name?: string;
    father_name?: string;
    alive?: boolean;
    created_at?: string;
    updated_at?: string;
    contract_id: string;
    result?: number;
    national_code?: string;
    birth_date?: string;
    type: CivilRegistryTypeEnums
};