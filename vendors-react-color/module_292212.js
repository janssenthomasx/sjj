/**
 * Module: module_292212
 * Original ID: 292212
 */

(e, t) => {

    function n() {

        if (console  &&  console.warn) {

            for (var e, t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
            "string"  ==  typeof n[0]  &&  (n[0] = "react-i18next:: ".concat(n[0])),
            (e = console).warn.apply(e, n)
        }
}
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.getDisplayName = function(e) {

    return e.displayName  ||  e.name  ||  ("string"  ==  typeof e  &&  e.length > 0 ? e : "Unknown")
},
t.hasLoadedNamespace = function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
    };
if (!t.languages  ||  !t.languages.length) return a("i18n.languages were undefined or empty", t.languages),
!0;
if (void 0   == =  t.options.ignoreJSONStructure) return function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
    },
r = t.languages[0],
a = !!t.options  &&  t.options.fallbackLng,
o = t.languages[t.languages.length - 1];
if ("cimode"   == =  r.toLowerCase()) return !0;
var i = function(e, n) {

    var r = t.services.backendConnector.state["".concat(e, "|").concat(n)];
    return -1   == =  r  ||  2   == =  r
};
return !(n.bindI18n  &&  n.bindI18n.indexOf("languageChanging") > -1  &&  t.services.backendConnector.backend  &&  t.isLanguageChangingTo  &&  !i(t.isLanguageChangingTo, e))  &&  (!!t.hasResourceBundle(r, e)  ||  (!(t.services.backendConnector.backend  &&  (!t.options.resources  ||  t.options.partialBundledLanguages))  ||  !(!i(r, e)  ||  a  &&  !i(o, e))))
}(e, t, n);
return t.hasLoadedNamespace(e, {

    precheck: function(t, r) {

        if (n.bindI18n  &&  n.bindI18n.indexOf("languageChanging") > -1  &&  t.services.backendConnector.backend  &&  t.isLanguageChangingTo  &&  !r(t.isLanguageChangingTo, e)) return !1
    }
})
},
t.loadNamespaces = function(e, t, n) {

    e.loadNamespaces(t, (function() {

        if (e.isInitialized) n();
        else {

            e.on("initialized", (function t() {

                setTimeout((function() {

                    e.off("initialized", t)
                }), 0), n()
        }))
}
}))
},
t.warn = n,
t.warnOnce = a;
var r = {
};

function a() {

    for (var e = arguments.length, t = new Array(e), a = 0; a < e; a++) t[a] = arguments[a];
    "string"  ==  typeof t[0]  &&  r[t[0]]  ||  ("string"  ==  typeof t[0]  &&  (r[t[0]] = new Date), n.apply(void 0, t))
}
}
