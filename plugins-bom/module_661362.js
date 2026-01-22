/**
 * Module: module_661362
 * Original ID: 661362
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
        a
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {
        }
}, {

key: "fitForCamera",
value: function() {

    var e = HSApp.App.getApp().getActive2DView(),
    t = e.getViewBox(),
    a = HSApp.View.SVG.Util.ModelPointToCanvas(this.camera),
    n = HSApp.View.SVG.Util.ModelPointToCanvas({

        x: this.camera.target_x,
        y: this.camera.target_y
    }),
r = new HSCore.Util.Math.Vec2(n.x - a.x, n.y - a.y).magnitude() * e.context.getScaleFactor(),
o = Object.assign({
}, t);
r < 32  &&  (o.width  /=  32 / r, o.height  /=  32 / r);
a.x, o.width, a.y, o.height;
var i = o.width,
l = o.height,
c = (a.x - (t.x + t.width / 2)) / 10,
s = (a.y - (t.y + t.height / 2)) / 10,
u = (i - t.width) / 10,
d = (l - t.height) / 10,
p = 0,
f = function() {

    var a = t.x + t.width / 2 + c * p,
    n = t.y + t.height / 2 + s * p,
    r = t.width + p * u,
    o = t.height + p * d;
    e.setViewBox(a - r / 2, n - o / 2, r, o), ++p  <=  10  &&  window.requestAnimationFrame(f)
};
f()
}
}, {

key: "onReceive",
value: function(e, a) {

    var n, r, o, i, s, u = !0;
    switch (e) {

        case "update_clip_value":
        this.camera.near = a.value / 100;
        break;
        case "update_clip_enable":
        this.camera.clip = a.value, this.camera.clip  &&  this.fitForCamera();
        break;
        default:
        u = (n = t, r = "onReceive", o = this, i = 3, s = (0, c.default)((0, l.default)(1 & i ? n.prototype : n), r, o), 2 & i  &&  "function"  ==  typeof s ? function(e) {

            return s.apply(o, e)
        } : s)([e, a])
}
return u
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}])
}(HSApp.Cmd.Command)
}
