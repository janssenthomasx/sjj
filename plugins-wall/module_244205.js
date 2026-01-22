/**
 * Module: module_244205
 * Original ID: 244205
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

    function t() {

        var e;
        (0, a.default)(this, t),
        (e = u(this, t)).saved = {

            x: 0,
            y: 0
        },
    e.restored = {

        x: 0,
        y: 0
    };
var n = HSApp.App.getApp();
return e.fp = n.floorplan,
e
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            this.fp.scene.activeLayer.underlay  ||  this.mgr.complete(this), this.saved.x = this.fp.scene.activeLayer.underlay.x, this.saved.y = this.fp.scene.activeLayer.underlay.y
        }
}, {

key: "onCleanup",
value: function() {
}
}, {

key: "onReceive",
value: function(e, n) {

    var i;
    if (this.fp.scene.activeLayer.underlay  &&  (null   == =  (i = this.fp.scene.activeLayer.underlay)  ||  void 0   == =  i  ||  !i.lock)) {

        var a, o, r, c, u, d = n.x,
        p = n.y,
        g = this.fp.scene.activeLayer.underlay.x  ||  0,
        h = this.fp.scene.activeLayer.underlay.y  ||  0;
        switch (e) {

            case "move":
            var f = g + d,
            m = h + p;
            this._move(f, m);
            break;
            case "moveTo":
            this._move(d, p);
            break;
            default:
            return (a = t, o = "onReceive", r = this, c = 3, u = (0, s.default)((0, l.default)(1 & c ? a.prototype : a), o, r), 2 & c  &&  "function"  ==  typeof u ? function(e) {

                return u.apply(r, e)
            } : u)([e, n])
    }
}
}
}, {

key: "_move",
value: function(e, t) {

    this.fp.scene.activeLayer.underlay.x = e, this.fp.scene.activeLayer.underlay.y = t
}
}, {

key: "onUndo",
value: function() {

    this.restored.x = this.fp.scene.activeLayer.underlay.x, this.restored.y = this.fp.scene.activeLayer.underlay.y, this._move(this.saved.x, this.saved.x)
}
}, {

key: "onRedo",
value: function() {

    this._move(this.restored.x, this.restored.x)
}
}])
}(HSApp.Cmd.Command)
}
