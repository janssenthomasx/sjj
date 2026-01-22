/**
 * Module: RotateStructureRequest
 * Original ID: 701359
 * Exports: RotateStructureRequest
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RotateStructureRequest = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
u = n(635589);

function d(e, t, n) {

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

function g(e, t, n, o) {

    var a = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), t, n);
    return 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.RotateStructureRequest = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        (n = d(this, t)).structure = void 0,
        n.originalZAngle = void 0,
        n.lastZAngle = void 0,
        n.structure = e,
        n.originalZAngle = n.structure.ZRotation,
        n.lastZAngle = n.structure.ZRotation;
        var o = u.HSCore.Util.Layer.getEntityLayer(n.structure);
        return u.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(o),
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            this.structure.isWallPart()  &&  (this.structure.rebuild(), u.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit()), g(t, "onCommit", this, 3)([])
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
        var o = n.delta;
        if (isNaN(o)) break;
        var a = (this.lastZAngle + o) % 360;
        this.lastZAngle = a;
        var i = {

            angle: a,
            offset: isNaN(n.offset) ? 10 : 0,
            mark: 45
        };
    a = void 0  ! ==   HSApp.View.T3d.Util.snapToAngle(i) ? HSApp.View.T3d.Util.snapToAngle(i) : a, this.structure.ZRotation = this.originalZAngle, this.rotateAroundWorldAxis(new THREE.Vector3(0, 0, 1), a - this.originalZAngle);
    break;
    default:
    g(t, "onReceive", this, 3)([e, n])
}
return !0
}
}, {

key: "rotateAroundWorldAxis",
value: function(e, t) {

    u.HSCore.Util.Content.rotateAroundWorldAxis(this.structure, e, t)
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "旋转结构体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
