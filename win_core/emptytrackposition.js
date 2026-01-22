/**
 * Module: EmptyTrackPosition
 * Original ID: 364
 * Exports: Slide, EmptyTrackPosition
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
t.Slide = t.EmptyTrackPosition = void 0;
var a,
s = o(n(0)),
l = n(8),
h = n(13),
c = n(2),
u = n(11),
p = n(7),
d = n(1);
(n = a = t.EmptyTrackPosition  ||  (t.EmptyTrackPosition = {
})).None = "none",
n.Bottom = "bottom",
n.Top = "top";
var f;
f = d.Shape,
i(g, f),
Object.defineProperty(g.prototype, "serial", {

    get: function() {

        return 0   == =  this.sashes.length ? "" : this.sashes[0].serial
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "emptyAreaSize", {

    get: function() {

        return this._emptyAreaSize
    },
set: function(e) {

    -1  ! ==   e  &&  !this.sashes.find((function(e) {

        return -1   == =  e.fixedWidth
    }
))  ||  (this._emptyAreaSize = e)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "sashTracksCount", {

    get: function() {

        return this.appliedOption.items.length
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "realTracksCount", {

    get: function() {

        return this.sashTracksCount + (this.emptyTrackAppended   == =  a.None ? 0 : 1)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "screenTracksCount", {

    get: function() {

        var e = this.appliedOption
        , t = 0;
        return e.items.forEach((function(e) {

            e.some((function(e) {

                return e  &&  e.fill   == =  d.ShapeType.Screen
            }
    ))  &&  t++
}
)),
t
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "appliedOptionIndex", {

    get: function() {

        return this._appliedOptionIndex
    },
set: function(e) {

    this._appliedOptionIndex = e,
    this._applyNewOption = !0
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "appliedOption", {

    get: function() {

        return u.SlideOptions.Ins.options[this.appliedOptionIndex]
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "jointWay", {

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
Object.defineProperty(g.prototype, "highlighted", {

    get: function() {

        return this.sashes.every((function(e) {

            return e.highlighted
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "inactive", {

    get: function() {

        return this.sashes.every((function(e) {

            return e.inactive
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "sashes", {

    get: function() {

        return this._sashes.filter((function(e) {

            return e.enabled
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "sashCount", {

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
Object.defineProperty(g.prototype, "columnCount", {

    get: function() {

        return this.appliedOption.columnsCount
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "fixedWidth", {

    get: function() {

        var e = 0
        , t = [];
        return this.fixedSashes.forEach((function(n) {

            t.some((function(e) {

                return e   == =  n.columnIndex
            }
    ))  ||  (e  +=  n.fixedWidth,
    t.push(n.columnIndex))
}
)),
e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "remainingWidth", {

    get: function() {

        return this.polygon.box.xmax - this.polygon.box.xmin - this.fixedWidth
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "fixedColumnsCount", {

    get: function() {

        var e = 0
        , t = [];
        return this.fixedSashes.forEach((function(n) {

            t.some((function(e) {

                return e   == =  n.columnIndex
            }
    ))  ||  (e++,
    t.push(n.columnIndex))
}
)),
e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "fixedSashes", {

    get: function() {

        return this.sashes.filter((function(e) {

            return -1  ! ==   e.fixedWidth
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "pushOpenToward", {

    get: function() {

        var e = this.sashes.find((function(e) {

            return e.pushSashHardwareManager.openDirection  ! ==   h.OpenDirection.None
        }
));
return e ? e.pushSashHardwareManager.openToward : void 0
},
enumerable: !1,
configurable: !0
}),
g.prototype.setFixedWidthForColumn = function(e, t) {

    var n = this
    ,
    r = !!this.sashes.find((function(e) {

        return e.columnIndex  ! ==   t  &&  -1   == =  e.fixedWidth
    }
))
,
i = 0 < this.emptyAreas.length;
-1   == =  e  ||  r  ||  i  &&  -1   == =  this.emptyAreaSize  ||  (this.emptyAreaSize = -1,
this.sashes.filter((function(e) {

    return e.columnIndex  ! ==   t
}
)).forEach((function(e) {

    e.fixedWidth = -1,
    n.bottomDims[e.columnIndex].hidden = !0,
    n.bottomDims[e.columnIndex].updatePoly()
}
))),
this.sashes.filter((function(e) {

    return e.columnIndex   == =  t
}
)).forEach((function(r) {

    r.fixedWidth = e,
    n.bottomDims[t].hidden = -1   == =  r.fixedWidth,
    n.bottomDims[t].updatePoly()
}
))
}
,
Object.defineProperty(g.prototype, "selected", {

    get: function() {

        return this.sashes.some((function(e) {

            return e.selected
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "hardwares", {

    get: function() {

        return this.sashes.map((function(e) {

            return e.hardwareManager
        }
)).map((function(e) {

    return e.hardwares
}
)).flat()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "hardwaresOnShown", {

    get: function() {

        return this.hardwares.filter((function(e) {

            return !e.hidden
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "sashAssignWay", {

    get: function() {

        return this.appliedOption.serial
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "barOverlapsCount", {

    get: function() {

        return this.appliedOption.barOverlaysCount
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "sashGapsCount", {

    get: function() {

        return this.appliedOption.sashGapsCount
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "pullupEnabled", {

    get: function() {

        return this.sashes[0].hardwareManager.pullupEnabled
    },
set: function(e) {

    this.sashes.forEach((function(t) {

        return t.hardwareManager.pullupEnabled = e
    }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(g.prototype, "emptyAreas", {

    get: function() {

        return this.appliedOption.items.flat().flat().filter((function(e) {

            return e  &&  e.hidden
        }
))
},
enumerable: !1,
configurable: !0
}),
g.prototype.updatePoly = function(e) {

    e  &&  (this.polygon = e.translate(this.offvec)),
    this.clearChildren(),
    this.create(),
    e = 0 < this.emptyAreas.length,
    e  &&  (this.emptyAreaSizelabel.text = -1   == =  this._emptyAreaSize ? "" : this._emptyAreaSize.toString()),
    this.emptyAreaSizelabel.hidden = !e,
    this.emptyAreaSizelabel.updatePoly(),
    this.updateTruncateFrameLabel()
}
,
g.prototype.updateTruncateFrameLabel = function() {

    var e,
    t,
    n;
    this.truncateFrame  &&  (n = s.default.point(),
    this.polygon.isEmpty  ||  (e = new s.default.Box,
    this.sashes.forEach((function(t) {

        e = e.merge(t.mulManager.fillerManager.fillers.pop().polygon.box)
    }
)),
t = this.truncateFrameLabel.fontSize / 2,
n = s.default.point(e.xmax, e.ymin).translate(s.default.vector(-15, 15 + t))),
this.truncateFrameLabel.position = n),
this.truncateFrameLabel.text = this.truncateFrame ? "截断外框" : "",
this.truncateFrameLabel.updatePoly()
}
,
g.prototype.hitBar = function(e, t) {

    var n = this.sashes.slice(0).reverse()
    ,
    r = n.find((function(t) {

        return t.hitTest(e)
    }
))
,
i = n.filter((function(t) {

    return t.hitTest(e)
}
));
if (!r)
return this.highlight(!1),
c.HitResult.None;
if (this.inactive)
return this.highlight(!0),
c.HitResult.All;
if (this.highlighted)
return this.highlight(!1),
n = this.properHitResult(r.hitBar(e, t)),
1   == =  i.length ? this.emitSashSetting(r, t) : this.emitSashGroupSetting(i, i.indexOf(r), t),
n;
if (i.some((function(e) {

    return !e.inactive
}
))) {

    var o = this.properHitResult(r.hitBar(e, t));
    return o   == =  c.HitResult.Sash  &&  (1   == =  i.length ? this.emitSashSetting(r, t) : this.emitSashGroupSetting(i, i.indexOf(r), t)),
    o
}
return r.highlighted ? r.hitBar(e, t) : (this.sashes.forEach((function(e) {

    return e.highlight(!1)
}
)),
o = this.properHitResult(r.hitBar(e, t)),
1   == =  i.length ? this.emitSashSetting(r, t) : this.emitSashGroupSetting(i, i.indexOf(r), t),
o)
}
,
g.prototype.highlight = function(e) {

    this.sashes.forEach((function(t) {

        return t.highlight(e)
    }
))
}
,
g.prototype.translate = function(e) {

    this.polygon.translate(e),
    this.sashes.forEach((function(t) {

        return t.translate(e)
    }
))
}
,
g.prototype.hideAssist = function() {

    this.sashes.forEach((function(e) {

        return e.hideAssist()
    }
))
}
,
g.prototype.delete = function() {

    this.sashes.forEach((function(e) {

        return e.delete()
    }
))
}
,
g.prototype.toJSON = function() {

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
    appliedOptionIndex: this._appliedOptionIndex,
    emptyTrackAppended: this.emptyTrackAppended,
    isDoor: this.isDoor,
    ptd: this.asPtDoor,
    eas: this._emptyAreaSize,
    sashes: e,
    tf: this.truncateFrame
}
}
,
g.prototype.deserialize = function(e) {

    var t = this;
    this.polyId = c.PolyId.createByJson(e.polyId),
    this.enabled = e.enabled,
    this.offvec = s.default.vector(e.offvec.x, e.offvec.y),
    this._appliedOptionIndex = e.appliedOptionIndex,
    this.emptyTrackAppended = e.emptyTrackAppended  ||  a.None,
    this.isDoor = void 0  ! ==   e.isDoor ? e.isDoor : l.DrawParams.Ins.sashAsDoor,
    this.asPtDoor = void 0  ! ==   e.ptd  &&  e.ptd,
    this._emptyAreaSize = void 0  ! ==   e.eas ? e.eas : -1,
    this.truncateFrame = void 0  ! ==   e.tf  &&  e.tf;
    for (var n = this.bottomDims.length; n < this.appliedOption.columnsCount; n++)
    this.bottomDims.push(new d.SlideBottomDim(this, n, !0));
    return e.sashes.forEach((function(e, n) {

        n  >=  t._sashes.length  &&  (t._sashes[n] = new d.SlideSash(t, new d.WinPolygon, new c.PolyId, d.ShapeType.Sash)),
        t._sashes[n].deserialize(e)
    }
)),
this
}
,
g.prototype.trackIndexToNo = function(e) {

    return this.appliedOption.tracksCount - e + (this.emptyTrackAppended   == =  a.Bottom ? 1 : 0)
}
,
g.prototype.create = function() {

    var e,
    t,
    n,
    r,
    i,
    o,
    a,
    s,
    h,
    c = this;
    this.polygon.isEmpty  ||  ((e = this.appliedOption).fixedSashes = this._applyNewOption ? [] : this.fixedSashes,
    r = this.emptyAreas,
    -1  ! ==   this._emptyAreaSize ? (t = r.length,
    n = this._emptyAreaSize / t,
    r.forEach((function(e) {

        return e.width = n
    }
))) : r.forEach((function(e) {

    return e.width = void 0
}
)),
r = this.topFrame.profileSizeManager,
i = this.polygon.partitionSlideBySpliter(e.toSlideComp(), r.interlock + (this.beadOverlay ? r.bead : 0), !e.isVerticalSlide),
this.columnPolygons = this.fetchColumnPolygons(i),
this.expandHorizontally = !e.isVerticalSlide,
o = 0,
this._sashes.forEach((function(e) {

    return e.enabled = !1
}
)),
s = e.items[0].length,
h = [],
e.items.forEach((function(t, n) {

    t.forEach((function(t, r) {

        var f, g, y, m, v, w;
        !t  ||  (f = i[n][r])  &&  (t.hidden ? (y = f.polygon.box.low,
        (void 0   == =  a  ||  y.x < a)  &&  (a = y.x,
        v = c.emptyAreaSizelabel.fontSize,
        c.emptyAreaSizelabel.position = y.translate(v / 2, v))) : (d.SashUtil.adjustEdDock(f.polygon, c.polygon, r, s, e.isVerticalSlide),
        g = o  >=  c._sashes.length,
        y = c.itemTypeToSashType(t.fill),
        m = g ? new d.SlideSash(c, f.polygon, c.polyId, y, n, r) : c._sashes[o],
        c.add(m),
        v = y  ! ==   m.type,
        m.type = y,
        v  &&  m.applyFiller(),
        m.trackIndex = n,
        m.columnIndex = r,
        m.enabled = !0,
        m.sashNumber = c.countSashNumber(n, r),
        (c._applyNewOption  &&  !g  ||  g)  &&  (m.isFixed = t.isFixed,
        m.hardwareManager.openDirection = t.openDirection,
        m.hardwareManager.pullupEnabled = !1,
        m.attrs.lockCode = l.DrawParams.Ins.slideLockCode,
        m.attrs.lockName = l.DrawParams.Ins.slideLockName,
        w = l.DrawParams.Ins.slideLockType   == =  p.LockType.Crescent,
        m.hardwareManager.locks.forEach((function(e) {

            return m.remove(e)
        }
)),
m.hardwareManager.locks = [],
t.defaultLocks.forEach((function(e) {

    var n = d.Handle.lock(m.hardwareManager);
    n.edgeIndex = u.EdgeFinder.Instance.findIndex(e, f.polygon),
    t.lockHidden ? (n.hidden = !0,
    n.dim.hidden = !0,
    n.dimToSash.hidden = !0) : (n.hidden = w,
    n.dim.hidden = !l.DrawParams.Ins.dimToGroundShown,
    n.dimToSash.hidden = !l.DrawParams.Ins.dimToSashShown),
    m.hardwareManager.locks.push(n)
}
)),
m.hardwareManager.lock2s.forEach((function(e) {

    return m.remove(e)
}
)),
m.hardwareManager.lock2s = [],
t.crescentLocks.forEach((function(e) {

    var n = d.Handle.lock2(m.hardwareManager);
    n.edgeIndex = u.EdgeFinder.Instance.findIndex(e, f.polygon),
    t.lockHidden ? (n.hidden = !0,
    n.dim.hidden = !0,
    n.dimToSash.hidden = !0) : (n.hidden = !w,
    n.dim.hidden = !l.DrawParams.Ins.dimToGroundShown,
    n.dimToSash.hidden = !l.DrawParams.Ins.dimToSashShown),
    m.hardwareManager.lock2s.push(n)
}
)),
m.hardwareManager.handleType = d.HardwareShape.HandleForSlide,
m.hardwareManager.handleForSlide.hidden = !0,
(r = m.hardwareManager.handleForSlide).edgeIndex = u.EdgeFinder.Instance.findIndex(t.lockDirection, f.polygon),
r.hidden = !0,
m.jointWay = l.DrawParams.Ins.sashEdgeJointWay,
m.fixedWidth = -1),
g  &&  c._sashes.push(m),
h.push({

    partitionPolygon: f.polygon.clone(),
    isNew: g
}),
o++))
}
))
}
)),
h.forEach((function(e, t) {

    t = c._sashes[t],
    (c._applyNewOption  &&  !e.isNew  ||  e.isNew)  &&  t.frameManager.initProfileSize(),
    t.updatePoly(e.partitionPolygon)
}
)),
this.oneDimOnlyForHardwares(this.hardwaresOnShown),
this._applyNewOption  &&  this.initBottomDims(),
this.bottomDims.forEach((function(e) {

    return e.updatePoly()
}
)),
this._applyNewOption  &&  l.DrawParams.Ins.InnerEmptyTrackDetect  &&  this.detectInnerEmptyTrack(),
this._applyNewOption  &&  (this._applyNewOption = !1))
}
,
g.prototype.detectInnerEmptyTrack = function() {

    var e = this.sashes.filter((function(e) {

        return e.type   == =  d.ShapeType.Sash
    }
));
this.emptyTrackAppended = 0 < e.length  &&  e.length   == =  this.sashes.length ? a.Bottom : a.None
}
,
g.prototype.initBottomDims = function() {

    this.bottomDims.slice(this.appliedOption.columnsCount).forEach((function(e) {

        return e.hidden = !0
    }
));
for (var e = 0; e < this.appliedOption.columnsCount; e++)
e  >=  this.bottomDims.length ? this.bottomDims.push(new d.SlideBottomDim(this, e, !0)) : this.bottomDims[e].hidden = !0
}
,
g.prototype.itemTypeToSashType = function(e) {

    return e   == =  d.ShapeType.Shade ? d.ShapeType.ShadePushSash : e   == =  d.ShapeType.Screen ? d.ShapeType.Screen : d.ShapeType.Sash
}
,
g.prototype.countSashNumber = function(e, t) {

    var n = 0;
    return this.appliedOption.items.forEach((function(r, i) {

        r.forEach((function(r, o) {

            void 0  ! ==   r  &&  (r.hidden  ||  t < o  ||  o   == =  t  &&  e < i  ||  n++)
        }
))
}
)),
n
}
,
g.prototype.oneDimOnlyForHardwares = function(e) {

    e.filter((function(e) {

        return !e.dim.hidden
    }
)).forEach((function(e, t) {

    e.dim.hidden = 0  ! ==   t,
    e.dim.updatePoly()
}
)),
e.filter((function(e) {

    return !e.dimToSash.hidden
}
)).forEach((function(e, t) {

    e.dimToSash.hidden = 0  ! ==   t,
    e.dimToSash.updatePoly()
}
))
}
,
g.prototype.emitSashSetting = function(e, t) {

    t.eventBus.emit({

        type: p.EventType.sash_settings,
        payload: new p.SashSettings(e.hardwareManager, t)
    })
}
,
g.prototype.emitSashGroupSetting = function(e, t, n) {

    var r = [];
    e.forEach((function(e) {

        r.push(new p.SashSettings(e.hardwareManager, n))
    }
)),
n.eventBus.emit({

    type: p.EventType.sash_group_settings,
    payload: new p.SashGroupSettings(r, t, n)
})
}
,
g.prototype.properHitResult = function(e) {

    return e   == =  c.HitResult.All ? c.HitResult.Sash : e
}
,
g.prototype.syncLocks = function(e, t, n) {

    var r = e.tangentInStart();
    this.sashes.forEach((function(e) {

        e.hardwareManager.locks.forEach((function(i) {

            var o;
            i.edge  &&  (o = i.edge.tangentInStart(),
            o = e.hardwareManager.isVertical ? r.x * o.x < 0 : r.y * o.y < 0,
            i.percentOffset = o ? 1 - t : t,
            i.updatePoly(),
            i.draw(n))
        }
))
}
))
}
,
g.prototype.syncHandles = function(e, t, n) {

    var r = e.tangentInStart();
    this.sashes.forEach((function(e) {

        var i, o = e.hardwareManager.handleForSlide;
        o.edge  &&  (i = o.edge.tangentInStart(),
        i = e.hardwareManager.isVertical ? r.x * i.x < 0 : r.y * i.y < 0,
        o.percentOffset = i ? 1 - t : t,
        o.updatePoly(),
        o.draw(n))
    }
))
}
,
g.prototype.fetchColumnPolygons = function(e) {

    if (0   == =  e.length)
    return [];
    for (var t = [], n = e.length, r = e[0].length, i = 0; i < r; i++)
    for (var o = 0; o < n; o++) {

        var a = e[o][i];
        if (a) {

            t.push(a.polygon);
            break
        }
}
return t
}
,
Object.defineProperty(g.prototype, "Zindex", {

    get: function() {

        return this.truncateFrameLabel.vshapes.forEach((function(e) {

            return e.moveToTop()
        }
)),
-1
},
enumerable: !1,
configurable: !0
}),
i = g;
function g(e, t, n, r) {

    return t = f.call(this, d.ShapeType.Slide, t)  ||  this,
    t.polyId = n,
    t.enabled = !0,
    t.coexistType = [],
    t.offvec = s.default.vector(),
    t.offvecEnabled = !1,
    t.expandHorizontally = !0,
    t.isDoor = l.DrawParams.Ins.sashAsDoor,
    t.bottomDims = [],
    t.columnPolygons = [],
    t.emptyTrackAppended = a.None,
    t.asPtDoor = !1,
    t.truncateFrame = !1,
    t.locksSameHeight = !0,
    t.beadOverlay = !0,
    t._emptyAreaSize = -1,
    t._appliedOptionIndex = 15,
    t._applyNewOption = !1,
    t._sashes = [],
    e.add(t),
    void 0  ! ==   r  &&  (t._appliedOptionIndex = r),
    t.emptyAreaSizelabel = new d.Label(t),
    t.emptyAreaSizelabel.align = d.TextAlign.Left,
    t.truncateFrameLabel = new d.Label(t),
    t.truncateFrameLabel.align = d.TextAlign.Right,
    t.create(),
    t.updateTruncateFrameLabel(),
    t.initBottomDims(),
    l.DrawParams.Ins.InnerEmptyTrackDetect  &&  t.detectInnerEmptyTrack(),
    t
}
t.Slide = i
}
