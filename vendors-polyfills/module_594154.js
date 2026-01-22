/**
 * Module: module_594154
 * Original ID: 594154
 */

(e, n, t) => {

    "use strict";
    Object.defineProperty(n, "__esModule", {

        value: !0
    });
var r,
a = Object.assign  ||  function(e) {

    for (var n = 1; n < arguments.length; n++) {

        var t = arguments[n];
        for (var r in t) Object.prototype.hasOwnProperty.call(t, r)  &&  (e[r] = t[r])
    }
return e
},
o = t(304883),
i = (r = o)  &&  r.__esModule ? r : {

    default: r
};
n.default = function(e) {

    var n = e.fill,
    t = void 0   == =  n ? "currentColor" : n,
    r = e.width,
    o = void 0   == =  r ? 24 : r,
    l = e.height,
    c = void 0   == =  l ? 24 : l,
    s = e.style,
    u = void 0   == =  s ? {
    } : s,
d = function(e, n) {

    var t = {
    };
for (var r in e) n.indexOf(r)  >=  0  ||  Object.prototype.hasOwnProperty.call(e, r)  &&  (t[r] = e[r]);
return t
}(e, ["fill", "width", "height", "style"]);
return i.default.createElement("svg", a({

    viewBox: "0 0 24 24",
    style: a({

        fill: t,
        width: o,
        height: c
    }, u)
}, d), i.default.createElement("path", {

d: "M12, 18.17L8.83, 15L7.42, 16.41L12, 21L16.59, 16.41L15.17, 15M12, 5.83L15.17, 9L16.58, 7.59L12, 3L7.41, 7.59L8.83, 9L12, 5.83Z"
}))
}
}
