/**
 * Module: module_738322
 * Original ID: 738322
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294));

function u(e, t, n) {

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
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = u(this, t))._contents = e,
        a._modelToScreen = n,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            this._session = this.context.transManager.startSession({

                undoRedo: !1
            })
    }
}, {

key: "onCleanup",
value: function() {

    this._session.commit()
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "isHostToWall",
value: function(e) {

    return (e.instanceOf(HSConstants.ModelClass.NgOpening)  ||  e instanceof HSCore.Model.CustomizedModel  ||  e.instanceOf(HSConstants.ModelClass.NgBayWindow))  &&  e._host.instanceOf(HSConstants.ModelClass.NgWall)
}
}, {

key: "calculateOffset",
value: function(e) {

    var t = this,
    n = [];
    return this._contents.forEach((function(a) {

        if (t.isHostToWall(a)) {

            var o = a._host;
            if (HSCore.Util.Math.nearlyEquals(o.to.x, o.from.x)) n.push({

                38: [0, e],
                40: [0, -e]
            });
        else if (HSCore.Util.Math.nearlyEquals(o.to.y, o.from.y)) n.push({

            37: [-e, 0],
            39: [e, 0]
        });
    else {

        var i = (o.to.y - o.from.y) / (o.to.x - o.from.x),
        r = {

            37: [-e, -e * i],
            39: [e, e * i]
        };
    i > 0 ? (r[38] = r[39], r[40] = r[37]) : (r[38] = r[37], r[40] = r[39]), n.push(r)
}
} else n.push({

38: [0, e],
40: [0, -e],
37: [-e, 0],
39: [e, 0]
})
})), n
}
}, {

key: "onReceive",
value: function(e, n) {

    var a, o, i, r, c, u = !0;
    switch (e) {

        case "keyup":
        this.mgr.complete(this);
        for (var p = 0, d = this._contents.length; p < d; p++) {

            var g = this._contents[p];
            HSApp.Util.Opening.isOpening(g)  &&  (g.build  &&  g.build(), g.dirtyGeometry(), g.hostFace  &&  g.hostFace.dirtyGeometry(), g.refreshFloorGeometry  &&  g.refreshFloorGeometry(), g.refreshBothWallFaceGeometry  &&  g.refreshBothWallFaceGeometry())
        }
    break;
    case "keydown":
    var f = 2 / this._modelToScreen;
    n.event.shiftKey  &&  (f = .001);
    for (var m = [], h = this.calculateOffset(f), y = 0; y < h.length; y++) {

        var v = this._contents[y],
        C = h[y][n.keyCode];
        if (C) {

            var _ = this._restrictOffset(v, C);
            m.push({

                x: _.x,
                y: _.y,
                rotation: _.rotation
            })
    }
}
if (m.length > 0  &&  m.length   == =  this._contents.length) {

    var S = this.context.transManager,
    b = S.createRequest(HSFPConstants.RequestType.MoveContent, [this._contents, m]);
    S.commit(b)
}
break;
default:
u = (a = t, o = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

    return c.apply(i, e)
} : c)([e, n])
}
return u
}
}, {

key: "_restrictOffset",
value: function(e, t) {

    var n = new HSCore.Util.Math.Vec2(e.x + t[0], e.y + t[1]);
    if (!HSApp.Util.Opening.isOpening(e)) return n;
    var a = HSApp.Util.Opening.getClosestAdjacentPointOnWall(e, HSApp.App.DimensionTypeEnum.inner);
    if (!a) {

        var o = e.host;
        if (!(o instanceof HSCore.Model.Wall)) return;
        if (o.curve.isArc2d()) {

            var i = o.curve,
            r = i.getProjectedPtBy(n),
            l = i.getStartParam(),
            s = i.getEndParam(),
            c = i.getParamAt(r);
            Object.values(o.openings).forEach((function(t) {

                if (t  ! ==   e) {

                    var n = HSApp.Util.Opening._computeOpeningGeometry(t),
                    a = i.getParamAt(n[0]),
                    o = i.getParamAt(n[3]);
                    c < a ? s = s > a ? a : s : l = l < o ? o : l
                }
        }));
    var u = i.getPtAt(l),
    p = i.getPtAt(s),
    d = HSApp.Util.Opening._computeOpeningGeometry({

        getHost: function() {

            return e.getHost()
        },
    XSize: e.XSize,
    x: r.x,
    y: r.y
}),
g = i.getProjectedPtBy(d[0]),
f = i.getProjectedPtBy(d[3]);
if (i.IsInRangeInner(g, u, p)  &&  i.IsInRangeInner(f, u, p)) {

    var m = i.getTangentAt(i.getParamAt(r)).angleTo({

        x: -1,
        y: 0
    }) / Math.PI * 180;
return {

    x: r.x,
    y: r.y,
    rotation: m
}
}
return {

    x: e.x,
    y: e.y
}
}
return n
}
if (a.overlapped) return n;
var h = a.start,
y = a.end,
v = HSCore.Util.Math.Vec2.fromCoordinate(y).subtract(h);
v.normalize();
var C = new HSCore.Util.Math.Line(h.x, h.y, y.x, y.y).getClosestPoint(e.x, e.y),
_ = HSCore.Util.Math.Vec2.fromCoordinate(e).subtract(C),
S = v.clone().scale(this._contents[0].XSize / 2);
if (this._contents[0] instanceof HSCore.Model.POrdinaryWindow  ||  this._contents[0] instanceof HSCore.Model.BayWindow) {

    var b = this._contents[0].getWindowHoles();
    S = v.clone().scale(b[0].XSize / 2)
}
return h = h.add(S).add(_), y = y.subtract(S).add(_), v.dot(n.clone().subtract(h)) < 0  &&  (n = h), v.dot(n.clone().subtract(y)) > 0  &&  (n = y), n
}
}, {

key: "getDescription",
value: function() {

    return "2D视图通过上下左右键移动物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
