/**
 * Module: module_129243
 * Original ID: 129243
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(690294)),
s = n(a(304883));

function u(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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
t.default = function(e) {

    function t(e) {

        var a;
        return (0, r.default)(this, t),
        (a = u(this, t, [e]))._onLoad = a._onLoad.bind(a),
        a
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "_onLoad",
        value: function() {

            this.props.onLoad  &&  this.props.onLoad()
        }
}, {

key: "render",
value: function() {

    return s.default.createElement("img", {

        className: this.props.className,
        ref: "image",
        onLoad: this._onLoad,
        src: this.props.src
    })
}
}])
}(s.default.Component)
}
