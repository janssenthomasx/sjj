/**
 * Module: module_31074
 * Original ID: 31074
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(797560)),
i = a(n(416996)),
s = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (i.get  ||  i.set) ? o(s, l, i) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
l = n(500992);
n(69136);
var u = a(n(579889));

function c(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}
t.default = function(e) {

    var t = e.data,
    n = t.options,
    a = t.defaultKey,
    r = t.isSpread,
    d = t.defaultRoomName,
    p = t.roomNameTitle,
    f = t.onchange,
    g = void 0   == =  f ? function() {
    } : f,
h = t.onchangeroomname,
v = void 0   == =  h ? function() {
} : h,
m = t.title,
y = t.className,
S = (0, s.useState)({

    id: a,
    label: d
}),
b = (0, i.default)(S, 2),
_ = b[0],
C = b[1],
k = (0, s.useState)(!1),
P = (0, i.default)(k, 2),
w = P[0],
M = P[1],
x = function() {

    return "none"   == =  a
},
H = function(e) {

    var t;
    if (""   == =  e) return n[0];
    if (n  &&  n.length)
    for (var a = 0; a < n.length; a++)
    if (n[a].id   == =  e) {

        t = n[a];
        break
    }
return t
},
R = function(e) {

    var t = HSApp.App.getApp(),
    n = t.selectionManager.selected()[0],
    a = [];
    return t.floorplan.forEachRoom((function(t) {

        t.roomType   == =  e  &&  t.ID  ! ==   n.ID  &&  a.push(t)
    })),
a.length ? a.length : ""
},
E = n;
x()  ||  (E = n.filter((function(e) {

    return "none"  ! ==   e.id
})));
var T = function(e) {

    return s.default.createElement(l.SmartText, null, e)
},
A = function(e) {

    if (null  ! ==   Intl  &&  void 0  ! ==   Intl  &&  Intl.Segmenter) {

        var t = (HSApp.App.getApp().appParams.locale  ||  "zh_CN").replace("_", "-");
        return Array.from(new Intl.Segmenter(t, {

            granularity: "grapheme"
        }).segment(e)).length
}
return Array.from(e).length
}(_.label),
D = Math.max(30 - A, 0),
I = D  <=  0;
return s.default.createElement(s.default.Fragment, null, s.default.createElement("div", {

    className: "property-bar-dropdownroomtypelist ".concat(y)
}, m  &&  s.default.createElement(l.SmartText, {

className: "property-bar-label dropdownroomtypelist-label"
}, m), s.default.createElement("div", {

tabIndex: 2,
className: "property-bar-comp ".concat(x() ? "dropdownroomtypelist-comp__none" : "dropdownroomtypelist-comp")
}, s.default.createElement(l.Select, {

size: "large",
position: "right",
compact: !r,
value: a,
onChange: function(e) {

    var t = n.find((function(t) {

        return t.id   == =  e
    }));
if (t) {

    var r = "",
    o = H(a).label;
    r = d  ! ==   o ? d : t.label + R(t.id), C({

        id: t.id,
        label: r
    }), g  &&  g(t.id, r)
}
}
}, E  &&  E.map((function(e) {

return s.default.createElement(l.Option, {

    title: T(e.label),
    key: e.id,
    value: e.id
}, e.label)
}))))), !x()  &&  s.default.createElement("div", {

className: "property-bar-dropdownroomtypelist ".concat(y)
}, p  &&  s.default.createElement(l.SmartText, {

className: "property-bar-label dropdownroomtypelist-label"
}, p), s.default.createElement("div", {

tabIndex: 3,
className: "property-bar-comp ".concat(x() ? "dropdownroomtypelist-comp__none" : "dropdownroomtypelist-comp")
}, s.default.createElement(l.Tooltip, {

placement: "bottomRight",
title: _.label,
overlayClassName: (0, u.default)(w  &&  "room-name-tooltip__hidden")
}, s.default.createElement(l.Input, {

onChange: function(e) {

    var t = e.currentTarget  &&  e.currentTarget.value;
    C((function(e) {

        return e  ||  (e = {

            id: a  ||  "",
            label: ""
        }), e.label = t,
    function(e) {

        for (var t = 1; t < arguments.length; t++) {

            var n = null  !=  arguments[t] ? arguments[t] : {
            };
        t % 2 ? c(Object(n), !0).forEach((function(t) {

            (0, o.default)(e, t, n[t])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : c(Object(n)).forEach((function(t) {

        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
    }))
}
return e
}({
}, e)
}))
},
onBlur: function() {

    var e = _.label  ||  d;
    v(_.id, e), C({

        id: _.id,
        label: e
    }), M(!1)
},
onFocus: function() {

    !w  &&  M(!0)
},
size: "large",
className: (0, u.default)(w  &&  "tp-input__inputting"),
maxLength: 30,
value: _.label,
defaultValue: d
})), w  &&  s.default.createElement("div", {

className: (0, u.default)("count-down", I  &&  "count-down__error")
}, D))))
}
}
