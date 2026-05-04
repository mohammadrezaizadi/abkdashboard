declare global {
    interface String {
        toEnDigits(): string;
        toSeRagham(): string;
    }

    interface Number {
        toPersianWords(): string;
    }
}

String.prototype.toEnDigits = function (): string {
    const arabicToEnglishDigits = (str: string): string => {
        return str.replace(/[٠-٩]/g, d => (d.charCodeAt(0) - 1632).toString());
    };

    const persianToEnglishDigits = (str: string): string => {
        return str.replace(/[۰-۹]/g, d => (d.charCodeAt(0) - 1776).toString());
    };

    return persianToEnglishDigits(arabicToEnglishDigits(this.toString()));
};



String.prototype.toSeRagham = function (): string {
    return this.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};





Number.prototype.toPersianWords = function (): string {
    const numToWords = (num: number): string => {
        const units = ["", "یک", "دو", "سه", "چهار", "پنج", "شش", "هفت", "هشت", "نه"];
        const teens = ["ده", "یازده", "دوازده", "سیزده", "چهارده", "پانزده", "شانزده", "هفده", "هجده", "نوزده"];
        const tens = ["", "", "بیست", "سی", "چهل", "پنجاه", "شصت", "هفتاد", "هشتاد", "نود"];
        const hundreds = ["", "یکصد", "دویست", "سیصد", "چهارصد", "پانصد", "ششصد", "هفتصد", "هشتصد", "نهصد"];
        const scales = ["", "هزار", "میلیون", "میلیارد", "تریلیون"];

        if (num === 0) return "صفر";
        if (num < 100000) return "";
        let words = "";
        let scaleIndex = 0;

        while (num > 0) {
            const chunk = num % 1000;

            if (chunk > 0) {
                let chunkWords = "";
                const hundredsDigit = Math.floor(chunk / 100);
                const tensDigit = Math.floor((chunk % 100) / 10);
                const unitsDigit = chunk % 10;

                if (hundredsDigit > 0) {
                    chunkWords += hundreds[hundredsDigit] + " و ";
                }

                if (tensDigit >= 2) {
                    chunkWords += tens[tensDigit] + " و ";
                    if (unitsDigit > 0) {
                        chunkWords += units[unitsDigit] + " و ";
                    }
                } else if (tensDigit === 1) {
                    chunkWords += teens[unitsDigit] + " و ";
                } else if (unitsDigit > 0) {
                    chunkWords += units[unitsDigit] + " و ";
                }

                chunkWords = chunkWords.slice(0, -3); // Remove the trailing " و "
                if (scaleIndex > 0) {
                    chunkWords += " " + scales[scaleIndex] + " و ";
                }

                words = chunkWords + words;
            }

            num = Math.floor(num / 1000);
            scaleIndex++;
        }

        return words.slice(0, -3); // Remove the trailing " و "
    };

    return numToWords(+this);
};



export {};