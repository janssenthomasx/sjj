/**
 * Module: module_492847
 * Original ID: 492847
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = n.Components = void 0,
n.getTimeProps = function(e) {

    var n = e.format,
    t = e.picker,
    r = e.showHour,
    o = e.showMinute,
    i = e.showSecond,
    l = e.use12Hours,
    c = function(e) {

        if (!e) return [];
        return Array.isArray(e) ? e : [e]
    }(n)[0],
s = (0, a.default)({
}, e);
c  &&  "string"  ==  typeof c  &&  (c.includes("s")  ||  void 0  ! ==   i  ||  (s.showSecond = !1), c.includes("m")  ||  void 0  ! ==   o  ||  (s.showMinute = !1), c.includes("H")  ||  c.includes("h")  ||  void 0  ! ==   r  ||  (s.showHour = !1), (c.includes("a")  ||  c.includes("A"))  &&  void 0   == =  l  &&  (s.use12Hours = !0));
if ("time"   == =  t) return s;
"function"  ==  typeof c  &&  delete s.format;
return {

    showTime: s
}
};
var a = r(t(564919)),
o = r(t(755095)),
i = r(t(308523)),
l = r(t(802282)),
c = r(t(745301));
n.Components = {

    button: o.default,
    rangeItem: i.default
};
n.default = function(e) {

    var n = (0, l.default)(e),
    t = n.DatePicker,
    r = n.WeekPicker,
    a = n.MonthPicker,
    o = n.YearPicker,
    i = n.TimePicker,
    s = n.QuarterPicker,
    u = (0, c.default)(e),
    d = t;
    return d.WeekPicker = r,
    d.MonthPicker = a,
    d.YearPicker = o,
    d.RangePicker = u,
    d.TimePicker = i,
    d.QuarterPicker = s,
    d
}
}
