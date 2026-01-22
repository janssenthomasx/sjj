/**
 * Module: MixPaintCapture
 * Original ID: 812962
 * Exports: MixPaintCapture
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MixPaintCapture = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = n(518193),
l = n(815362);
t.MixPaintCapture = function() {

    return (0, i.default)((function e(t) {

        (0, o.default)(this, e), this._layer = t
    }), [{

        key: "getCapture",
        value: function(e) {

            var t = r.HSApp.App.getApp().getMain2DView();
            if (t) {

                var n = t.displayList[this._layer.id];
                if (n) {

                    var a = n.pixiNode,
                    o = r.HSApp.View.SVG.PixiGroupTypeEnum,
                    i = [o.Floor, o.Content, o.DoorStone],
                    s = i.filter((function(t) {

                        return !e.includes(t)
                    }));
                if (a  &&  s.length  ! ==   i.length) {

                    var c = new l.Box2;
                    if (i.forEach((function(e) {

                        if (!s.includes(e)) {

                            var t = n.pixiGroups[e];
                            if (t) {

                                var a = t.getLocalBounds();
                                if (a.width > 0  &&  a.height > 0) {

                                    var o = r.HSApp.View.SVG.Util.CanvasLengthToModel(a.width),
                                    i = r.HSApp.View.SVG.Util.CanvasLengthToModel(a.height),
                                    d = r.HSApp.View.SVG.Util.CanvasPointToModel({

                                        x: a.left,
                                        y: a.bottom
                                    }),
                                u = new l.Box2;
                                u.setFromCenterAndSize({

                                    x: d.x + .5 * o,
                                    y: d.y + .5 * i
                                }, {

                                x: o,
                                y: i
                            }), c.union(u)
                    }
            }
    }
})), c.isValid()) {

var d = c.getSize(),
u = a.getLocalBounds(),
p = Math.floor(Math.max(256 * d.x, 256 * d.y)),
g = Math.min(p, 2048),
f = Math.max(1, g / Math.min(u.width, u.height)),
h = 4194304 / (u.width * u.height),
m = Math.min(f, h) / (window.devicePixelRatio  ||  1),
y = [];
i.forEach((function(e) {

    var t = n.pixiGroups[e];
    if (t) {

        var a = t.scale.x,
        o = t.scale.y;
        t.scale.set(a * m, o * m);
        var i = {

            scale: {

                x: a,
                y: o
            }
    };
s.includes(e)  &&  (i.visible = t.visible, t.visible = !1), y.push(i)
} else y.push(void 0)
}));
var _ = t.pixiContext.pixiApp.renderer.plugins.extract.canvas(a);
return i.forEach((function(e, t) {

    var a = n.pixiGroups[e];
    if (a) {

        var o = y[t];
        o  &&  (o.scale  &&  a.scale.set(o.scale.x, o.scale.y), void 0  ! ==   o.visible  &&  (a.visible = o.visible))
    }
})), {

capture: _.toDataURL(),
modelBox: c
}
}
}
}
}
}
}])
}()
}
