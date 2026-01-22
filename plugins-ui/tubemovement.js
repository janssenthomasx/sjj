/**
 * Module: TubeMovement
 * Original ID: 48300
 * Exports: TubeMovementController, TubeMovement
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TubeMovementController = t.TubeMovement = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294)),
u = n(770439);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.TubeMovement = function(e) {

    function t() {

        return (0, o.default)(this, t),
        d(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "contentPosition",
        get: function() {

            return new THREE.Vector3(this.tubePosition.x, this.tubePosition.y, this.tubePosition.z)
        }
}, {

key: "_updateGizmoShow",
value: function() {

    var e, n, i, o, a;
    this.tubePosition = this.controller.contentPosition, (e = t, n = "_updateGizmoShow", i = this, o = 3, a = (0, l.default)((0, s.default)(1 & o ? e.prototype : e), n, i), 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(i, e)
    } : a)([])
}
}])
}(u.ContentMovement),
t.TubeMovementController = function(e) {

    function t(e, n, i, a, r, s) {

        var l;
        (0, o.default)(this, t),
        (l = d(this, t, [e, n, i, a, r])).tubePickOffset = void 0;
        var c = e.getCenter();
        return l.tubePickOffset = {

            x: s.x - c.x,
            y: s.y - c.y,
            z: s.z - c.z
        },
    l
}
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "contentPosition",
        get: function() {

            var e = this.entity.getCenter();
            return this.tubePickOffset ? new THREE.Vector3(e.x + this.tubePickOffset.x, e.y + this.tubePickOffset.y, e.z + this.tubePickOffset.z) : new THREE.Vector3(e.x, e.y, e.z)
        }
}])
}(u.ContentMovementController)
}
