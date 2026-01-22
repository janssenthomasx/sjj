/**
 * Module: module_833811
 * Original ID: 833811
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(9038)),
u = n(759438),
p = n(645587);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.default = function(e) {

    function t() {

        return (0, o.default)(this, t),
        d(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "imageSearchIcon",
        get: function() {

            return u.ImageSearchButton
        }
}, {

key: "imageSearchPage",
get: function() {

    return p.ImageSearchPage
}
}])
}(c.default)
}
