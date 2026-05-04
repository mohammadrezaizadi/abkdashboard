import moment from "jalali-moment";
import {ArticleStatusEnums} from "~/enums/article_status_enums";
import {PlanCategoryEnums} from "~/enums/plan_category_enums";
import {TransactionStatusEnums} from "~/enums/transaction_status_enums";
import {UserLabelEnums} from "~/enums/user_label_enums";

function timeToAgo(date, showSecond = false) {

    if (date !== null) {
        const inputDate = moment(date, 'YYYY-M-D HH:mm:ss');
        return inputDate.locale('fa').format(`YYYY/MM/DD HH:mm${showSecond ? ':ss' : ''}`);
    }

    return 'اخیرا';
}

function chartTime(date, days) {

    if (date) {
        if (days === 1) {
            return moment(date, 'YYYY-M-D HH:mm:ss')
                .locale('fa')
                .format('HH:mm');
        }

        return moment(date, 'YYYY-M-D HH:mm:ss')
            .locale('fa')
            .format('YYYY/M/D HH:mm');
    }

    return '';
}


function findArticleStatusName(item){

    if(item === ArticleStatusEnums.published){
        return "منتشر شده";
    }

    if(item === ArticleStatusEnums.rejected){
        return "رد شده";
    }

    if(item === ArticleStatusEnums.drafted){
        return "پیش‌نویس";
    }

    return "نامشخص";
}

function findCircularStatusName(item){

    if(item === ArticleStatusEnums.published){
        return "منتشر شده";
    }

    if(item === ArticleStatusEnums.rejected){
        return "رد شده";
    }

    if(item === ArticleStatusEnums.drafted){
        return "پیش‌نویس";
    }

    return "نامشخص";
}


function findPlanCategoryName(item){

    if(item === PlanCategoryEnums.contract){
        return "قولنامه";
    }

    if(item === PlanCategoryEnums.subscription){
        return "اشتراک";
    }
    return "نامشخص";
}


function findTransactionStatusName(item){

    if(item === TransactionStatusEnums.success){
        return "پرداخت شده";
    }

    if(item === TransactionStatusEnums.fail){
        return "خطا در تراکنش";
    }

    if(item === TransactionStatusEnums.cancel){
        return "لغو تراکنش";
    }
    return "نامشخص";
}


function findUserLabelName(item){

    if(item === UserLabelEnums.admin){
        return "مدیر";
    }

    if(item === UserLabelEnums.superAdmin){
        return "ادمین کل";
    }

    return "کاربر";
}



export {timeToAgo, chartTime, findArticleStatusName, findCircularStatusName,
    findPlanCategoryName, findTransactionStatusName, findUserLabelName}