/**
 * Module: FavInput
 * Original ID: 914511
 * Exports: FavInput
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FavInput = void 0;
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
}(n(304883));
n(754403);
var s = i(n(753130)),
l = i(n(189947)),
c = n(500992);
t.FavInput = function(e) {

    var t = e.className,
    n = void 0   == =  t ? "" : t,
    i = e.type,
    o = e.favoriteGroups,
    u = e.onSubmit,
    d = e.placeholder,
    p = e.onBlur,
    h = e.primaryFocus,
    f = void 0  ! ==   h  &&  h,
    g = e.maxLength,
    m = e.value,
    v = e.checkValid,
    y = e.getValue,
    b = e.initialValid,
    _ = e.errorTips,
    C = void 0   == =  _ ? ResourceManager.getString("favorite_favorite_add_to_group_fail") : _,
    k = (0, r.useRef)(null),
    x = (0, r.useState)(b),
    S = (0, a.default)(x, 2),
    w = S[0],
    T = S[1],
    M = (0, r.useState)(m),
    P = (0, a.default)(M, 2),
    E = P[0],
    A = P[1];
    (0, r.useEffect)((function() {

        f  &&  k.current.focus()
    }));
var H = function(e) {

    var t = e.event,
    n = e.value  ||  t  &&  t.target  &&  t.target.value  ||  "";
    A(n);
    var i = function(e) {

        return v ? v(e) : e ? !o  ||  !s.default.isDuplicateInName(o, e)  &&  !!e.trim() : void 0
    }(n);
T(i),
y  &&  y(n)
},
I = function() {

    w  &&  E  &&  u(E)
};
return r.default.createElement("div", {

    className: "input-body ".concat(i, " ").concat(n, " ").concat(!0   == =  w ? "success" : !1   == =  w ? "failed" : "gray")
}, r.default.createElement(c.Input, {

className: "favorite-input",
placeholder: d  ||  ResourceManager.getString("plugin_catalog_new_group"),
value: E,
onChange: function(e) {

    H({

        event: e
    })
},
onPressEnter: I,
onBlur: function() {

    p  &&  p()
},
ref: k,
maxLength: g
}), r.default.createElement("div", {

className: "icon-clear",
onClick: function() {

    H({

        value: ""
    }), k.current.focus()
}
}, r.default.createElement(l.default.IconfontView, {

showType: "hs_xiao_shanchu",
customStyle: {

    fontSize: "10px"
}
})), r.default.createElement("div", {

className: "iconWrapper",
onMouseDown: I
}, r.default.createElement(l.default.IconfontView, {

showType: "hs_mian_gou",
customClass: "icon",
customStyle: {

    fontSize: "16px",
    color: "#D4D7E1"
}
})), !1   == =  w  &&  r.default.createElement("p", {

className: "error-tips"
}, C))
}
}
