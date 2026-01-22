/**
 * Module: DoubleSash
 * Original ID: 362
 * Exports: DoubleSash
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
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.DoubleSash = void 0;
var a,
s = o(n(0)),
l = n(11),
h = n(8),
c = n(7),
u = n(13),
p = n(2),
d = n(1);
a = d.Shape,
i(f, a),
f.prototype.initDoubleSash = function() {

    this.create(),
    this.updateLabel()
}
,
Object.defineProperty(f.prototype, "serial", {

    get: function() {

        return 0   == =  this.sashes.length ? "" : this.sashes[0].serial
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "siblingSash", {

    get: function() {

        var e = this;
        return this.topFrame.sashManager.doubleSashes.filter((function(t) {

            return t  ! ==   e
        }
)).filter((function(t) {

    return t.polyId.equalTo(e.polyId)
}
)).filter((function(e) {

    return e instanceof f
}
)).pop()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "openToward", {

    get: function() {

        return this._openToward
    },
set: function(e) {

    this._openToward = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "sashType", {

    get: function() {

        return this.type   == =  d.ShapeType.DoubleShadePushSash ? d.ShapeType.ShadePushSash : this.type   == =  d.ShapeType.DoubleScreen ? d.ShapeType.Screen : d.ShapeType.Sash
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "jointWay", {

    get: function() {

        return this.sashes[0].jointWay
    },
set: function(e) {

    this.sashes.forEach((function(t) {

        return t.jointWay = e
    }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "highlighted", {

    get: function() {

        return this._sashes.every((function(e) {

            return e.highlighted
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "inactive", {

    get: function() {

        return this._sashes.every((function(e) {

            return e.inactive
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "sashes", {

    get: function() {

        return this._sashes.filter((function(e) {

            return e.enabled
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "sashCount", {

    get: function() {

        var e = this.sashes
        , t = e.filter((function(e) {

            return e.type   == =  d.ShapeType.Sash
        }
));
return (0   == =  t.length ? e : t).length
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "columnCount", {

    get: function() {

        return 2
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "selected", {

    get: function() {

        return this.sashes.some((function(e) {

            return e.selected
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "opened", {

    get: function() {

        return this._sashes[0].opened
    },
set: function(e) {

    e  ! ==   this.opened  &&  this._sashes.forEach((function(t) {

        return t.opened = e
    }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "barOverlapsCount", {

    get: function() {

        return 0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "sashGapsCount", {

    get: function() {

        return 1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "sashAssignWay", {

    get: function() {

        return "DS" + (this.openToward   == =  u.OpenToward.Inward ? "I" : "O")
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "fixedWidth", {

    get: function() {

        var e = 0;
        return this.sashes.forEach((function(t) {

            -1  ! ==   t.fixedWidth  &&  (e  +=  t.fixedWidth)
        }
)),
e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "fixedColumnsCount", {

    get: function() {

        var e = 0;
        return this.sashes.forEach((function(t) {

            -1  ! ==   t.fixedWidth  &&  e++
        }
)),
e
},
enumerable: !1,
configurable: !0
}),
f.prototype.delete = function() {

    this.sashes.forEach((function(e) {

        return e.delete()
    }
))
}
,
f.prototype.toJSON = function() {

    var e = [];
    return this._sashes.forEach((function(t) {

        return e.push(t.toJSON())
    }
)),
{

    type: this.type,
    polyId: this.polyId.toJSON(),
    enabled: this.enabled,
    offvec: this.offvec.toJSON(),
    openToward: this.openToward,
    isDoor: this.isDoor,
    withTurningFrame: this.withTurningFrame,
    tf: this.truncateFrame,
    sashes: e
}
}
,
f.prototype.deserialize = function(e) {

    var t = this;
    return this.polyId = p.PolyId.createByJson(e.polyId),
    this.enabled = e.enabled,
    this.offvec = s.default.vector(e.offvec.x, e.offvec.y),
    this.openToward = e.openToward,
    this.isDoor = void 0  ! ==   e.isDoor ? e.isDoor : h.DrawParams.Ins.sashAsDoor,
    this.withTurningFrame = void 0   == =  e.withTurningFrame ? h.DrawParams.Ins.withTurningFrameForSash : e.withTurningFrame,
    this.truncateFrame = void 0  ! ==   e.tf  &&  e.tf,
    e.sashes.forEach((function(e, n) {

        n  >=  t._sashes.length  &&  (t._sashes[n] = new d.PushSash(t, new d.WinPolygon, new p.PolyId, d.ShapeType.Sash)),
        t._sashes[n].deserialize(e)
    }
)),
this
}
,
f.prototype.updatePoly = function(e) {

    e  &&  (this.polygon = e.translate(this.offvec)),
    this.clearChildren(),
    this.create(),
    this.updateLabel()
}
,
f.prototype.updateLabel = function() {

    var e,
    t,
    n;
    (this.withTurningFrame  ||  this.truncateFrame)  &&  (n = s.default.point(),
    this.polygon.isEmpty  ||  (e = this.sashes[1].mulManager.fillerManager.fillers.pop().polygon.box,
    t = this.label.fontSize / 2,
    n = s.default.point(e.xmax, e.ymin).translate(s.default.vector(-15, 15 + t))),
    this.label.position = n),
    this.label.text = [this.truncateFrame ? "截断外框" : "",
        h.DrawParams.Ins.displayTurningFrameForSash  &&  this.withTurningFrame ? "转向框" : ""].join(" "),
    this.label.updatePoly()
}
,
f.prototype.hitBar = function(e, t) {

    var n = this._sashes.find((function(t) {

        return t.hitTest(e)
    }
));
if (!n)
return this.highlight(!1),
p.HitResult.None;
if (this.inactive)
return this.highlight(!0),
p.HitResult.All;
if (this.highlighted) {

    this.highlight(!1);
    var r = this.properHitResult(n.hitBar(e, t));
    return this.emitSashSetting(n, t),
    r
}
if (!n.inactive) {

    var i = this.properHitResult(n.hitBar(e, t));
    return i   == =  p.HitResult.Sash  &&  this.emitSashSetting(n, t),
    i
}
return n.highlighted ? n.hitBar(e, t) : (this._sashes.forEach((function(e) {

    return e.highlight(!1)
}
)),
i = this.properHitResult(n.hitBar(e, t)),
this.emitSashSetting(n, t),
i)
}
,
f.prototype.highlight = function(e) {

    this._sashes.forEach((function(t) {

        return t.highlight(e)
    }
))
}
,
f.prototype.translate = function(e) {

    this.polygon.translate(e),
    this._sashes.forEach((function(t) {

        return t.translate(e)
    }
))
}
,
f.prototype.hideAssist = function() {

    this._sashes.forEach((function(e) {

        return e.hideAssist()
    }
))
}
,
f.prototype.fitOpenToward = function(e) {

    var t = this
    ,
    n = !h.DrawParams.Ins.sashOutwardOpen;
    this._openToward = this.type   == =  d.ShapeType.DoubleScreen ? n ? u.OpenToward.Outward : u.OpenToward.Inward : n ? u.OpenToward.Inward : u.OpenToward.Outward,
    e  &&  (e.openToward = u.OpenToward.Outward,
    e.updatePoly(),
    this._openToward = u.OpenToward.Inward),
    this.sashes.forEach((function(e) {

        return e.hardwareManager.openToward = t._openToward
    }
))
}
,
f.prototype.splitPoint = function() {

    var e = this.polygon.box
    ,
    t = e.center.x;
    return this.sashes[0]  &&  -1  ! ==   this.sashes[0].fixedWidth  &&  (t = e.xmin + this.sashes[0].fixedWidth),
    this.sashes[1]  &&  -1  ! ==   this.sashes[1].fixedWidth  &&  (t = e.xmax - this.sashes[1].fixedWidth),
    s.default.point(t, e.center.y)
}
,
f.prototype.create = function() {

    var e,
    t = this;
    this.polygon.isEmpty  ||  (e = this.polygon.partitionTwo(s.default.line(this.splitPoint(), s.default.vector(1, 0))).sort((function(e, t) {

        return e.box.center.x - t.box.center.x
    }
)),
this._sashes.forEach((function(e) {

    return e.enabled = !1
}
)),
e.forEach((function(e, n, r) {

    var i = n  >=  t._sashes.length;
    d.SashUtil.adjustEdDock(e, t.polygon, n, 2);
    var o = i ? new d.PushSash(t, e, t.polyId, t.sashType) : t._sashes[n];
    t.add(o);
    var a = t.sashType  ! ==   o.type;
    o.type = t.sashType,
    a  &&  o.applyFiller(),
    o.sashNumber = n + 1,
    o.enabled = !0,
    o.hardwareManager.openToward = t.openToward,
    i  &&  (o.hardwareManager.openDirection = t.calOpenDirection(n),
    o.hardwareManager.openToward = t.openToward,
    o.hardwareManager.handle.dim.position = 0   == =  n ? l.Direction.Left : l.Direction.Right,
    o.hardwareManager.handle.dim.hidden = !h.DrawParams.Ins.dimToGroundShown  ||  0   == =  n,
    o.hardwareManager.handle.dimToSash.position = 0   == =  n ? l.Direction.Left : l.Direction.Right,
    o.hardwareManager.handle.dimToSash.hidden = !h.DrawParams.Ins.dimToSashShown  ||  0   == =  n,
    t.isDoor  &&  (o.hardwareManager.handle.hidden = 0   == =  n)),
    o.updatePoly(e),
    i  &&  t._sashes.push(o)
}
)))
}
,
f.prototype.emitSashSetting = function(e, t) {

    t.eventBus.emit({

        type: c.EventType.sash_settings,
        payload: new c.SashSettings(e.hardwareManager, t)
    })
}
,
f.prototype.properHitResult = function(e) {

    return e   == =  p.HitResult.All ? p.HitResult.Sash : e
}
,
f.prototype.calOpenDirection = function(e) {

    return 0   == =  e ? u.OpenDirection.Left : u.OpenDirection.Right
}
,
Object.defineProperty(f.prototype, "Zindex", {

    get: function() {

        return p.DisplayUtils.sortSashZIndexes(this)
    },
enumerable: !1,
configurable: !0
}),
i = f;
function f(e, t, n, r) {

    return void 0   == =  r  &&  (r = d.ShapeType.DoubleSash),
    t = a.call(this, r, t)  ||  this,
    t.polyId = n,
    t.enabled = !0,
    t.coexistType = [],
    t.offvec = s.default.vector(),
    t.offvecEnabled = !1,
    t._openToward = u.OpenToward.Outward,
    t.expandHorizontally = !0,
    t.isDoor = h.DrawParams.Ins.sashAsDoor,
    t._sashes = [],
    t.withTurningFrame = h.DrawParams.Ins.withTurningFrameForSash,
    t.truncateFrame = !1,
    e.add(t),
    t.label = new d.Label(t, s.default.point(), h.DrawParams.Ins.displayTurningFrameForSash  &&  t.withTurningFrame ? "转向框" : ""),
    t.label.align = d.TextAlign.Right,
    t.initDoubleSash(),
    t
}
t.DoubleSash = i
}
