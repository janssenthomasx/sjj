/**
 * Module: DiffCW
 * Original ID: 939473
 * Exports: DiffCW
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DiffCW = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(635589),
d = n(900004);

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
}
t.DiffCW = function(e) {

    function t() {

        return (0, o.default)(this, t),
        u(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "diffRoutes",
        get: function() {

            var e = Object.values(this._children),
            t = [];
            return 0   == =  e.length  ||  e.forEach((function(e) {

                e instanceof d.DiffCWRoute  &&  t.push(e)
            })), t
    }
}, {

key: "addDiffTubes",
value: function(e) {

    var t = [],
    n = this.diffRoutes;
    e.forEach((function(e) {

        n.find((function(t) {

            return t   == =  e
        }))  ||  t.push(e)
})), this.addChild(t)
}
}])
}(c.HSCore.Model.Entity)
}
