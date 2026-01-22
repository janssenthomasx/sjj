/**
 * Module: module_991533
 * Original ID: 991533
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.browserPrefixToKey = a,
t.browserPrefixToStyle = function(e, t) {

    return t ? "-".concat(t.toLowerCase(), "-").concat(e) : e
},
t.default = void 0,
t.getPrefix = r;
var n = ["Moz",
    "Webkit",
    "O",
    "ms"];

function r() {

    var e,
    t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "transform";
    if ("undefined"  ==  typeof window) return "";
    var r = null   == =  (e = window.document)  ||  void 0   == =  e  ||  null   == =  (e = e.documentElement)  ||  void 0   == =  e ? void 0 : e.style;
    if (!r) return "";
    if (t in r) return "";
    for (var o = 0; o < n.length; o++)
    if (a(t, n[o]) in r) return n[o];
    return ""
}

function a(e, t) {

    return t ? "".concat(t).concat(function(e) {

        for (var t = "", n = !0, r = 0; r < e.length; r++) n ? (t  +=  e[r].toUpperCase(), n = !1) : "-"   == =  e[r] ? n = !0 : t  +=  e[r];
        return t
    }(e)) : e
}
t.default = r()
}
