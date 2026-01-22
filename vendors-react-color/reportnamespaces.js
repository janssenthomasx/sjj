/**
 * Module: ReportNamespaces
 * Original ID: 639862
 * Exports: ReportNamespaces, I18nContext
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ReportNamespaces = t.I18nContext = void 0,
t.composeInitialProps = function(e) {

    return function(t) {

        return new Promise((function(n) {

            var r = h();
            e.getInitialProps ? e.getInitialProps(t).then((function(e) {

                n(c(c({
                }, e), r))
        })) : n(r)
}))
}
},
t.getDefaults = function() {

    return f
},
t.getI18n = v,
t.getInitialProps = h,
t.initReactI18next = void 0,
t.setDefaults = d,
t.setI18n = p;
var a = r(n(684190)),
o = r(n(999944)),
i = r(n(797560)),
l = n(304883);

function u(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var r = Object.getOwnPropertySymbols(e);
        t  &&  (r = r.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, r)
}
return n
}

function c(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? u(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : u(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var s,
f = {

    bindI18n: "languageChanged",
    bindI18nStore: "",
    transEmptyNodeValue: "",
    transSupportBasicHtmlNodes: !0,
    transWrapTextNodes: "",
    transKeepBasicHtmlNodesFor: ["br",
        "strong",
        "i",
        "p"],
    useSuspense: !0,
    unescape: n(855901).unescape
};
t.I18nContext = (0, l.createContext)();

function d() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
    };
f = c(c({
}, f), e)
}
t.ReportNamespaces = function() {

    function e() {

        (0, a.default)(this, e),
        this.usedNamespaces = {
        }
}
return (0, o.default)(e, [{

        key: "addUsedNamespaces",
        value: function(e) {

            var t = this;
            e.forEach((function(e) {

                t.usedNamespaces[e]  ||  (t.usedNamespaces[e] = !0)
            }))
    }
}, {

key: "getUsedNamespaces",
value: function() {

    return Object.keys(this.usedNamespaces)
}
}]),
e
}();

function p(e) {

    s = e
}

function v() {

    return s
}
t.initReactI18next = {

    type: "3rdParty",
    init: function(e) {

        d(e.options.react),
        p(e)
    }
};

function h() {

    var e = v(),
    t = e.reportNamespaces ? e.reportNamespaces.getUsedNamespaces() : [],
    n = {
    },
r = {
};
return e.languages.forEach((function(n) {

    r[n] = {
    }, t.forEach((function(t) {

    r[n][t] = e.getResourceBundle(n, t)  ||  {
    }
}))
})),
n.initialI18nStore = r,
n.initialLanguage = e.language,
n
}
}
