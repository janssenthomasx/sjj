/**
 * Module: Button
 * Original ID: 824596
 * Exports: Button
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Button = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
n(24110);
var d = React.Component;
t.Button = function(e) {

    function t(e) {

        return (0, a.default)(this, t),
        c(this, t, [e])
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "render",
        value: function() {

            var e = this.props,
            t = e.className,
            n = e.label,
            i = e.disabled,
            a = e.visible,
            o = void 0   == =  a  ||  a,
            r = e.showRedDot;
            return React.createElement("div", {

                hidden: !o,
                className: "".concat(t, " ").concat(i  &&  " userinfo-button-disabled")
            }, React.createElement("a", null, React.createElement("span", null, ResourceManager.getString(n))), r  &&  React.createElement("div", {

            className: "user-info-new-red-icon"
        }, React.createElement("span", {

        className: "new-red-icon-text"
    }, "NEW")))
}
}])
}(d)
}
