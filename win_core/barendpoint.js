/**
 * Module: BarEndpoint
 * Original ID: 463
 * Exports: BarEndpoint
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.BarEndpoint = void 0;
var i = r(n(0))
,
o = n(10)
,
a = n(1)
,
s = n(2);
Object.defineProperty(l.prototype, "view", {

    get: function() {

        return this.frame.view
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "bars", {

    get: function() {

        var e = this
        , t = this.mul;
        return this.frame.children.filter((function(n) {

            if (n instanceof a.Bar  &&  n.where   == =  a.ShapeType.Frame  &&  n.polyId.idx   == =  e.idxOfSplitBarPolyId  &&  n  ! ==   t)
            return s.Utils.polyCoincide(n.polygon, t.polygon, !0, 5, !1)
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "cpt", {

    get: function() {

        var e = this.mul;
        return this.start ? e.polygon.mulShape.start : e.polygon.mulShape.end
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "mulManager", {

    get: function() {

        return this.frame.mulManager
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "splitterObj", {

    get: function() {

        return this.mulManager.splitter.lines[this.idxOfMulBarPolyId]
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "mul", {

    get: function() {

        var e = this;
        return this.mulManager.bars.find((function(t) {

            return t.polyId.idx   == =  e.idxOfMulBarPolyId
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "split", {

    get: function() {

        return this.splitAtEndpoint
    },
set: function(e) {

    if ("boolean"  ==  typeof e  &&  (e = !0   == =  e ? s.EndpointSplitWay.Through : s.EndpointSplitWay.None),
    this.isSteelPlastic  &&  (this.isSteelPlastic = !1),
    e  ! ==   this.splitAtEndpoint) {

        if (e  ! ==   s.EndpointSplitWay.None) {

            var t, n = e   == =  s.EndpointSplitWay.LeftOrTopJoin, r = e   == =  s.EndpointSplitWay.RightOrBottomJoin, a = this.mul.polygon.mulShape, l = this.bars[0].polygon.mulShape, h = a instanceof i.default.Segment  &&  s.Utils.isHorizOrVer(a)  &&  l instanceof i.default.Segment  &&  s.Utils.isHorizOrVer(l);
            if ((n  ||  r)  &&  !h)
            return;
            this.undoSplit(),
            this.splitThrough(),
            (n  ||  r)  &&  (t = new o.JoinBarAfterSplit,
            a = this.bars.map((function(e) {

                return e.polygon
            }
    )),
    l = this.mul.polygon,
    h = this.frame.frameManager.getEdgeWidth(a[0].polyId.idx),
    n = this.frame.mulManager.splitter.lineProfileSizes[this.idxOfMulBarPolyId],
    t.join(a, l, r, h, n)),
    this.mul.draw(this.view),
    this.mulManager.setSplitOperator(this.idxOfMulBarPolyId, this.start, e)
} else
this.undoSplit();
this.mulManager.refreshMullionRobot(this.view, this.mul),
this.view.refresh(),
this.view.mometoManager.checkPoint()
}
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "splitAtEndpoint", {

    get: function() {

        return (this.start ? this.splitterObj.start : this.splitterObj.end).split
    },
set: function(e) {

    this.start ? this.splitterObj.start.split = e : this.splitterObj.end.split = e
},
enumerable: !1,
configurable: !0
}),
l.prototype.undoSplit = function() {

    this.splitAtEndpoint = s.EndpointSplitWay.None,
    this.mulManager.host.updateFrame(!1),
    this.mulManager.host.draw(this.view),
    this.view.refresh()
}
,
l.prototype.splitThrough = function() {

    var e = this.bars[0]
    ,
    t = new o.SplitBar(e.polygon, this.mul.polygon, this.cpt);
    try {

        var n = t.run()
        ,
        r = this.mul.polygon.cloneWith(n.nedges);
        r.updateMulShape(n.npt, this.cpt),
        this.mul.updatePoly(r);
        var i,
        l = e.parent;
        0 < n.nbPoly.length  &&  (e.updatePoly(n.nbPoly[0]),
        2   == =  n.nbPoly.length  &&  (i = new a.Bar(n.nbPoly[1], e.where),
        l.add(i)),
        this.calcPolyId(l, n.nbPoly[0].polyId.idx)),
        this.start ? this.mul.epDock.setDock(!0, s.Dock.None()) : this.mul.epDock.setDock(!1, s.Dock.None()),
        l.draw(this.view),
        this.view.activeLayer.batchDraw()
    } catch (e) {

    console.warn(("" + e).split(/\r?\n/)[0])
}
}
,
l.prototype.calcPolyId = function(e, t) {

    var n = e.children.filter((function(n) {

        var r = n.polygon.polyId;
        return n instanceof a.Bar  &&  n.where   == =  e.type  &&  r.idx   == =  t  &&  r.pos < 0
    }
))
,
r = -1;
n.forEach((function(e) {

    return e.polygon.polyId.pos = r--
}
))
}
,
Object.defineProperty(l.prototype, "hasFixedProperty", {

    get: function() {

        return this.mul.polygon.mulShape instanceof i.default.Segment  ||  this.mul.polygon.mulShape instanceof i.default.Arc
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "fixed", {

    get: function() {

        if (!this.hasFixedProperty)
        return !1;
        var e = this.mulManager.splitter.lines[this.idxOfMulBarPolyId];
        return (this.start ? e.start : e.end).fixed
    },
set: function(e) {

    var t;
    this.hasFixedProperty  &&  (t = this.mulManager.splitter.lines[this.idxOfMulBarPolyId],
    this.start ? t.start.fixed = e : t.end.fixed = e,
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "isSteelPlastic", {

    get: function() {

        var e = this.mulManager.splitter.lines[this.idxOfMulBarPolyId];
        return (this.start ? e.start : e.end).steel
    },
set: function(e) {

    var t;
    this.split  ||  (t = this.mulManager.splitter.lines[this.idxOfMulBarPolyId],
    this.start ? t.start.steel = e : t.end.steel = e,
    t = this.mulManager.host,
    e = this.view,
    t.draw(e),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "isConnectFrame", {

    get: function() {

        return this.bars[0].where   == =  this.mul.parent.type
    },
enumerable: !1,
configurable: !0
}),
n = l;
function l(e, t, n, r) {

    this.frame = e,
    this.idxOfSplitBarPolyId = t,
    this.idxOfMulBarPolyId = n,
    this.start = r
}
t.BarEndpoint = n
}
