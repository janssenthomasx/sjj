/**
 * Module: module_465792
 * Original ID: 465792
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = {
    };
return Object.keys(e).forEach((function(n) {

    "data-"  ! ==   n.substr(0, 5)  &&  "aria-"  ! ==   n.substr(0, 5)  &&  "role"  ! ==   n  &&  "name"  ! ==   n  ||  "data-__"   == =  n.substr(0, 7)  ||  (t[n] = e[n])
})),
t
},
t.getValue = n,
t.leftPad = function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : "0",
    r = String(e);
    for (; r.length < t;) r = "".concat(n).concat(e);
    return r
},
t.toArray = function(e) {

    if (null  ==  e) return [];
    return Array.isArray(e) ? e : [e]
},
t.tuple = void 0,
t.updateValues = function(e, t, r) {

    var a = [n(e, 0),
        n(e, 1)];
    if (a[r] = "function"  ==  typeof t ? t(a[r]) : t, !a[0]  &&  !a[1]) return null;
    return a
};
t.tuple = function() {

    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return t
};

function n(e, t) {

    return e ? e[t] : null
}
}
