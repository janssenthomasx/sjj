/**
 * Module: module_809474
 * Original ID: 809474
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = n(247160);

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
t.default = function(e) {

    function t(e, n, i, a, r) {

        var s;
        (0, o.default)(this, t),
        (s = u(this, t, [e, n, i, a])).tubePickOffset = void 0;
        var l = i.getCenter();
        return s.tubePickOffset = {

            x: r.x - l.x,
            y: r.y - l.y,
            z: r.z - l.z
        },
    s
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "contentPosition",
        get: function() {

            var e = this.entity.getCenter();
            return this.tubePickOffset ? new THREE.Vector3(e.x + this.tubePickOffset.x, e.y + this.tubePickOffset.y, e.z + this.tubePickOffset.z) : new THREE.Vector3(e.x, e.y, e.z)
        }
}])
}(c.CoordinateAxis)
}
