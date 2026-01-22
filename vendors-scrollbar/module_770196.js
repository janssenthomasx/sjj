/**
 * Module: module_770196
 * Original ID: 770196
 */

function(e, t, n) {

    var r,
    a,
    i,
    s,
    o = n(194243);
    s = function(e) {

        "use strict";
        //! moment.js locale configuration
        var t = ["جنوري",
            "فيبروري",
            "مارچ",
            "اپريل",
            "مئي",
            "جون",
            "جولاءِ",
            "آگسٽ",
            "سيپٽمبر",
            "آڪٽوبر",
            "نومبر",
            "ڊسمبر"],
        n = ["آچر",
            "سومر",
            "اڱارو",
            "اربع",
            "خميس",
            "جمع",
            "ڇنڇر"];
        return e.defineLocale("sd", {

            months: t,
            monthsShort: t,
            weekdays: n,
            weekdaysShort: n,
            weekdaysMin: n,
            longDateFormat: {

                LT: "HH:mm",
                LTS: "HH:mm:ss",
                L: "DD/MM/YYYY",
                LL: "D MMMM YYYY",
                LLL: "D MMMM YYYY HH:mm",
                LLLL: "dddd، D MMMM YYYY HH:mm"
            },
        meridiemParse: /صبح|شام/,
        isPM: function(e) {

            return "شام"   == =  e
        },
    meridiem: function(e, t, n) {

        return e < 12 ? "صبح" : "شام"
    },
calendar: {

    sameDay: "[اڄ] LT",
    nextDay: "[سڀاڻي] LT",
    nextWeek: "dddd [اڳين هفتي تي] LT",
    lastDay: "[ڪالهه] LT",
    lastWeek: "[گزريل هفتي] dddd [تي] LT",
    sameElse: "L"
},
relativeTime: {

    future: "%s پوء",
    past: "%s اڳ",
    s: "چند سيڪنڊ",
    ss: "%d سيڪنڊ",
    m: "هڪ منٽ",
    mm: "%d منٽ",
    h: "هڪ ڪلاڪ",
    hh: "%d ڪلاڪ",
    d: "هڪ ڏينهن",
    dd: "%d ڏينهن",
    M: "هڪ مهينو",
    MM: "%d مهينا",
    y: "هڪ سال",
    yy: "%d سال"
},
preparse: function(e) {

    return e.replace(/،/g, ", ")
},
postformat: function(e) {

    return e.replace(/, /g, "،")
},
week: {

    dow: 1,
    doy: 4
}
})
},
"object"   == =  o(t) ? s(n(47086)) : (a = [n(47086)], void 0   == =  (i = "function"  ==  typeof(r = s) ? r.apply(t, a) : r)  ||  (e.exports = i))
}
