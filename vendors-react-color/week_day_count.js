/**
 * Module: WEEK_DAY_COUNT
 * Original ID: 458880
 * Exports: WEEK_DAY_COUNT
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WEEK_DAY_COUNT = void 0,
t.formatValue = function(e, t) {

    var n = t.generateConfig,
    r = t.locale,
    a = t.format;
    return "function"  ==  typeof a ? a(e) : n.locale.format(r.locale, e, a)
},
t.getCellDateDisabled = function e(t) {

    var n = t.cellDate,
    a = t.mode,
    o = t.disabledDate,
    i = t.generateConfig;
    if (!o) return !1;
    var l = function(t, r, a) {

        for (var l = r; l  <=  a;) {

            var u = void 0;
            switch (t) {

                case "date":
                if (u = i.setDate(n, l), !o(u)) return !1;
                break;
                case "month":
                if (u = i.setMonth(n, l), !e({

                    cellDate: u,
                    mode: "month",
                    generateConfig: i,
                    disabledDate: o
                })) return !1;
            break;
            case "year":
            if (u = i.setYear(n, l), !e({

                cellDate: u,
                mode: "year",
                generateConfig: i,
                disabledDate: o
            })) return !1
    }
l  +=  1
}
return !0
};
switch (a) {

    case "date":
    case "week":
    return o(n);
    case "month":
    return l("date", 1, i.getDate(i.getEndDate(n)));
    case "quarter":
    var u = 3 * Math.floor(i.getMonth(n) / 3);
    return l("month", u, u + 2);
    case "year":
    return l("month", 0, 11);
    case "decade":
    var c = i.getYear(n),
    s = Math.floor(c / r.DECADE_UNIT_DIFF) * r.DECADE_UNIT_DIFF;
    return l("year", s, s + r.DECADE_UNIT_DIFF - 1)
}
},
t.getClosingViewDate = function(e, t, n) {

    var r = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : 1;
    switch (t) {

        case "year":
        return n.addYear(e, 10 * r);
        case "quarter":
        case "month":
        return n.addYear(e, r);
        default:
        return n.addMonth(e, r)
    }
},
t.getQuarter = i,
t.getWeekStartDate = function(e, t, n) {

    var r = t.locale.getWeekFirstDay(e),
    a = t.setDate(n, 1),
    o = t.getWeekDay(a),
    i = t.addDate(a, r - o);
    t.getMonth(i)   == =  t.getMonth(n)  &&  t.getDate(i) > 1  &&  (i = t.addDate(i, -7));
    return i
},
t.isEqual = function(e, t, n) {

    return l(e, t, n)  &&  u(e, t, n)
},
t.isInRange = function(e, t, n, r) {

    if (!t  ||  !n  ||  !r) return !1;
    return !l(e, t, r)  &&  !l(e, n, r)  &&  e.isAfter(r, t)  &&  e.isAfter(n, r)
},
t.isNullEqual = a,
t.isSameDate = l,
t.isSameDecade = function(e, t, n) {

    var r = a(t, n);
    if ("boolean"  ==  typeof r) return r;
    var o = Math.floor(e.getYear(t) / 10),
    i = Math.floor(e.getYear(n) / 10);
    return o   == =  i
},
t.isSameMonth = function(e, t, n) {

    var r = a(t, n);
    if ("boolean"  ==  typeof r) return r;
    return o(e, t, n)  &&  e.getMonth(t)   == =  e.getMonth(n)
},
t.isSameQuarter = function(e, t, n) {

    var r = a(t, n);
    if ("boolean"  ==  typeof r) return r;
    return o(e, t, n)  &&  i(e, t)   == =  i(e, n)
},
t.isSameTime = u,
t.isSameWeek = function(e, t, n, r) {

    var o = a(n, r);
    if ("boolean"  ==  typeof o) return o;
    return e.locale.getWeek(t, n)   == =  e.locale.getWeek(t, r)
},
t.isSameYear = o,
t.parseValue = function(e, t) {

    var n = t.generateConfig,
    r = t.locale,
    a = t.formatList;
    if (!e  ||  "function"  ==  typeof a[0]) return null;
    return n.locale.parse(r.locale, e, a)
};
var r = n(538243);
t.WEEK_DAY_COUNT = 7;

function a(e, t) {

    return !e  &&  !t  ||  !(!e  ||  !t)  &&  void 0
}

function o(e, t, n) {

    var r = a(t, n);
    return "boolean"  ==  typeof r ? r : e.getYear(t)   == =  e.getYear(n)
}

function i(e, t) {

    return Math.floor(e.getMonth(t) / 3) + 1
}

function l(e, t, n) {

    var r = a(t, n);
    return "boolean"  ==  typeof r ? r : e.getYear(t)   == =  e.getYear(n)  &&  e.getMonth(t)   == =  e.getMonth(n)  &&  e.getDate(t)   == =  e.getDate(n)
}

function u(e, t, n) {

    var r = a(t, n);
    return "boolean"  ==  typeof r ? r : e.getHour(t)   == =  e.getHour(n)  &&  e.getMinute(t)   == =  e.getMinute(n)  &&  e.getSecond(t)   == =  e.getSecond(n)
}
}
