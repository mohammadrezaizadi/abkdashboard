import type {CarPlaqueAlphabet} from "~/types/car_plaque_alphabet";

export const usePlaqueAlphabetListState = () => {


    return useState('plaque_alphabet_list', () => ref<CarPlaqueAlphabet[]>([
        {
            title: "الف",
            number: "01"
        },
        {
            title: "ب",
            number: "02"
        },
        {
            title: "پ",
            number: "03"
        },
        {
            title: "ت",
            number: "04"
        },
        {
            title: "ث",
            number: "05"
        },
        {
            title: "ج",
            number: "06"
        },
        {
            title: "چ",
            number: "07"
        },
        {
            title: "ح",
            number: "08"
        },
        {
            title: "خ",
            number: "09"
        },
        {
            title: "د",
            number: "10"
        },
        {
            title: "ذ",
            number: "11"
        },
        {
            title: "ر",
            number: "12"
        },
        {
            title: "ز",
            number: "13"
        },
        {
            title: "ژ",
            number: "14"
        },
        {
            title: "س",
            number: "15"
        },
        {
            title: "ش",
            number: "16"
        },
        {
            title: "ص",
            number: "17"
        },
        {
            title: "ض",
            number: "18"
        },
        {
            title: "ط",
            number: "19"
        },
        {
            title: "ظ",
            number: "20"
        },
        {
            title: "ع",
            number: "21"
        },
        {
            title: "غ",
            number: "22"
        },
        {
            title: "ف",
            number: "23"
        },
        {
            title: "ق",
            number: "24"
        },
        {
            title: "ک",
            number: "25"
        },
        {
            title: "گ",
            number: "26"
        },
        {
            title: "ل",
            number: "27"
        },
        {
            title: "م",
            number: "28"
        },
        {
            title: "ن",
            number: "29"
        },
        {
            title: "و",
            number: "30"
        },
        {
            title: "ه",
            number: "31"
        },
        {
            title: "ی",
            number: "32"
        },
        {
            title: "معلولین",
            number: "33"
        },
        {
            title: "تشریفات",
            number: "34"
        }

    ]))
}