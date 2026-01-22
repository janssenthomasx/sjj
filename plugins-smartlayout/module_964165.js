/**
 * Module: module_964165
 * Original ID: 964165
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

function f(e, t, n, o) {

    var a = (0, c.default)((0, s.default)(1 & o ? e.prototype : e), t, n);
    return 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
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
            tooltip: "",
            isChecked: e.isChecked,
            onchange: HSCore.Util.Object.nullFunction
        }),
    o.setData(l),
    o
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "type",
        get: function() {

            return p.default.checkbox
        }
}, {

key: "setChecked",
value: function(e) {

    this.setData({

        isChecked: e
    })
}
}, {

key: "click",
value: function() {

    this.data.onclick  &&  this.data.onclick(), this.setChecked(!this.data.isChecked), f(t, "click", this, 3)([])
}
}, {

key: "setData",
value: function(e) {

    if (e) {

        var n = this.data.isChecked;
        f(t, "setData", this, 3)([e]);
        var o = this.parent;
        o  &&  o.setChecked(this.data.isChecked), n  ! ==   this.data.isChecked  &&  this.data.onchange(this.data.isChecked)
    }
}
}, {

key: "setDataOnly",
value: function(e) {

    e  &&  Object.assign(this.data, e)
}
}])
}(d.default)
}
