/**
 * Module: module_440813
 * Original ID: 440813
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.createDispatchHook = o,
t.useDispatch = void 0;
var r = n(392879),
a = n(418514);

function o(e) {

    void 0   == =  e  &&  (e = r.ReactReduxContext);
    var t = e   == =  r.ReactReduxContext ? a.useStore : (0, a.createStoreHook)(e);
    return function() {

        return t().dispatch
    }
}
t.useDispatch = o()
}
