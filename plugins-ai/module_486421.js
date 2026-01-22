/**
 * Module: module_486421
 * Original ID: 486421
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
s = a(n(690294));
n(911980);
var c = a(n(131911));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
}(t.default = function(e) {

function t(e) {

    return (0, o.default)(this, t), u(this, t, [e])
}
return (0, s.default)(t, e), (0, i.default)(t, [{

        key: "render",
        value: function() {

            var e = "loading-icon";
            return e  +=  this.props.show ? " show-loading-icon" : " hide-loading-icon", e  +=  this.props.className ? " " + this.props.className : "", React.createElement("div", {

                className: e
            }, React.createElement("img", {

            src: c.default
        }))
}
}])
}(React.PureComponent)).defaultProps = {

show: !0
}
}
