/**
 * Module: module_617960
 * Original ID: 617960
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(592136)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(690294)),
c = a(n(693635)),
d = a(n(681226)),
p = ["name"];

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

    function t(e, n) {

        var a;
        (0, o.default)(this, t);
        var i = e.name,
        s = (0, r.default)(e, p);
        return a = f(this, t, [i, n]),
        Object.assign(a.data, {

            label: "",
            icon: "",
            width: void 0,
            onclick: HSCore.Util.Object.nullFunction,
            isPressed: !1
        }),
    a.setData(s),
    a
}
return (0, u.default)(t, e),
(0, i.default)(t, [{

        key: "type",
        get: function() {

            return d.default.button
        }
}, {

key: "setPressed",
value: function(e) {

    this.setData({

        isPressed: e
    })
}
}, {

key: "setLabel",
value: function(e) {

    this.setData({

        label: e
    })
}
}, {

key: "click",
value: function() {

    this.data.onclick()
}
}])
}(c.default)
}
