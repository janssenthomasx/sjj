/**
 * Module: RotateHoleRequest
 * Original ID: 149269
 * Exports: RotateHoleRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RotateHoleRequest = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(635589);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function f(e, t, n, a) {

    var r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.RotateHoleRequest = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = d(this, t)).hole = void 0,
        n.originalZAngle = void 0,
        n.lastZAngle = void 0,
        n.hole = e,
        n.originalZAngle = n.hole.ZRotation,
        n.lastZAngle = n.hole.ZRotation,
        n
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            this.hole.build(), f(t, "onCommit", this, 3)([])
        }
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "mouseup":
        case "sliderdragend":
        case "hotkeyend":
        case "sliderdragmove":
        break;
        case "dragmove":
        case "hotkey":
        var a = n.delta;
        if (isNaN(a)) break;
        var r = (this.lastZAngle + a) % 360;
        this.lastZAngle = r;
        var o = {

            angle: r,
            offset: isNaN(n.offset) ? 10 : 0,
            mark: 45
        };
    r = void 0  ! ==   HSApp.View.T3d.Util.snapToAngle(o) ? HSApp.View.T3d.Util.snapToAngle(o) : r, this.hole.ZRotation = this.originalZAngle, this.rotateAroundWorldAxis(new THREE.Vector3(0, 0, 1), r - this.originalZAngle);
    break;
    default:
    f(t, "onReceive", this, 3)([e, n])
}
return !0
}
}, {

key: "rotateAroundWorldAxis",
value: function(e, t) {

    c.HSCore.Util.Content.rotateAroundWorldAxis(this.hole, e, t)
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "旋转地洞"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
