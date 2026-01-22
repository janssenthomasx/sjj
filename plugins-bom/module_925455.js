/**
 * Module: module_925455
 * Original ID: 925455
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(126007)),
l = n(a(474653)),
c = n(a(713688)),
s = n(a(690294));

function u(e, t, a) {

    return t = (0, l.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, a  ||  [], (0, l.default)(e).constructor) : t.apply(e, a))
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

    function t(e) {

        var a;
        return (0, r.default)(this, t),
        (a = u(this, t)).camera = e,
        a.saved = {
        },
    a.signalDragEnd = new HSCore.Util.Signal(a),
    a
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "moveTo",
        value: function(e, t) {

            this.camera.target_x = e, this.camera.target_y = t
        }
}, {

key: "onExecute",
value: function() {

    var e = this.camera,
    t = this.saved;
    t.x = e.x, t.y = e.y, t.target_x = e.target_x, t.target_y = e.target_y, t.near = e.near
}
}, {

key: "onReceive",
value: function(e, a) {

    if ("dragmove"   == =  e  &&  a.offset  &&  a.offset.length > 1) {

        var n = a.offset,
        r = new THREE.Vector2(n[0], n[1]),
        o = this.saved,
        i = new THREE.Vector2(o.target_x - o.x, o.target_y - o.y).normalize(),
        s = r.dot(i);
        o.near + s > .001  &&  o.near + s < HSConstants.Constants.FIRSTPERSON_CAMERA_NEAR_MAX  &&  (this.camera.near = o.near + s)
    } else "dragend"   == =  e ? (this.signalDragEnd.dispatch(this.camera), this.mgr.complete()) : (u = t, d = "onReceive", p = this, f = 3, m = (0, c.default)((0, l.default)(1 & f ? u.prototype : u), d, p), 2 & f  &&  "function"  ==  typeof m ? function(e) {

    return m.apply(p, e)
} : m)([e, a]);
var u, d, p, f, m
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}])
}(HSApp.Cmd.Command)
}
