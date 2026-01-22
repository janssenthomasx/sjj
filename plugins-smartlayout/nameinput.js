/**
 * Module: NameInput
 * Original ID: 36508
 * Exports: NameInput
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NameInput = void 0;
var i = o(n(416996)),
r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? o : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
l = n(500992),
s = n(538639),
c = o(n(579889));
n(793403);
t.NameInput = function(e) {

    var t = e.value,
    n = e.commitEditingName,
    o = (0, r.useRef)(null),
    a = (0, r.useState)(t),
    u = (0, i.default)(a, 2),
    d = u[0],
    p = u[1],
    g = (0, r.useState)(!1),
    m = (0, i.default)(g, 2),
    h = m[0],
    f = m[1];
    (0, r.useEffect)((function() {

        f((null  ==  d ? void 0 : d.length) > 20)
    }), [d]),
(0, r.useEffect)((function() {

    o.current  &&  o.current.focus()
}), []);
var v = function() {

    n(d)
};
return r.default.createElement("div", {

    className: "task-view-name-input"
}, r.default.createElement(s.Input, {

onClick: function(e) {

    return e.stopPropagation()
},
ref: o,
className: (0, c.default)("name-input", h  &&  "error"),
value: d,
allowClear: !0,
maxLength: 20,
onChange: function(e) {

    p(e.target.value)
},
onPressEnter: v,
onFocus: function(e) {

    var t;
    null   == =  (t = e.target)  ||  void 0   == =  t  ||  t.select()
},
onBlur: function() {

    n(d)
}
}), r.default.createElement("div", {

className: "iconWrapper",
onMouseDown: v
}, r.default.createElement(l.IconfontView, {

showType: "hs_mian_gou",
customClass: "icon",
customStyle: {

    fontSize: "16px",
    color: "#D4D7E1"
}
})))
}
}
