/**
 * Module: ProfileStructTool
 * Original ID: 268
 * Exports: ProfileStructTool
 */

function(e, t, n) {

    "use strict";
    var r,
    i = this  &&  this.__extends  ||  (r = function(e, t) {

        return (r = Object.setPrototypeOf  ||  {

            __proto__: []
        }instanceof Array  &&  function(e, t) {

        e.__proto__ = t
    }
 ||  function(e, t) {

    for (var n in t)
    t.hasOwnProperty(n)  &&  (e[n] = t[n])
}
)(e, t)
}
,
function(e, t) {

    function n() {

        this.constructor = e
    }
r(e, t),
e.prototype = null   == =  t ? Object.create(t) : (n.prototype = t.prototype,
new n)
}
),
o = this  &&  this.__read  ||  function(e, t) {

    var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
    if (!n)
    return e;
    var r,
    i,
    o = n.call(e),
    a = [];
    try {

        for (; (void 0   == =  t  ||  0 < t--)  &&  !(r = o.next()).done; )
        a.push(r.value)
    } catch (e) {

    i = {

        error: e
    }
} finally {

try {

    r  &&  !r.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (i)
throw i.error
}
}
return a
}
,
a = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(o(arguments[t]));
    return e
}
,
s = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.ProfileStructTool = void 0;
var l,
h = s(n(0)),
c = n(7),
u = n(11),
p = n(2),
d = n(5),
f = n(1);
l = d.DragDrawTool,
i(g, l),
Object.defineProperty(g.prototype, "clickShape", {

    get: function() {

        return new f.WinPolygon([h.default.segment(this.curPt, h.default.point(this.curPt.x + 1, this.curPt.y))])
    },
enumerable: !1,
configurable: !0
}),
g.prototype.makeAux = function(e) {

    void 0   == =  e  &&  (e = !1),
    e = h.default.vector(this.firstPt, this.curPt),
    h.default.Utils.EQ_0(e.length)  ||  (e = Math.abs(e.y) > Math.abs(e.x) ? h.default.segment(this.firstPt, h.default.point(this.firstPt.x, this.curPt.y)) : h.default.segment(this.firstPt, h.default.point(this.curPt.x, this.firstPt.y)),
    this.aux = new f.WinPolygon([e]))
}
,
g.prototype.finishDrag = function(e) {

    var t,
    n = this,
    r = e.edges[0];
    r instanceof h.default.Segment  &&  (this.isVertical = p.Utils.isSegVertical(r),
    this.leftVec = this.isVertical ? h.default.vector(0, -1) : h.default.vector(-1, 0),
    this.cutline = h.default.line(r.start, r.end),
    e = this.view.shapeManager.shapem.filter((function(e) {

        return e.polygon.contains(r)  ||  0 < e.polygon.intersect(r).length
    }
)),
t = [],
e.forEach((function(e) {

    var r = e.polygon.edges
    , i = e.frameManager.bars;
    t.push.apply(t, a(n.frameItemCheck(r, i, u.ccTypeEnum.frame))),
    i = e.mulManager.bars,
    t.push.apply(t, a(n.mullionItemCheck(i, u.ccTypeEnum.mullion))),
    t.push.apply(t, a(n.areaItemCheck(e)))
}
)),
this.sortItems(t),
this.view.eventBus.emit({

    type: c.EventType.profile_struct,
    payload: t
}))
}
,
g.prototype.areaItemCheck = function(e) {

    var t = this
    ,
    n = a(e.sashManager.sashes, e.sashManager.thefts)
    ,
    r = a(e.sashManager.doubleSashes, e.sashManager.folds, e.sashManager.slides)
    ,
    i = [];
    return e.mulManager.splitter.avaiablePoly.forEach((function(o) {

        var s, l, h;
        o.intersect(t.cutline).length < 2  ||  (s = [],
        e.mulManager.glasses.filter((function(e) {

            return e.polygon.polyId.equalTo(o.polyId)
        }
)).forEach((function(e) {

    return s.push.apply(s, a(t.fillerItemCheck(e, !1)))
}
)),
l = [],
n.filter((function(e) {

    return e.polyId.equalTo(o.polyId)
}
)).forEach((function(e) {

    return l.push(t.sashItemCheck(e))
}
)),
h = [],
r.filter((function(e) {

    return e.polyId.equalTo(o.polyId)
}
)).forEach((function(e) {

    var n = e.polygon.box.center
    , r = e.sashes.map((function(e) {

        return t.sashItemCheck(e)
    }
));
t.sortItems(r),
h.push({

    position: n,
    type: e.type,
    items: r
})
}
)),
i.push({

    position: o.polygon.box.center,
    type: "area",
    items: a(s, l, h)
}))
}
)),
i
}
,
g.prototype.fillerItemCheck = function(e, t) {

    var n = []
    ,
    r = e.polygon.intersect(this.cutline);
    return 2  <=  r.length  &&  (r = h.default.segment(r[0], r[1]).middle(),
    n.push({

        position: r,
        type: e.type   == =  f.ShapeType.Glass ? t ? u.ccTypeEnum.sashGlass : u.ccTypeEnum.glass : t ? u.ccTypeEnum.screenNet : u.ccTypeEnum.net
    }),
e.bead  &&  n.push.apply(n, a(this.frameItemCheck(e.bead.polygon.edges, e.bead.frameManager.bars, t ? u.ccTypeEnum.sashBead : u.ccTypeEnum.fixedBead)))),
this.sortItems(n),
n
}
,
g.prototype.sashItemCheck = function(e) {

    var t,
    n = this,
    r = [];
    return r.push.apply(r, a(this.frameItemCheck(e.polygon.edges, e.frameManager.bars, u.ccTypeEnum.Sash))),
    e instanceof f.Sash  &&  (r.push.apply(r, a(this.mullionItemCheck(e.mulManager.bars, u.ccTypeEnum.sashMullion))),
    t = [],
    e.mulManager.glasses.forEach((function(e) {

        var i = e.polygon.intersect(n.cutline);
        i.length < 2  ||  (i = h.default.segment(i[0], i[1]).middle(),
        t.push({

            position: i,
            type: "areaInSash",
            items: n.fillerItemCheck(e, !0)
        }),
    r.push.apply(r, a(t)))
}
))),
this.sortItems(r),
{

    position: e.polygon.box.center,
    type: e.type,
    items: r
}
}
,
g.prototype.frameItemCheck = function(e, t, n) {

    var r = this
    ,
    i = [];
    return e.forEach((function(e, o) {

        o = t[o],
        e = e.intersect(r.cutline).pop(),
        e  &&  (o = o.polygon.box.center.leftTo(h.default.line(e, r.leftVec)),
        i.push({

            position: e,
            type: n,
            align: o ? f.AlignTypeEnum.right : f.AlignTypeEnum.left
        }))
}
)),
i
}
,
g.prototype.mullionItemCheck = function(e, t) {

    var n = this
    ,
    r = [];
    return e.forEach((function(e) {

        e = e.polygon.mulShape,
        e instanceof h.default.Segment  &&  (e = e.intersect(n.cutline).pop())  &&  r.push({

            position: e,
            type: t,
            align: f.AlignTypeEnum.center
        })
}
)),
r
}
,
g.prototype.sortItems = function(e) {

    var t = this;
    e.sort((function(e, n) {

        return t.isVertical ? e.position.y - n.position.y : e.position.x - n.position.x
    }
))
}
,
i = g;
function g(e) {

    return e = l.call(this, d.ToolType.profileStruct, e)  ||  this,
    e.cutline = h.default.line(),
    e.isVertical = !1,
    e.leftVec = h.default.vector(),
    e
}
t.ProfileStructTool = i
}
