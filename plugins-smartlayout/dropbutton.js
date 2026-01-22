/**
 * Module: DropButton
 * Original ID: 868365
 * Exports: DropButton
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DropButton = void 0;
var a = o(n(416996)),
i = n(304883);
n(278269);
var r = n(500992),
l = (t.DropButton = function(e) {

    var t = function(e) {

        return n.find((function(t) {

            return t.key   == =  e
        }))
},
n = e.items,
o = e.isSelected,
s = e.currentItemKey,
c = (0, i.useState)(t(s)),
u = (0, a.default)(c, 2),
d = u[0],
p = u[1],
g = (0, i.useState)(!1),
m = (0, a.default)(g, 2),
h = m[0],
f = m[1],
v = (0, i.useState)(!1),
y = (0, a.default)(v, 2),
b = y[0],
_ = y[1];
(0, i.useEffect)((function() {

    p(t(s))
}), [s]);
var S = "text-description";
return S  +=  " ".concat(h ? b ? "hover" : "" : o  ||  b ? "hover" : ""), React.createElement("div", {

    className: "drop-button ".concat(o ? "selected" : "", " ").concat(h ? "hover" : ""),
    onMouseEnter: function() {

        f(!0)
    },
onMouseLeave: function() {

    f(!1)
}
}, React.createElement("div", {

className: "current-item ".concat(o ? "selected" : "", " ").concat(b ? "hover" : ""),
onMouseDown: null  ==  d ? void 0 : d.onMouseDown,
onMouseEnter: function() {

    _(!0)
},
onMouseLeave: function() {

    _(!1)
}
}, n.length > 1 ? React.createElement(r.IconfontView, {

customClass: "tuozhan",
showType: "hs_xiao_shijiantou_tuozhan",
customStyle: {

    fontSize: "9px"
},
hoverColor: "#396EFE",
clickColor: "#396EFE"
}) : void 0, React.createElement("div", {

className: S
}, null  ==  d ? void 0 : d.label)), React.createElement("div", {

className: "sub-items ".concat(h ? "show" : "")
}, n.map((function(e) {

return d   == =  e ? void 0 : React.createElement(l, {

    item: e,
    isCurrent: d   == =  e,
    onMouseDown: function(t) {

        f(!1), p(e), setTimeout((function() {

            var n;
            null   == =  (n = e.onMouseDown)  ||  void 0   == =  n  ||  n.call(e, t)
        }), 0)
}
})
}))))
}, function(e) {

var t = e.item,
n = e.isCurrent,
o = e.onMouseDown,
r = (0, i.useState)(!1),
l = (0, a.default)(r, 2),
s = l[0],
c = l[1],
u = ["sub-item", n ? "current" : "", s ? "hover" : ""];
return React.createElement("div", {

    className: u.join(" "),
    onMouseEnter: function() {

        return c(!0)
    },
onMouseLeave: function() {

    c(!1)
},
onMouseDown: o
}, React.createElement("div", {

className: "text-description ".concat(s ? "hover" : "")
}, t.label))
})
}
