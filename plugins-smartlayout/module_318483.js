/**
 * Module: module_318483
 * Original ID: 318483
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(526209));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
n(572758);
var p = t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t, [e])).state = {
        },
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "render",
        value: function() {

            var e = "vdivider-status-bar-container ";
            return this.props.data  &&  this.props.data.className  &&  (e  +=  this.props.data.className), React.createElement("div", {

                className: e
            }, React.createElement("div", {

            className: "vdivider-status-bar"
        }))
}
}])
}(React.Component);
p.propTypes = {

    data: c.default.object
},
p.defaultProps = {

    data: {

        className: ""
    }
}
}
