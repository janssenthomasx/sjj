/**
 * Module: module_542402
 * Original ID: 542402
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
}(t.default = function(e) {

function t() {

    return (0, a.default)(this, t), u(this, t, arguments)
}
return (0, s.default)(t, e), (0, i.default)(t, [{

        key: "onClick",
        value: function() {

            this.props.onSelected  &&  !this.props.selected  &&  this.props.onSelected(this.props.lang.code)
        }
}, {

key: "render",
value: function() {

    return React.createElement("li", {

        className: "lang-item pointer",
        onClick: this.onClick.bind(this)
    }, React.createElement("span", null, this.props.lang.displayName))
}
}])
}(React.Component)).propTypes = {

lang: c.default.object,
selected: c.default.bool,
onSelected: c.default.func
}
}
