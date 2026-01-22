/**
 * Module: I18nextProvider
 * Original ID: 281367
 * Exports: I18nextProvider
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.I18nextProvider = function(e) {

    var t = e.i18n,
    n = e.defaultNS,
    o = e.children,
    i = (0, r.useMemo)((function() {

        return {

            i18n: t,
            defaultNS: n
        }
}), [t, n]);
return (0, r.createElement)(a.I18nContext.Provider, {

    value: i
}, o)
};
var r = n(304883),
a = n(639862)
}
