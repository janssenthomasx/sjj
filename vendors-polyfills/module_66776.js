/**
 * Module: module_66776
 * Original ID: 66776
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(446170)),
i = r(t(564919)),
l = r(t(929216)),
c = r(t(447006)),
s = r(t(43994)),
u = r(t(556071)),
d = r(t(664245)),
f = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? r : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883)),
p = r(t(166861)),
m = r(t(606595)),
h = r(t(827035)),
b = r(t(216719)),
g = r(t(50521)),
v = r(t(44485)),
y = t(367524),
w = t(784745),
x = r(t(420020)),
k = r(t(510413)),
O = r(t(472691)),
E = r(t(503624)),
C = t(210566);
var P = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
_ = ((0, w.tuple)("line", "circle", "dashboard"), (0, w.tuple)("normal", "exception", "active", "success"));
(n.default = function(e) {

    (0, u.default)(t, e);
    var n = (0, d.default)(t);

    function t() {

        var e;
        return (0, l.default)(this, t), (e = n.apply(this, arguments)).renderProgress = function(n) {

            var t, r, a = n.getPrefixCls,
            l = n.direction,
            c = (0, s.default)(e).props,
            u = c.prefixCls,
            d = c.className,
            h = c.size,
            b = c.type,
            g = c.steps,
            v = c.showInfo,
            y = c.strokeColor,
            w = P(c, ["prefixCls", "className", "size", "type", "steps", "showInfo", "strokeColor"]),
            C = a("progress", u),
            _ = e.getProgressStatus(),
            M = e.renderProcessInfo(C, _);
            (0, x.default)(!("successPercent" in c), "Progress", "`successPercent` is deprecated. Please use `success.percent` instead."), "line"   == =  b ? r = g ? f.createElement(E.default, (0, i.default)({
            }, e.props, {

            strokeColor: "string"  ==  typeof y ? y : void 0,
            prefixCls: C,
            steps: g
        }), M) : f.createElement(k.default, (0, i.default)({
    }, e.props, {

    prefixCls: C,
    direction: l
}), M) : "circle"  ! ==   b  &&  "dashboard"  ! ==   b  ||  (r = f.createElement(O.default, (0, i.default)({
}, e.props, {

prefixCls: C,
progressStatus: _
}), M));
var j = (0, p.default)(C, (t = {
}, (0, o.default)(t, "".concat(C, "-").concat(("dashboard"   == =  b ? "circle" : g  &&  "steps")  ||  b), !0), (0, o.default)(t, "".concat(C, "-status-").concat(_), !0), (0, o.default)(t, "".concat(C, "-show-info"), v), (0, o.default)(t, "".concat(C, "-").concat(h), h), (0, o.default)(t, "".concat(C, "-rtl"), "rtl"   == =  l), t), d);
return f.createElement("div", (0, i.default)({
}, (0, m.default)(w, ["status", "format", "trailColor", "strokeWidth", "width", "gapDegree", "gapPosition", "strokeLinecap", "percent", "success", "successPercent"]), {

className: j
}), r)
}, e
}
return (0, c.default)(t, [{

        key: "getPercentNumber",
        value: function() {

            var e = this.props.percent,
            n = void 0   == =  e ? 0 : e,
            t = (0, C.getSuccessPercent)(this.props);
            return parseInt(void 0  ! ==   t ? t.toString() : n.toString(), 10)
        }
}, {

key: "getProgressStatus",
value: function() {

    var e = this.props.status;
    return _.indexOf(e) < 0  &&  this.getPercentNumber()  >=  100 ? "success" : e  ||  "normal"
}
}, {

key: "renderProcessInfo",
value: function(e, n) {

    var t, r = this.props,
    a = r.showInfo,
    o = r.format,
    i = r.type,
    l = r.percent,
    c = (0, C.getSuccessPercent)(this.props);
    if (!a) return null;
    var s = "line"   == =  i;
    return o  ||  "exception"  ! ==   n  &&  "success"  ! ==   n ? t = (o  ||  function(e) {

        return "".concat(e, "%")
    })((0, C.validProgress)(l), (0, C.validProgress)(c)) : "exception"   == =  n ? t = s ? f.createElement(v.default, null) : f.createElement(h.default, null) : "success"   == =  n  &&  (t = s ? f.createElement(g.default, null) : f.createElement(b.default, null)), f.createElement("span", {

    className: "".concat(e, "-text"),
    title: "string"  ==  typeof t ? t : void 0
}, t)
}
}, {

key: "render",
value: function() {

    return f.createElement(y.ConfigConsumer, null, this.renderProgress)
}
}]), t
}(f.Component)).defaultProps = {

type: "line",
percent: 0,
showInfo: !0,
trailColor: null,
size: "default",
gapDegree: void 0,
strokeLinecap: "round"
}
}
