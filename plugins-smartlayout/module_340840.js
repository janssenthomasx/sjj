/**
 * Module: module_340840
 * Original ID: 340840
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(592136)),
i = o(n(126007)),
r = o(n(474653)),
l = o(n(713688)),
s = o(n(690294)),
c = o(n(684190)),
u = o(n(999944)),
d = o(n(286787)),
p = o(n(294474)),
g = ["name"];

function m(e, t, n) {

    return t = (0, r.default)(t),
    (0, i.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, r.default)(e).constructor) : t.apply(e, n))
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
var f = function() {

    return (0, u.default)((function e(t) {

        (0, c.default)(this, e), this.timeout = t  ||  5e3
    }), [{

        key: "lock",
        value: function(e) {

            e  &&  e.disable  &&  (e.disable(), setTimeout(this.unlock.bind(this, e), this.timeout))
        }
}, {

key: "unlock",
value: function(e) {

    e  &&  e.enable  &&  e.enable()
}
}])
}();
t.default = function(e) {

    function t(e, n) {

        var o;
        (0, c.default)(this, t);
        var i = e.name,
        r = (0, a.default)(e, g);
        return o = m(this, t, [i, n]),
        Object.assign(o.data, {

            label: "",
            icon: "",
            iconhover: "",
            styleName: "",
            catagory: "",
            tooltip: "",
            lineType: "",
            width: void 0,
            onclick: HSCore.Util.Object.nullFunction,
            isPressed: !1
        }),
    o.setData(r),
    o
}
return (0, s.default)(t, e),
(0, u.default)(t, [{

        key: "type",
        get: function() {

            return p.default.button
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

    var e, n, o, a, i;
    this.isEnabled()  &&  (this.data.lock  &&  (!0   == =  this.data.lock ? (this.data.lock = new f, this.data.lock.lock(this)) : this.data.lock.lock(this)), this.data.onclick(), (e = t, n = "click", o = this, a = 3, i = (0, l.default)((0, r.default)(1 & a ? e.prototype : e), n, o), 2 & a  &&  "function"  ==  typeof i ? function(e) {

        return i.apply(o, e)
    } : i)([]))
}
}])
}(d.default)
}
