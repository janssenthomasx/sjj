/**
 * Module: module_418514
 * Original ID: 418514
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.createStoreHook = i,
t.useStore = void 0;
var r = n(304883),
a = n(392879),
o = n(449886);

function i(e) {

    void 0   == =  e  &&  (e = a.ReactReduxContext);
    var t = e   == =  a.ReactReduxContext ? o.useReduxContext : function() {

        return (0, r.useContext)(e)
    };
return function() {

    return t().store
}
}
t.useStore = i()
}
