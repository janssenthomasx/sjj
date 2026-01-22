/**
 * Module: module_784057
 * Original ID: 784057
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0,
n(575637);
var i = n(500992);
t.default = function(e) {

    var t = e.url,
    n = void 0   == =  t ? "/mgm" : t,
    a = e.onClose;
    return React.createElement("div", {

        className: "mgm-modal"
    }, React.createElement("div", {

    className: "mgm-content"
}, a  &&  React.createElement("div", {

className: "close-btn",
onClick: a
}, React.createElement(i.IconfontView, {

showType: "hs_shuidian_peidian_duanluqi1",
customStyle: {

    fontSize: "20px"
}
})), React.createElement("iframe", {

className: "mgm-iframe",
src: n
})))
}
}
