/**
 * Module: module_101648
 * Original ID: 101648
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.useSSR = function(e, t) {

    var n = (arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
    }).i18n,
o = ((0, r.useContext)(a.I18nContext)  ||  {
}).i18n,
i = n  ||  o  ||  (0, a.getI18n)();
if (i.options  &&  i.options.isClone) return;
e  &&  !i.initializedStoreOnce  &&  (i.services.resourceStore.data = e, i.options.ns = Object.values(e).reduce((function(e, t) {

    return Object.keys(t).forEach((function(t) {

        e.indexOf(t) < 0  &&  e.push(t)
    })), e
}), i.options.ns), i.initializedStoreOnce = !0, i.isInitialized = !0);
t  &&  !i.initializedLanguageOnce  &&  (i.changeLanguage(t), i.initializedLanguageOnce = !0)
};
var r = n(304883),
a = n(639862)
}
