/**
 * Module: module_891819
 * Original ID: 891819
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
r = i(n(429592)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(690294)),
u = (i(n(941587)), n(289659));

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
t.default = function(e) {

    function t(e, n, i, a, s, l, c, u) {

        var p;
        return (0, o.default)(this, t),
        p = d(this, t, l ? [e, n, i, a, s, l, c, u] : [e, n, i, a, s, new h(i, e, void 0, c, u), c, u]),
        (0, r.default)(p)
    }
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "contentPosition",
        get: function() {

            var e = this.content;
            return this.activeContext.selectLightTarget ? new THREE.Vector3(e.XTarget, e.YTarget, e.ZTarget) : new THREE.Vector3(e.x, e.y, e.z)
        }
}])
}(u.ContentLift);
var h = function(e) {

    function t(e, n, i, a, r) {

        (0, o.default)(this, t);
        var s = i;
        return s  ||  (s = r.selectLightTarget ? new HSApp.View.Base.LightTarget.LightTargetController(e, n) : new HSApp.View.Base.Light.LightController(e, n)),
        d(this, t, [e, n, s, a, r])
    }
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "contentPosition",
        get: function() {

            var e = this.entity;
            return this.activeContext.selectLightTarget ? new THREE.Vector3(e.XTarget, e.YTarget, e.ZTarget) : new THREE.Vector3(e.x, e.y, e.z)
        }
}])
}(u.ContentLiftController)
}
