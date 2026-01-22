/**
 * Module: module_436156
 * Original ID: 436156
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(47086)),
o = n(948284),
i = {

    getNow: function() {

        return (0, a.default)()
    },
getFixedDate: function(e) {

    return (0, a.default)(e, "YYYY-MM-DD")
},
getEndDate: function(e) {

    return e.clone().endOf("month")
},
getWeekDay: function(e) {

    var t = e.clone().locale("en_US");
    return t.weekday() + t.localeData().firstDayOfWeek()
},
getYear: function(e) {

    return e.year()
},
getMonth: function(e) {

    return e.month()
},
getDate: function(e) {

    return e.date()
},
getHour: function(e) {

    return e.hour()
},
getMinute: function(e) {

    return e.minute()
},
getSecond: function(e) {

    return e.second()
},
addYear: function(e, t) {

    return e.clone().add(t, "year")
},
addMonth: function(e, t) {

    return e.clone().add(t, "month")
},
addDate: function(e, t) {

    return e.clone().add(t, "day")
},
setYear: function(e, t) {

    return e.clone().year(t)
},
setMonth: function(e, t) {

    return e.clone().month(t)
},
setDate: function(e, t) {

    return e.clone().date(t)
},
setHour: function(e, t) {

    return e.clone().hour(t)
},
setMinute: function(e, t) {

    return e.clone().minute(t)
},
setSecond: function(e, t) {

    return e.clone().second(t)
},
isAfter: function(e, t) {

    return e.isAfter(t)
},
isValidate: function(e) {

    return e.isValid()
},
locale: {

    getWeekFirstDay: function(e) {

        return (0, a.default)().locale(e).localeData().firstDayOfWeek()
    },
getWeekFirstDate: function(e, t) {

    return t.clone().locale(e).weekday(0)
},
getWeek: function(e, t) {

    return t.clone().locale(e).week()
},
getShortWeekDays: function(e) {

    return (0, a.default)().locale(e).localeData().weekdaysMin()
},
getShortMonths: function(e) {

    return (0, a.default)().locale(e).localeData().monthsShort()
},
format: function(e, t, n) {

    return t.clone().locale(e).format(n)
},
parse: function(e, t, n) {

    for (var r = [], i = 0; i < n.length; i  +=  1) {

        var l = n[i],
        u = t;
        if (l.includes("wo")  ||  l.includes("Wo")) {

            var c = (l = l.replace(/wo/g, "w").replace(/Wo/g, "W")).match(/[-YyMmDdHhSsWwGg]+/g),
            s = u.match(/[-\d]+/g);
            c  &&  s ? (l = c.join(""), u = s.join("")) : r.push(l.replace(/o/g, ""))
        }
    var f = (0, a.default)(u, l, e, !0);
    if (f.isValid()) return f
}
for (var d = 0; d < r.length; d  +=  1) {

    var p = (0, a.default)(t, r[d], e, !1);
    if (p.isValid()) return (0, o.noteOnce)(!1, "Not match any format strictly and fallback to fuzzy match. Please help to fire a issue about this."),
    p
}
return null
}
}
};
t.default = i
}
