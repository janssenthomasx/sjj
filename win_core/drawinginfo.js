/**
 * Module: DrawingInfo
 * Original ID: 274
 * Exports: DrawingInfo
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__read  ||  function(e, t) {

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
i = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(r(arguments[t]));
    return e
}
,
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.DrawingInfo = void 0;
var a = o(n(0))
,
s = n(8)
,
l = n(2)
,
h = n(11)
,
c = n(1)
,
u = n(17);
Object.defineProperty(p.prototype, "frameVariables", {

    get: function() {

        var e = this
        , t = this.shapeManager.shapem.map((function(e) {

            return e.mulManager.glasses
        }
)).flat()
, n = this.shapeManager.shapem.map((function(e) {

    return i(e.sashManager.sashes, e.sashManager.doubleSashes.map((function(e) {

        return e.sashes
    }
)).flat(), e.sashManager.slides.map((function(e) {

    return e.sashes
}
)).flat(), e.sashManager.folds.map((function(e) {

    return e.sashes
}
)).flat())
}
)).flat()
, r = this.shapeManager.shapem.map((function(e) {

    return e.sashManager.thefts
}
)).flat().length
, o = this.shapeManager.cornerJoiners
, u = this.shapeManager.connectors
, p = 0
, d = 0
, f = 0
, g = 0;
return o.forEach((function(e) {

    p  +=  e.length,
    d  +=  e.area
}
)),
u.forEach((function(e) {

    f  +=  e.length,
    g  +=  e.area
}
)),
this.frames.map((function(i) {

    var y = i.polygon.box
    , m = 0
    , v = 0;
    return i.frameManager.bars.forEach((function(e) {

        a.default.Utils.EQ_0(e.stAngle - 45)  &&  m++
    }
)),
i.frameManager.ejw.forEach((function(e) {

    e   == =  l.EdgeJointWay.Separated  &&  v++
}
)),
{

    frameId: i.id,
    frameUid: i.uid,
    variables: [{

            name: "整框转向",
            value: i.turned ? "是" : "否"
        }, {

        name: "系列",
        value: e.seriesOfFrame(i)
    }, {

    name: "固玻数量",
    value: t.filter((function(e) {

        return e instanceof c.Glass
    }
)).length
}, {

name: "固纱数量",
value: t.filter((function(e) {

    return e instanceof c.ScreenFiller
}
)).length
}, {

name: "玻扇数量",
value: n.filter((function(e) {

    return e.type   == =  c.ShapeType.Sash
}
)).length
}, {

name: "纱扇数量",
value: n.filter((function(e) {

    return e.type   == =  c.ShapeType.Screen
}
)).length
}, {

name: "防盗框数量",
value: r
}, {

name: "左边框",
value: e.frameBar(i, h.Direction.Left).type   == =  c.ShapeType.SideTrack ? "边封" : "边框"
}, {

name: "右边框",
value: e.frameBar(i, h.Direction.Right).type   == =  c.ShapeType.SideTrack ? "边封" : "边框"
}, {

name: "转角长度",
value: s.UnitConvertion.Ins.lengthForOutput(p)
}, {

name: "转角面积",
value: s.UnitConvertion.Ins.area(d)
}, {

name: "转角数量",
value: o.length
}, {

name: "内转角数量",
value: o.filter((function(e) {

    return e.skewAngle < 180
}
)).length
}, {

name: "外转角数量",
value: o.filter((function(e) {

    return 180 < e.skewAngle
}
)).length
}, {

name: "连接件长度",
value: s.UnitConvertion.Ins.lengthForOutput(f)
}, {

name: "连接件面积",
value: s.UnitConvertion.Ins.area(g)
}, {

name: "连接件数量",
value: u.length
}, {

name: "框宽",
value: s.UnitConvertion.Ins.lengthForOutput(y.xmax - y.xmin)
}, {

name: "框高",
value: s.UnitConvertion.Ins.lengthForOutput(y.ymax - y.ymin)
}, {

name: "立体圆弧",
value: i instanceof c.ThreedArcFrame ? "是" : "否"
}, {

name: "空连接数",
value: v
}, {

name: "斜连接数",
value: m
}, {

name: "固玻",
value: 0 < i.mulManager.glasses.filter((function(e) {

    return e instanceof c.Glass
}
)).length ? "有" : "无"
}, {

name: "框整焊",
value: s.DrawParams.Ins.nonGapFrame ? "是" : "否"
}, {

name: "固压线整焊",
value: s.DrawParams.Ins.nonGapFixedBead ? "是" : "否"
}, {

name: "扇整焊",
value: s.DrawParams.Ins.nonGapSash ? "是" : "否"
}, {

name: "扇压线整焊",
value: s.DrawParams.Ins.nonGapSashBead ? "是" : "否"
}, {

name: "圆弧区面积",
value: e.areaOfArc(i.polygon)
}, {

name: "弧框",
value: i.polygon.edges.some((function(e) {

    return e instanceof a.default.Arc
}
)) ? "是" : "否"
}, {

name: "异型框",
value: i.polygon.isRectangle() ? "否" : "是"
}, {

name: "缺角位数量",
value: i.polygon.cutAnglesCount
}]
}
}
))
},
enumerable: !1,
configurable: !0
}),
p.prototype.areaOfArc = function(e) {

    if (!e.isSimpleClosed)
    return e.area;
    var t = e.area;
    e = e.edges.map((function(e) {

        return a.default.segment(e.start, e.end)
    }
));
return t - new u.WinPolygon(e).area
}
,
p.prototype.frameBar = function(e, t) {

    return t = h.EdgeFinder.Instance.findIndex(t, e.polygon),
    e.frameManager.allBars[t]
}
,
p.prototype.seriesOfFrame = function(e) {

    return 0 < e.sashManager.slides.length ? "推拉" : 0 < e.sashManager.folds.length ? "折叠" : 0   == =  e.sashManager.allSashes.length ? "边框" : "平开"
}
,
n = p;
function p(e, t) {

    this.shapeManager = e,
    this.frames = t
}
t.DrawingInfo = n
}
