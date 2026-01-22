/**
 * Module: module_709503
 * Original ID: 709503
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(538639),
c = a(n(304883));

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
n(783527);
t.default = function(e) {

    function t() {

        return (0, r.default)(this, t),
        d(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "render",
        value: function() {

            var e, t = this,
            n = {

                bottom: window.innerHeight - this.props.data.top + 4,
                left: this.props.data.left - 20
            };
        return c.default.createElement("div", {

            className: "camera-view-popup",
            style: n
        }, (e = [], t.props.items.forEach((function(t) {

        e.push(c.default.createElement(u.Row, null, c.default.createElement(u.Button, {

            type: "primary",
            onClick: t.onClick
        }, t.label)))
})), e))
}
}])
}(c.default.Component)
}
