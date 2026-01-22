/**
 * Module: FrameSettings
 * Original ID: 109
 * Exports: FrameSettings
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__values  ||  function(e) {

        var t = "function"  ==  typeof Symbol  &&  Symbol.iterator
        ,
        n = t  &&  e[t]
        ,
        r = 0;
        if (n)
        return n.call(e);
        if (e  &&  "number"  ==  typeof e.length)
        return {

            next: function() {

                return {

                    value: (e = e  &&  r  >=  e.length ? void 0 : e)  &&  e[r++],
                    done: !e
                }
        }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
}
,
i = this  &&  this.__read  ||  function(e, t) {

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
o = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(i(arguments[t]));
    return e
}
,
a = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.FrameSettings = void 0;
var s = a(n(0))
,
l = n(5)
,
h = n(2)
,
c = n(11)
,
u = n(1);
p.prototype.copyAndPaste = function() {

    var e = this.frame.toJSON()
    ,
    t = new u.Frame(new u.WinPolygon, this.view);
    this.view.shapeManager.shapem.push(t),
    t.deserialize(e, this.view);
    var n = Number.MIN_VALUE;
    this.view.shapeManager.shapem.forEach((function(e) {

        e = e.polygon.box.xmax,
        n < e  &&  (n = e)
    }
)),
e = t.polygon.box.xmin,
t.translate(s.default.vector(n - e + 300, 0)),
t.draw(this.view),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
}
,
Object.defineProperty(p.prototype, "jointWay", {

    get: function() {

        return this.frame.frameManager.getJointWay(0)
    },
set: function(e) {

    var t = this;
    this.frame.polygon.edges.forEach((function(n, r) {

        t.frame.frameManager.ejw[r] = e
    }
)),
this.frame.frameManager.recreated(this.frame.polygon, this.view),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "turned", {

    get: function() {

        return this.frame.turned
    },
set: function(e) {

    this.frame.turned = e,
    this.frame.updateLabel(),
    this.frame.label.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "topViewHidden", {

    get: function() {

        return this.frame.topView.hidden
    },
set: function(e) {

    this.frame.topView.hidden = e,
    this.frame.topView.updatePoly(),
    u.TopView.optimize(this.view.shapeManager.shapem),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "lockDragSize", {

    get: function() {

        return this.frame.lockDragSize
    },
set: function(e) {

    this.frame.lockDragSize  ! ==   e  &&  (this.frame.lockDragSize = e,
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
p.prototype.generateSingleFrameWall = function(e) {

    var t,
    n,
    i,
    o,
    a,
    u,
    p,
    d,
    f,
    g,
    y = this;
    e.polygon.isRectangle()  &&  (i = e.polygon.box.center,
    o = [],
    this.view.shapeManager.shapem.filter((function(t) {

        return t.id  ! ==   e.id
    }
)).forEach((function(e) {

    e.polygon.edges.forEach((function(e) {

        e instanceof s.default.Segment  &&  o.push(e)
    }
))
}
)),
this.view.shapeManager.couples.forEach((function(e) {

    e.polygon.edges.forEach((function(e) {

        e instanceof s.default.Segment  &&  o.push(e)
    }
))
}
)),
u = a = !1,
e.polygon.edges.forEach((function(s, p) {

    var d;
    !function(e, t) {

        var n, i;
        try {

            for (var o = r(t), a = o.next(); !a.done; a = o.next()) {

                var s = a.value;
                if (h.Utils.segCoincide(e, s))
                return 1
            }
    } catch (e) {

    n = {

        error: e
    }
} finally {

try {

    a  &&  !a.done  &&  (i = o.return)  &&  i.call(o)
} finally {

if (n)
throw n.error
}
}
}(s, o)  &&  (d = {

based: i,
edge: s,
distance: 100,
orientation: e.polygon.orientation
},
void 0  ! ==   (s = l.WallTool.generateWall(y.view.shapeManager.walls, d)) ? h.Utils.isSegVertical(d.edge) ? d.edge.middle().x < d.based.x ? t = s : n = s : c.EdgeFinder.Instance.findDirection(e.polygon, p)  ! ==   c.Direction.Up  &&  (y.view.shapeManager.addWall(s),
d.edge.middle().y < d.based.y ? a = !0 : u = !0) : h.Utils.isSegHorizontal(d.edge)  &&  (d.edge.middle().y < d.based.y ? a = !0 : u = !0))
}
)),
a  &&  (t = t  &&  t.dragEdge(3, s.default.vector(0, -500)),
n = n  &&  n.dragEdge(1, s.default.vector(0, -500))),
d = 500,
u  &&  (!(f = c.EdgeFinder.Instance.find(c.Direction.Up, e.polygon.edges, e.polygon.orientation))  ||  (g = this.view.shapeManager.walls.find((function(e) {

    return e.polygon.edges.some((function(e) {

        return 2   == =  e.intersect(f).length
    }
))
}
)))  &&  (d = g.polygon.box.ymax - g.box.ymin),
t = t  &&  t.dragEdge(1, s.default.vector(0, d)),
n = n  &&  n.dragEdge(3, s.default.vector(0, d))),
t  &&  (this.view.shapeManager.addWall(t),
(p = this.view.shapeManager.walls[this.view.shapeManager.walls.length - 1]).dimForHeight.hidden = !0,
p.dimForHeight.updatePoly(),
p.dimForHeight.draw(this.view)),
n  &&  (this.view.shapeManager.addWall(n),
(p = this.view.shapeManager.walls[this.view.shapeManager.walls.length - 1]).dimForHeight.hidden = !0,
p.dimForHeight.updatePoly(),
p.dimForHeight.draw(this.view)))
}
,
p.prototype.generateWall = function() {

    var e = this
    ,
    t = new c.FrameUtil(this.view).getFrameConnectedComponents(this.frame).filter((function(e) {

        return e instanceof u.Frame
    }
));
t.push(this.frame),
t.forEach((function(t) {

    e.generateSingleFrameWall(t)
}
)),
this.view.mometoManager.checkPoint()
}
,
Object.defineProperty(p.prototype, "isRectangle", {

    get: function() {

        return this.frame.polygon.isRectangle()
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "isKfcPoly", {

    get: function() {

        return this.frame.polygon instanceof u.KfcPolygon
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "bottomInnerDim", {

    get: function() {

        return this.frame.polygon instanceof u.KfcPolygon  &&  this.frame.polygon.bottomInnerDim
    },
set: function(e) {

    this.frame.polygon instanceof u.KfcPolygon  &&  this.frame.polygon.bottomInnerDim  ! ==   e  &&  (this.frame.polygon.bottomInnerDim = e,
    this.frame.updatePoly(),
    this.frame.draw(this.frame.view),
    this.view.refresh(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "equalSplitRatios", {

    get: function() {

        return this.frame.equalSplitRatios.join("-")
    },
set: function(e) {

    e = e.split("-").map((function(e) {

        return parseFloat(e)
    }
)),
this.frame.equalSplitRatios = e.some((function(e) {

    return isNaN(e)
}
)) ? [] : e,
this.frame.updatePoly(),
this.frame.hideAssist(),
this.frame.draw(this.view),
this.view.refresh(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "openToward", {

    get: function() {

        return this.frame.openToward
    },
set: function(e) {

    this.frame.openToward = e,
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "subFrameAdded", {

    get: function() {

        return !!u.SubFrame.findBy(this.frame)
    },
set: function(e) {

    var t, n = u.SubFrame.findBy(this.frame);
    e ? n  ||  (t = new c.FrameUtil(this.view).getFrameConnectedComponents(this.frame).filter((function(e) {

        return !(e instanceof u.Wall)
    }
)),
this.view.shapeManager.addSubFrame(o([this.frame], t))) : n  &&  (n.clear(),
t = (e = this.view.shapeManager.subFrames).findIndex((function(e) {

    return e   == =  n
}
)),
e.splice(t, 1))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "width", {

    get: function() {

        return this.frame.profileSizeManager.frame
    },
set: function(e) {

    var t = this.frame.profileSizeManager;
    t.frame  ! ==   e  &&  (t.frame = e,
    this.frame.updatePoly(),
    this.frame.hideAssist(),
    this.frame.draw(this.view),
    this.view.refresh(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "allowResetBarsVirtual", {

    get: function() {

        var e = this.frame.polygon;
        return !(e instanceof u.KfcPolygon  ||  e instanceof u.Kfc2Polygon  ||  e instanceof u.Kfc3Polygon  ||  e instanceof u.Kfc4Polygon  ||  e instanceof u.HalfKfcPolygon  ||  e instanceof u.HalfKfc2Polygon)  &&  0 < this.frame.frameManager._virtuals.length
    },
enumerable: !1,
configurable: !0
}),
p.prototype.resetBarsVirtual = function() {

    this.frame.frameManager._virtuals = [],
    this.frame.updateFrame(),
    this.frame.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
}
,
n = p;
function p(e, t) {

    this.frame = e,
    this.view = t
}
t.FrameSettings = n
}
