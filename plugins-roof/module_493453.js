/**
 * Module: module_493453
 * Original ID: 493453
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function p(e, t, n, a) {

    var r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, r.default)(this, t),
        (a = c(this, t)).entity = e,
        a.fieldName = n,
        a
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            if (this.entity instanceof HSCore.Model.Pocket  &&  (this.entity.parent instanceof HSCore.Model.Door  ||  this.entity.parent instanceof HSCore.Model.Hole)) {

                var e = this.entity.parent;
                e instanceof HSCore.Model.Hole  &&  e.dirtyGeometry();
                var n = this.entity.parent.host;
                n  &&  n instanceof HSCore.Model.Wall  &&  n.faceList.forEach((function(e) {

                    e.refreshWallMoldings(), e.dirtyGeometry()
                }))
        }
    this.entity instanceof HSCore.Model.Baseboard  &&  Math.abs(this.entity.offset) > 1e-6  &&  (HSCore.Util.Face.removeHoleForMolding(this.entity), HSCore.Util.Face.makeHoleForMolding(this.entity)), p(t, "onCommit", this, 3)([])
}
}, {

key: "onReceive",
value: function(e, n) {

    return "change"  ! ==   e ? p(t, "onReceive", this, 3)([e, n]) : (this.entity[this.fieldName] = n, !0)
}
}, {

key: "getDescription",
value: function() {

    return "改变线条大小"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(HSCore.Transaction.Common.StateRequest)
}
