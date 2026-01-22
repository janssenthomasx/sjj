/**
 * Module: MultiContentselection
 * Original ID: 303579
 * Exports: MultiContentselection
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MultiContentselection = void 0;
var o = i(n(420799)),
a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(690294)),
u = i(n(488211));

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.MultiContentselection = function(e) {

    function t(e, n, i, o) {

        var r;
        return (0, a.default)(this, t),
        (r = d(this, t, [e, n, i]))._addDimension(e, n, i, o),
        r
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "_addDimension",
        value: function(e, t, n, i) {

            var a = [];
            n.forEach((function(e) {

                var t, n = null   == =  (t = e.getProxyObject())  ||  void 0   == =  t ? void 0 : t.getDoor(e);
                null  !=  n  &&  n.length  &&  a.push.apply(a, (0, o.default)(n))
            })), this.addChildGizmo(new u.default(e, t, n, i, a))
    }
}])
}(HSApp.View.Base.Gizmo)
}
