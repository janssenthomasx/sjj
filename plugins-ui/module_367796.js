/**
 * Module: module_367796
 * Original ID: 367796
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(416996)),
r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
s = n(500992);
n(488888);
var l = i(n(679859)),
c = i(n(66133)),
u = i(n(847092)),
d = i(n(667058)),
p = i(n(818887)),
h = i(n(472521));
var f = {

    excellent: {

        fontColor: "#48CBB4",
        bgColor: "rgba(72, 203, 180, 0.12)",
        icon: l.default,
        smallIcon: c.default
    },
good: {

    fontColor: "#FFA023",
    bgColor: "#FFF7E2",
    icon: u.default,
    smallIcon: d.default
},
poor: {

    fontColor: "#FF5B45",
    bgColor: "rgba(255, 91, 69, 0.10)",
    icon: p.default,
    smallIcon: h.default
},
offLine: {

    fontColor: "#FF5B45",
    bgColor: "rgba(255, 91, 69, 0.10)",
    icon: p.default,
    smallIcon: h.default
},
others: {

    fontColor: "#48CBB4",
    bgColor: "#ffffff",
    icon: l.default,
    smallIcon: c.default
}
},
g = function(e) {

    var t = e.data,
    n = e.theme,
    i = e.color,
    o = e.text,
    l = e.setTextInfo,
    c = e.setColorInfo,
    u = e.detectToolNetwork,
    d = e.setNetworkOverviewInfo,
    p = (0, r.useState)(t),
    h = (0, a.default)(p, 2),
    g = h[0],
    m = h[1],
    v = (0, r.useState)(!1),
    y = (0, a.default)(v, 2),
    b = y[0],
    _ = y[1],
    C = (0, r.useState)(o),
    k = (0, a.default)(C, 2),
    x = k[0],
    S = k[1],
    w = (0, r.useState)(i),
    T = (0, a.default)(w, 2),
    M = T[0],
    P = T[1],
    E = Object.values(g).map((function(e) {

        return r.default.createElement("div", {

            className: "status-item"
        }, r.default.createElement(s.Icons, {

        style: {

            fontSize: "18px",
            color: "white",
            verticalAlign: "sub"
        },
    className: "dropdownlist-label-tooltip",
    type: "hs_shuxingmianban_xiangqing_jingshi"
}), r.default.createElement("span", {

className: "name"
}, e.name), "fp"  ! ==   HSApp.Config.TENANT ? r.default.createElement("span", {

className: "subTitle"
}, "(", e.subTitle, ")") : void 0)
}));
return r.default.createElement("div", {

    className: "feedback-list-wrapper ".concat(n)
}, r.default.createElement("div", {

className: "feedback-network"
}, r.default.createElement("div", {

className: "feedback-network-header"
}, r.default.createElement("img", {

src: M.icon
}), r.default.createElement("div", {

className: "result",
style: {

    color: M.fontColor
}
}, x, b ? "" : ", ".concat(ResourceManager.getString("network_detect_test_effect_info")))), r.default.createElement("div", {

className: "feedback-network-body"
}, E)), r.default.createElement("div", {

className: "feedback-network-footer"
}, r.default.createElement("div", {

className: "feedback-network-footer-actions"
}, r.default.createElement(s.Button, {

type: "primary",
disabled: b,
onClick: function() {

    _(!0), S(ResourceManager.getString("network_detect_is_testing")), P(f.others), l(""), c("others"), u().then((function(e) {

        _(!1), S("".concat(ResourceManager.getString("network_detect_test"), ": ").concat(e.gradeName)), P(f[e.grade]), c(e.grade), l(e.gradeName), m(e.statuses), d(e)
    }))
}
}, b ? ResourceManager.getString("network_detect_testing_btn") : ResourceManager.getString("network_detect_reset_test_btn")))))
};
t.default = function(e) {

    var t = (0, r.useState)(!1),
    n = (0, a.default)(t, 2),
    i = n[0],
    o = n[1],
    l = (0, r.useState)(null),
    c = (0, a.default)(l, 2),
    u = c[0],
    d = c[1],
    p = (0, r.useState)(ResourceManager.getString("network_detect_is_testing")),
    h = (0, a.default)(p, 2),
    m = h[0],
    v = h[1],
    y = (0, r.useState)(f.others),
    b = (0, a.default)(y, 2),
    _ = b[0],
    C = b[1];
    (0, r.useEffect)((function() {

        e.data.detectToolNetwork().then((function(e) {

            k(e), d(e.statuses), S(e.grade), x(e.gradeName), w(e), e.grade  &&  "excellent"  ! ==   e.grade  &&  o(!0)
        }))
}), []);
var k = function(t) {

    if (e.data.languageMap  &&  t.statuses)
    for (var n in t.statuses) {

        var i = t.statuses[n].type;
        e.data.languageMap["newtwork_detect_".concat(i)]  &&  (t.statuses[n].name = e.data.languageMap["newtwork_detect_".concat(i)], t.statuses[n].subTitle = e.data.languageMap["newtwork_detect_".concat(i)])
    }
},
x = function(e) {

    v(e ? "".concat(ResourceManager.getString("network_detect_test"), ": ").concat(e) : ResourceManager.getString("network_detect_is_testing"))
},
S = function(e) {

    C(f[e] ? f[e] : f.others)
},
w = function(t) {

    e.setValue({

        internalNetwork: t
    })
};
return r.default.createElement("div", {

    className: "feedback-network-result",
    style: {

        background: _.bgColor,
        cursor: i ? "pointer" : "unset"
    },
onClick: function() {

    i  &&  s.Modal.simple({

        key: "network-list-dialog",
        title: "",
        className: e.data.className,
        content: r.default.createElement(g, {

            data: u,
            text: m,
            color: _,
            theme: e.theme,
            setTextInfo: x,
            setColorInfo: S,
            detectToolNetwork: e.data.detectToolNetwork,
            setNetworkOverviewInfo: w
        }),
    onClose: function() {
    },
enableCheckbox: !1,
showFooter: !1
})
}
}, r.default.createElement("span", {

className: "text",
style: {

    color: _.fontColor
}
}, m), r.default.createElement("span", {

className: "icon"
}, i  &&  r.default.createElement(s.IconfontView, {

customClass: "arrow-icon",
customStyle: {

    fontSize: "12px",
    color: _.fontColor
},
showType: "hs_xiao_danjiantou_you"
}), r.default.createElement("img", {

className: "detect-icon",
src: _.smallIcon
})))
}
}
