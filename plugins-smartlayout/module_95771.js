/**
 * Module: module_95771
 * Original ID: 95771
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = i;
var a = o(n(526209));

function i(e) {

    var t = e.isTopLevel,
    n = e.visible,
    o = void 0   == =  n  ||  n,
    a = t ? "rightline" : "bottomline";
    return React.createElement("li", {

        className: a,
        hidden: !o
    })
}
i.propTypes = {

    isTopLevel: a.default.bool
},
i.defaultProps = {

    isTopLevel: !1
}
}
