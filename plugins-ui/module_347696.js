/**
 * Module: module_347696
 * Original ID: 347696
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
n(823832);
var d = n(457184);
t.default = function(e) {

    function t() {

        return (0, o.default)(this, t),
        c(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "render",
        value: function() {

            return React.createElement("div", {

                id: "nolistview"
            }, React.createElement("img", {

            src: d
        }), React.createElement("div", null, ResourceManager.getString("no_historical_version")))
}
}])
}(React.Component)
}
