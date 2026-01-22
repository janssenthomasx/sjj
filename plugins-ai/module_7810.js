/**
 * Module: module_7810
 * Original ID: 7810
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = n(553050),
i = a(n(694013)),
r = a(n(760779)),
l = n(394779).A,
s = n(439118).default,
c = [(0, o.applyMiddleware)(s),
    l({

        type: r.default.RESET_STATE,
        data: "payload"
    })],
u = "__REDUX_DEVTOOLS_EXTENSION__";
window[u]  &&  HSApp.App.getApp().appParams.debug  &&  c.push(window[u]());
var p = o.compose.apply(void 0, c),
d = (0, o.createStore)(i.default, void 0, p);
t.default = d
}
