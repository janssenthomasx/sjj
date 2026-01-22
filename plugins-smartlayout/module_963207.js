/**
 * Module: module_963207
 * Original ID: 963207
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(592136)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(713688)),
u = o(n(690294)),
d = o(n(286787)),
p = o(n(294474)),
g = ["name"];

function m(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n) {

        var o;
        (0, i.default)(this, t);
        var r = e.name,
        l = (0, a.default)(e, g);
        return o = m(this, t, [r, n]),
        Object.assign(o.data, {

            label: "",
            icon: "",
            tooltip: "",
            onclick: HSCore.Util.Object.nullFunction,
            isPressed: !1
        }),
    o.setData(l),
    o
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "type",
        get: function() {

            return p.default.image
        }
}, {

key: "setPressed",
value: function(e) {

    this.setData({

        isPressed: e
    })
}
}, {

key: "click",
value: function() {

    var e, n, o, a, i;
    this.data.onclick(), (e = t, n = "click", o = this, a = 3, i = (0, c.default)((0, s.default)(1 & a ? e.prototype : e), n, o), 2 & a  &&  "function"  ==  typeof i ? function(e) {

        return i.apply(o, e)
    } : i)([])
}
}])
}(d.default)
}
