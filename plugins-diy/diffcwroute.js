/**
 * Module: DiffCWRoute
 * Original ID: 900004
 * Exports: DiffCWRoute
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DiffCWRoute = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(635589);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.DiffCWRoute = function(e) {

    function t() {

        var e;
        (0, o.default)(this, t);
        for (var n = arguments.length, a = new Array(n), i = 0; i < n; i++) a[i] = arguments[i];
        return (e = d(this, t, [].concat(a))).type = void 0,
        e.path = void 0,
        e.srcId = void 0,
        e.destId = void 0,
        e
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "diameter",
        get: function() {

            var e = c.HSCore.Model.CWTubeDiameterEnum.D25;
            return this.type  ! ==   c.HSCore.Model.CWStrongElecComp.Type  &&  this.type  ! ==   c.HSCore.Model.CWWeakElecComp.Type  ||  (e = c.HSCore.Model.CWTubeDiameterEnum.D16), e
        }
}, {

key: "setParams",
value: function(e) {

    this.type = e.type, this.path = e.path, this.srcId = e.srcId, this.destId = e.destId
}
}])
}(c.HSCore.Model.Entity)
}
