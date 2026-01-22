/**
 * Module: module_483133
 * Original ID: 483133
 */

(e, n) => {

    "use strict";
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.getPlaceholder = function(e, n, t) {

    if (void 0  ! ==   t) return t;
    if ("year"   == =  e  &&  n.lang.yearPlaceholder) return n.lang.yearPlaceholder;
    if ("quarter"   == =  e  &&  n.lang.quarterPlaceholder) return n.lang.quarterPlaceholder;
    if ("month"   == =  e  &&  n.lang.monthPlaceholder) return n.lang.monthPlaceholder;
    if ("week"   == =  e  &&  n.lang.weekPlaceholder) return n.lang.weekPlaceholder;
    if ("time"   == =  e  &&  n.timePickerLocale.placeholder) return n.timePickerLocale.placeholder;
    return n.lang.placeholder
},
n.getRangePlaceholder = function(e, n, t) {

    if (void 0  ! ==   t) return t;
    if ("year"   == =  e  &&  n.lang.yearPlaceholder) return n.lang.rangeYearPlaceholder;
    if ("month"   == =  e  &&  n.lang.monthPlaceholder) return n.lang.rangeMonthPlaceholder;
    if ("week"   == =  e  &&  n.lang.weekPlaceholder) return n.lang.rangeWeekPlaceholder;
    if ("time"   == =  e  &&  n.timePickerLocale.placeholder) return n.timePickerLocale.rangePlaceholder;
    return n.lang.rangePlaceholder
}
}
