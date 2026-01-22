/**
 * Module: Fold
 * Original ID: 363
 * Exports: Fold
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
t.Fold = void 0;
var a,
s = o(n(0)),
l = n(8),
h = n(11),
c = n(7),
u = n(13),
p = n(2),
d = n(1);
a = d.Shape,
i(f, a),
Object.defineProperty(f.prototype, "serial", {

    get: function() {

        return 0   == =  this.sashes.length ? "" : this.sashes[0].serial
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "connectGapsCount", {

    get: function() {

        return (2  <=  this._leftCount ? this._leftCount - 1 : 0) + (2  <=  this._rightCount ? this._rightCount - 1 : 0)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "touchGapsCount", {

    get: function() {

        return 0 < this._leftCount  &&  0 < this._rightCount ? 1 : 0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "sideTouchGapsCount", {

    get: function() {

        return 0   == =  this._leftCount  ||  0   == =  this._rightCount ? 1 : 0
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "sashType", {

    get: function() {

        return this.type   == =  d.ShapeType.FoldShade ? d.ShapeType.ShadePushSash : this.type   == =  d.ShapeType.FoldScreen ? d.ShapeType.Screen : d.ShapeType.Sash
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "coexistType", {

    get: function() {

        return []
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

        return this._leftCount + this._rightCount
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
Object.defineProperty(f.prototype, "sashAssignWay", {

    get: function() {

        var e = this.leftCount.toString() + "+" + this.rightCount.toString()
        , t = this.openToward   == =  u.OpenToward.Inward ? "I" : "O";
        return e + "|" + (this.expandHorizontally ? "" : "V") + t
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

        return this.sashes.length - 1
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
    return this.sashes.forEach((function(t) {

        return e.push(t.toJSON())
    }
)),
{

    type: this.type,
    polyId: this.polyId.toJSON(),
    enabled: this.enabled,
    offvec: this.offvec.toJSON(),
    horizontally: this.expandHorizontally,
    openToward: this.openToward,
    leftCount: this._leftCount,
    rightCount: this._rightCount,
    isDoor: this.isDoor,
    sashes: e
}
}
,
f.prototype.deserialize = function(e) {

    var t = this;
    return this.polyId = p.PolyId.createByJson(e.polyId),
    this.enabled = e.enabled,
    this.offvec = s.default.vector(e.offvec.x, e.offvec.y),
    this.expandHorizontally = void 0   == =  e.horizontally  ||  e.horizontally,
    this.openToward = e.openToward,
    this._leftCount = e.leftCount,
    this._rightCount = e.rightCount,
    this.isDoor = void 0  ! ==   e.isDoor ? e.isDoor : l.DrawParams.Ins.sashAsDoor,
    e.sashes.forEach((function(e, n) {

        n  >=  t._sashes.length  &&  (t._sashes[n] = new d.FoldSash(t, new d.WinPolygon, new p.PolyId, d.ShapeType.Sash)),
        t._sashes[n].deserialize(e)
    }
)),
this
}
,
f.prototype.hitBar = function(e, t) {

    var n = this.sashes.find((function(t) {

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
return n.highlighted ? n.hitBar(e, t) : (this.sashes.forEach((function(e) {

    return e.highlight(!1)
}
)),
i = this.properHitResult(n.hitBar(e, t)),
this.emitSashSetting(n, t),
i)
}
,
f.prototype.create = function() {

    var e,
    t,
    n = this;
    this.polygon.isEmpty  ||  (e = this._leftCount + this._rightCount,
    t = this.polygon.partition(e, this.expandHorizontally),
    this.expandHorizontally ? t.sort((function(e, t) {

        return e.box.center.x - t.box.center.x
    }
)) : t.sort((function(e, t) {

    return e.box.center.y - t.box.center.y
}
)),
this._sashes.forEach((function(e) {

    return e.enabled = !1
}
)),
t.forEach((function(t, r) {

    var i = r  >=  n._sashes.length;
    d.SashUtil.adjustEdDock(t, n.polygon, r, e);
    var o = i ? new d.FoldSash(n, t, n.polyId, n.sashType) : n._sashes[r]
    , a = o.hardwareManager;
    n.add(o);
    var s = n.sashType  ! ==   o.type;
    o.type = n.sashType,
    s  &&  o.applyFiller(),
    o.enabled = !0,
    o.sashNumber = r + 1,
    a.openDirection = n.calOpenDirection(r),
    a.openToward = n.openToward,
    (n.foldWayChanged  ||  i)  &&  o.type  ! ==   d.ShapeType.ShadePushSash  &&  (a.handle.dim.position = a.openDirection   == =  u.OpenDirection.Left ? h.Direction.Left : h.Direction.Right,
    a.handle.dim.hidden = r  ! ==   n.leftCount,
    a.handle.dimToSash.hidden = !(l.DrawParams.Ins.dimToSashShown  &&  r   == =  n._leftCount - 1),
    a.handle.autoOffset = !0,
    a.handleForFold.edgeIndex = h.EdgeFinder.Instance.findIndex(n.expandHorizontally ? h.Direction.Left : h.Direction.Down, t),
    a.handleForFold.hidden = !!n.isDoor  ||  !(Math.abs(r - n.leftCount) % 2  ==  0  &&  r  ! ==   n.leftCount  &&  0  ! ==   r),
    a.handleType = n.isDoor ? d.HardwareShape.Handle2 : a.handleType,
    a.hingeCount = n.isDoor ? 3 : a.hingeCount,
    a.handle.hidden = n.isDoor ? !(r   == =  n._leftCount - 1) : r < n._leftCount - 1  ||  r > n._leftCount,
    i  &&  n._sashes.push(o),
    a.handleForFold.dim.hidden = !0,
    a.lock.hidden = !0),
    o.updatePoly(t)
}
)),
this.foldWayChanged = !1)
}
,
f.prototype.highlight = function(e) {

    this.sashes.forEach((function(t) {

        return t.highlight(e)
    }
))
}
,
f.prototype.updatePoly = function(e) {

    e  &&  (this.polygon = e.translate(this.offvec)),
    this.clearChildren(),
    this.create()
}
,
f.prototype.translate = function(e) {

    this.polygon.translate(e),
    this.sashes.forEach((function(t) {

        return t.translate(e)
    }
))
}
,
f.prototype.hideAssist = function() {

    this.sashes.forEach((function(e) {

        return e.hideAssist()
    }
))
}
,
f.prototype.calOpenDirection = function(e) {

    return e < this._leftCount ? this.expandHorizontally ? u.OpenDirection.Left : u.OpenDirection.Up : this.expandHorizontally ? u.OpenDirection.Right : u.OpenDirection.Down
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
Object.defineProperty(f.prototype, "rightCount", {

    get: function() {

        return this._rightCount
    },
set: function(e) {

    this._rightCount = e,
    this.foldWayChanged = !0
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "leftCount", {

    get: function() {

        return this._leftCount
    },
set: function(e) {

    this._leftCount = e,
    this.foldWayChanged = !0
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "highlighted", {

    get: function() {

        return this.sashes.every((function(e) {

            return e.highlighted
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "inactive", {

    get: function() {

        return this.sashes.every((function(e) {

            return e.inactive
        }
))
},
enumerable: !1,
configurable: !0
}),
f.prototype.syncHandlesForFold = function(e, t, n) {

    this.sashes.forEach((function(r) {

        return r.hardwareManager.syncHandlesForFold(e, t, n)
    }
))
}
,
i = f;
function f(e, t, n, r) {

    return void 0   == =  r  &&  (r = d.ShapeType.FoldSash),
    t = a.call(this, r, t)  ||  this,
    t.polyId = n,
    t.enabled = !0,
    t.offvec = s.default.vector(),
    t.offvecEnabled = !1,
    t.openToward = u.OpenToward.Inward,
    t.expandHorizontally = !0,
    t.foldWayChanged = !1,
    t.isDoor = l.DrawParams.Ins.sashAsDoor,
    t._leftCount = 3,
    t._rightCount = 1,
    t._sashes = [],
    e.add(t),
    t.create(),
    t
}
t.Fold = i
}
