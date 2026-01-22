/**
 * Module: Loading
 * Original ID: 351698
 * Exports: Loading
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.showLoading = t.Loading = void 0;
var a = o(n(304883)),
i = n(538639);
n(639324);
var r = o(n(276033)),
l = (t.showLoading = function(e) {

    var t = e.className  ||  "full-screen-loading-container",
    n = document.querySelector(".".concat(t));
    if (!n) {

        var o = document.createElement("div");
        o.className = t, document.body.appendChild(o), n = o
    }!e.show  &&  n ? r.default.unmountComponentAtNode(n) : r.default.render(a.default.createElement(l, null), n)
}, t.Loading = function() {

return a.default.createElement("div", {

    className: "full-screen-loading-mask"
}, a.default.createElement("div", {

className: "full-screen-loading"
}, a.default.createElement(i.Spin, {

size: "large"
})))
})
}
