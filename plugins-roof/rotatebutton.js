/**
 * Module: RotateButton
 * Original ID: 127857
 * Exports: RotateButton
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RotateButton = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(500992),
c = n(678797);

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
n(538836);
t.RotateButton = function(e) {

    function t(e) {

        return (0, r.default)(this, t),
        d(this, t, [e])
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "handleIconClick",
        value: function(e) {

            var t = this.props.data.onIconClick;
            t  &&  t(e)
        }
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.data,
    n = t.rotateValue,
    a = t.label,
    r = t.icon,
    o = void 0   == =  r ? "hs_shuxingmianban_xuanzhuan90" : r;
    return React.createElement("div", {

        className: "rotate-align-container"
    }, React.createElement(u.SmartText, {

    className: "rotate-align-label"
}, "".concat(a)), React.createElement("span", {

className: "rotate-value-label"
}, React.createElement(u.SmartText, {

className: "rotate-align-label"
}, "".concat(n))), React.createElement("span", {

className: "rotate-image-button-icon",
onClick: function(t) {

    e.handleIconClick(t)
}
}, React.createElement(c.Icons, {

type: o
})))
}
}])
}(React.Component)
}
