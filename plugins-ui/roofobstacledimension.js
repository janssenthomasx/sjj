/**
 * Module: RoofObstacleDimension
 * Original ID: 124085
 * Exports: RoofObstacleDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoofObstacleDimension = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = n(908236);

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.RoofObstacleDimension = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        (a = u(this, t, [e, n, i])).isEnable = !0,
        a
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "_isParallel",
        value: function(e, t) {

            var n = (e.rotation + 90 + 180) % 180,
            i = (t.rotation + 180) % 180;
            return HSCore.Util.Math.nearlyEquals(n, i, this.angle_tolerance)
        }
}, {

key: "_isPerpendicular",
value: function(e, t) {

    var n = (e.rotation + 90 + 180) % 180,
    i = (t.rotation + 180) % 180;
    return HSCore.Util.Math.nearlyEquals(90, Math.abs(n - i), this.angle_tolerance)  ||  HSCore.Util.Math.nearlyEquals(n, 90 - i, this.angle_tolerance)
}
}, {

key: "_computeParallelWallDimension",
value: function(e) {

    e.forEach((function(e) {

        if (!(this.entity.z > e.height3d)) {

            var t = HSCore.Util.Math.getPerpendicularIntersect(this.entity, e.from, e.to);
            if (HSCore.Util.Math.isPointInLineSegment(t, e.from, e.to)) {

                var n = new THREE.Vector2(t.x - this.entity.x, t.y - this.entity.y),
                i = n.length(),
                o = (new THREE.Vector2).copy(n);
                o = {

                    x: (o = o.setLength(this.entity.XSize / 2).add(this.entity)).x,
                    y: o.y
                };
            var a = n.setLength(i - e.width / 2).add(this.entity),
            r = new THREE.Vector2(a.x - o.x, a.y - o.y).length();
            if (this._isLegalValue(r)) this.linearDimensionGizmoDatas.find((function(e) {

                return HSCore.Util.Math.isSamePoint(e.startPoint, o)  &&  HSCore.Util.Math.isSamePoint(e.endPoint, a)
            }))  ||  this.linearDimensionGizmoDatas.push({

            startPoint: o,
            endPoint: a
        })
}
}
}), this)
}
}])
}(c.FurnitureDimension)
}
