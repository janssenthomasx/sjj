/**
 * Module: CreateRectWallsRequest
 * Original ID: 280245
 * Exports: CreateRectWallsRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CreateRectWallsRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = (n(815362), n(635589));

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
t.CreateRectWallsRequest = function(e) {

    function t(e, n, i, o, r) {

        var l;
        return (0, a.default)(this, t),
        (l = d(this, t, [n]))._fp = e,
        l._layer = n,
        l._templateCurves = i,
        l._wallWidth = o,
        l._option = r,
        l._preLayerSlabInfo = u.HSCore.Util.Slab.getLayerSlabAutoRegions(n),
        u.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(n),
        l
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "_createRectWallsWithPoints",
        value: function(e) {

            var t = this._option,
            n = t.x  ||  0,
            i = t.y  ||  0;
            if (e  &&  !(e.length < 4)) {

                for (var a = [], o = e.map((function(e) {

                    return u.HSCore.Model.Vertex.create(e.x + n, e.y + i)
                })), r = 0, l = o.length; r < l; ++r) {

                var s = u.HSCore.Model.Wall.create(o[r], o[(r + 1) % l], this._wallWidth, this._layer.height);
                a.push(s)
            }
        return a
    }
}
}, {

key: "rectWallsSnapTo",
value: function(e, t) {

    var n = this._fp.globalWallWidth;
    e.forEach((function(e) {

        var i = {

            x: NaN,
            y: NaN
        };
    t.forEach((function(t) {

        if (!(e.length < 2 * n  ||  t.length < 2 * n)  &&  u.HSCore.Util.Math.isParallel(e.from, e.to, t.from, t.to, .2)) {

            var a = t.width;
            if (u.HSCore.Util.Math.isPointInLineSegment(e.from, t.from, t.to, a)  ||  u.HSCore.Util.Math.isPointInLineSegment(e.to, t.from, t.to, a)  ||  u.HSCore.Util.Math.isPointInLineSegment(t.from, e.from, e.to, a)  ||  u.HSCore.Util.Math.isPointInLineSegment(t.to, e.from, e.to, a)) {

                var o = u.HSCore.Util.Math.getPerpendicularIntersect(e.from, t.from, t.to),
                r = o.x - e.from.x,
                l = o.y - e.from.y;
                i.x = isNaN(i.x)  ||  Math.abs(i.x) < Math.abs(r) ? r : i.x, i.y = isNaN(i.y)  ||  Math.abs(i.y) < Math.abs(l) ? l : i.y
            }
    }
})), isNaN(i.x)  ||  isNaN(i.x)  ||  (e.from.offset(i.x, i.y), e.to.offset(i.x, i.y))
}))
}
}, {

key: "onCommit",
value: function() {

    var e = this,
    n = void 0,
    i = void 0;
    this._option  &&  (n = this._option.wallIsBearing, i = this._option.wallMode);
    var a = this._templateCurves.map((function(t) {

        return u.HSCore.Model.Wall.createLineWall(t.getStartPt(), t.getEndPt(), e._wallWidth, e._layer.height, void 0, void 0, n, i)
    }));
a.forEach((function(t) {

    return e._layer.addChild(t)
}));
var o, r, c, d, p;
u.HSCore.Util.TgWall.createRectWallsJoints(a);
u.HSCore.Util.TgWall.processWallsJoints(a), u.HSCore.Util.TgWall.updateLayer(this._layer), u.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), (o = t, r = "onCommit", c = this, d = 3, p = (0, s.default)((0, l.default)(1 & d ? o.prototype : o), r, c), 2 & d  &&  "function"  ==  typeof p ? function(e) {

    return p.apply(c, e)
} : p)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "画房间"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
