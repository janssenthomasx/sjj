/**
 * Module: SashManager
 * Original ID: 447
 * Exports: SashManager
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
t.SashManager = void 0;
var s = a(n(0))
,
l = n(2)
,
h = n(122)
,
c = n(13)
,
u = n(1)
,
p = n(7);
d.prototype.hookEvent = function() {

    var e = this;
    this.host.view.eventBus.select(p.EventType.handle_position_change).subscribe((function(t) {

        var n = e._ifenes.find((function(e) {

            return e.type   == =  u.ShapeType.AntiTheft  &&  e.polyId.equalTo(t.payload.pid)
        }
));
!n  ||  (n = n.obj)  &&  (n.shutManager.updatePoly(),
n.shutManager.draw(t.payload.view))
}
)),
this.host.view.eventBus.select(p.EventType.wall_shape_change).subscribe((function(t) {

    e.allSashes.filter((function(e) {

        return e instanceof u.PushSash  ||  e instanceof u.FoldSash
    }
)).forEach((function(e) {

    e.hardwareManager.handle.dim.updatePoly(),
    e.hardwareManager.handle.dim.draw(t.payload.view)
}
))
}
))
}
,
d.prototype.fenesByPolyId = function(e) {

    return this._ifenes.filter((function(t) {

        return t.polyId.equalTo(e)
    }
))
}
,
d.prototype.addMullion = function(e) {

    var t,
    n;
    try {

        for (var i = r(this.allSashes), o = i.next(); !o.done; o = i.next())
        if (o.value.addMullion(e))
        return !0
    } catch (e) {

    t = {

        error: e
    }
} finally {

try {

    o  &&  !o.done  &&  (n = i.return)  &&  n.call(i)
} finally {

if (t)
throw t.error
}
}
return !1
}
,
d.prototype.addDecorationBar = function(e, t) {

    var n,
    i;
    try {

        for (var o = r(this.allSashes), a = o.next(); !a.done; a = o.next()) {

            var s = a.value.addDecorationBar(e, t);
            if (s  ! ==   h.addDecorationBarRet.notInArea)
            return s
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
return h.addDecorationBarRet.notInArea
}
,
d.prototype.dragMullion = function(e, t) {

    var n,
    i;
    try {

        for (var o = r(this.allSashes), a = o.next(); !a.done; a = o.next())
        if (a.value.dragMullion(e, t))
        return !0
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
return !1
}
,
d.prototype.dragInnerMullion = function(e, t, n) {

    var i,
    o;
    try {

        for (var a = r(this.allSashes), s = a.next(); !s.done; s = a.next())
        if (s.value.dragInnerMullion(e, t, n))
        return !0
    } catch (e) {

    i = {

        error: e
    }
} finally {

try {

    s  &&  !s.done  &&  (o = a.return)  &&  o.call(a)
} finally {

if (i)
throw i.error
}
}
return !1
}
,
d.prototype.addSash = function(e, t) {

    if (void 0   == =  t  &&  (t = u.ShapeType.Sash),
    e.circlePolygon()  &&  (t = u.ShapeType.CircleSash),
    0  <=  this._ifenes.findIndex((function(n) {

        return n.type   == =  t  &&  n.polyId.equalTo(e.polyId)
    }
)))
return !1;
if (t   == =  u.ShapeType.GuardSash)
return this._ifenes.push(new u.GuardSash(this.host.obj, e, e.polyId.clone())),
!0;
var n,
r = e.circlePolygon() ? new u.CircleSash(this.host.obj, e, e.polyId.clone()) : new u.PushSash(this.host.obj, e, e.polyId.clone(), t);
return this._ifenes.push(r),
r instanceof u.PushSash  &&  (n = r.siblingSash,
r.fitOpenDirection(n, s.default.vector(this.host.polygon.box.center, r.polygon.box.center)),
r.hardwareManager.create(),
this.host.view.eventBus.emit({

    type: p.EventType.turning_detect,
    payload: {

        frame: this.host
    }
})),
!0
}
,
d.prototype.addKfcSash = function(e, t) {

    return void 0   == =  t  &&  (t = u.ShapeType.Sash),
    !e.circlePolygon()  &&  (!(0  <=  this._ifenes.findIndex((function(t) {

        return t.type   == =  u.ShapeType.KfcSash  &&  t.polyId.equalTo(e.polyId)
    }
)))  &&  (t = new u.KfcSash(this.host.obj, e, e.polyId.clone()),
this._ifenes.push(t),
!0))
}
,
d.prototype.addDoubleKfcSash = function(e) {

    if (e.circlePolygon())
    return !1;
    if (0  <=  this._ifenes.findIndex((function(t) {

        return t.type   == =  u.ShapeType.DoubleKfcSash  &&  t.polyId.equalTo(e.polyId)
    }
)))
return !1;
var t = new u.DoubleKfcSash(this.host.obj, e, e.polyId.clone());
return this._ifenes.push(t),
!0
}
,
d.prototype.addDoubleSash = function(e, t) {

    if (void 0   == =  t  &&  (t = u.ShapeType.DoubleSash),
    0  <=  this._ifenes.findIndex((function(n) {

        return n.type   == =  t  &&  n.polyId.equalTo(e.polyId)
    }
)))
return !1;
var n = new u.DoubleSash(this.host.obj, e, e.polyId.clone(), t);
return this._ifenes.push(n),
this.host.view.eventBus.emit({

    type: p.EventType.turning_detect,
    payload: {

        frame: this.host
    }
}),
!0
}
,
d.prototype.addSlide = function(e, t) {

    return !(0  <=  this._ifenes.findIndex((function(t) {

        return t.type   == =  u.ShapeType.Slide  &&  t.polyId.equalTo(e.polyId)
    }
)))  &&  (t = new u.Slide(this.host.obj, e, e.polyId.clone(), t),
this._ifenes.push(t),
!0)
}
,
d.prototype.addShutter = function(e) {

    if (0  <=  this._ifenes.findIndex((function(t) {

        return t.type   == =  u.ShapeType.AntiTheft  &&  t.polyId.equalTo(e.polyId)
    }
)))
return !1;
var t = new u.AntiTheft(this.host.obj, e, e.polyId.clone(), this.findHandle);
return this._ifenes.push(t),
!0
}
,
d.prototype.addFold = function(e, t) {

    if (void 0   == =  t  &&  (t = u.ShapeType.FoldSash),
    0  <=  this._ifenes.findIndex((function(n) {

        return n.type   == =  t  &&  n.polyId.equalTo(e.polyId)
    }
)))
return !1;
var n = new u.Fold(this.host.obj, e, e.polyId.clone(), t);
return this._ifenes.push(n),
!0
}
,
d.prototype.addShadePushSash = function(e) {

    if (e.circlePolygon())
    return !1;
    if (0  <=  this._ifenes.findIndex((function(t) {

        return t.type   == =  u.ShapeType.ShadePushSash  &&  t.polyId.equalTo(e.polyId)
    }
)))
return !1;
var t = new u.PushSash(this.host.obj, e, e.polyId.clone(), u.ShapeType.ShadePushSash);
return this._ifenes.push(t),
!0
}
,
d.prototype.addDoubleShadePushSash = function(e) {

    if (e.circlePolygon())
    return !1;
    if (0  <=  this._ifenes.findIndex((function(t) {

        return t.type   == =  u.ShapeType.DoubleShadePushSash  &&  t.polyId.equalTo(e.polyId)
    }
)))
return !1;
var t = new u.DoubleSash(this.host.obj, e, e.polyId.clone(), u.ShapeType.DoubleShadePushSash);
return this._ifenes.push(t),
!0
}
,
d.prototype.recreate = function(e) {

    var t = this;
    this._ifenes = o(this._ifenes.filter((function(e) {

        return e.type  ! ==   u.ShapeType.AntiTheft
    }
)), this._ifenes.filter((function(e) {

    return e.type   == =  u.ShapeType.AntiTheft
}
)));
var n = this.host.view.isDragging;
this._ifenes.forEach((function(r) {

    var i = r.obj
    , o = e(r.polyId);
    return void 0  ! ==   o  &&  (!n  ||  r instanceof u.AntiTheft  ||  t._ifenes.find((function(e) {

        return e.polyId.equalTo(r.polyId)
    }
))   == =  r) ? (t.host.add(i),
r.enabled = !0,
void i.updatePoly(o)) : (r.enabled = !1,
void t.host.remove(i))
}
))
}
,
d.prototype.resetOffvec = function() {

    this._ifenes.forEach((function(e) {

        e.translate(e.offvec.invert()),
        e.offvec = s.default.vector()
    }
))
}
,
d.prototype._removeSash = function(e, t, n) {

    var r;
    e < 0  ||  e  >=  this._ifenes.length  ||  ((r = this._ifenes[e]).clearChildren(),
    r.hideAssist(),
    r.remove(),
    this._ifenes.splice(e, 1),
    this._ifenes.some((function(e) {

        return e.polyId.equalTo(r.polyId)
    }
))  ||  (t = t(r.polyId))  &&  t.draw(n))
}
,
d.prototype.delete = function(e, t) {

    this._ifenes.forEach((function(e) {

        return e.delete()
    }
));
var n = this._ifenes.findIndex((function(e) {

    return e.selected
}
));
this._removeSash(n, e, t)
}
,
d.prototype.removeSash = function(e, t, n) {

    var r,
    i = this;
    e < 0  ||  (r = [],
    this._ifenes.forEach((function(t) {

        t.polyId.idx  >=  e  &&  r.push(t)
    }
)),
r.forEach((function(e) {

    var r = i._ifenes.findIndex((function(t) {

        return t   == =  e
    }
));
i._removeSash(r, t, n)
}
)))
}
,
d.prototype.reLocateSashes = function(e, t, n) {

    var r = this;
    this._ifenes.forEach((function(i) {

        var o = i.polygon.box.center
        , a = e.find((function(e) {

            return e.contains(o)
        }
));
a ? (i.polyId = a.polyId,
i instanceof u.AntiTheft  &&  (i.shutManager.polyId = i.polyId)) : (a = r._ifenes.findIndex((function(e) {

    return e   == =  i
}
)),
r.removeSash(a, t, n))
}
))
}
,
d.prototype.toJSON = function() {

    var e = [];
    return this._ifenes.forEach((function(t) {

        return e.push(t.toJSON())
    }
)),
e
}
,
d.prototype.deserialize = function(e) {

    var t,
    n = this;
    e = o(e.filter((function(e) {

        return e.type  ! ==   u.ShapeType.AntiTheft
    }
)), e.filter((function(e) {

    return e.type   == =  u.ShapeType.AntiTheft
}
)));
e.length < this._ifenes.length ? (t = [],
e.forEach((function(e, r) {

    var i = l.PolyId.createByJson(e.polyId)
    , o = n._ifenes.find((function(t) {

        return t.polyId.equalTo(i)  &&  t.type   == =  e.type
    }
));
o  &&  t.push(o)
}
)),
this._ifenes.forEach((function(e) {

    t.find((function(t) {

        return t   == =  e
    }
))  ||  (e.clearChildren(),
e.remove())
}
)),
this._ifenes = t) : e.length > this._ifenes.length ? e.forEach((function(e, t) {

    var r;
    t < n._ifenes.length  &&  e.type   == =  n._ifenes[t].type ? n._ifenes[t].deserialize(e) : (r = void 0,
    r = e.type   == =  u.ShapeType.AntiTheft ? u.FenesCreator.Ins.createAntiTheft(n.host, n.findHandle) : u.FenesCreator.Ins.create(n.host, e.type),
    n._ifenes.splice(t, 0, r.deserialize(e)))
}
)) : (this._ifenes = o(this._ifenes.filter((function(e) {

    return e.type  ! ==   u.ShapeType.AntiTheft
}
)), this._ifenes.filter((function(e) {

    return e.type   == =  u.ShapeType.AntiTheft
}
))),
e.forEach((function(e, t) {

    return n._ifenes[t].deserialize(e)
}
)))
}
,
Object.defineProperty(d.prototype, "usedPoly", {

    get: function() {

        var e = [];
        return this._ifenes.forEach((function(t) {

            return e.push(t.polyId)
        }
)),
e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "sashes", {

    get: function() {

        return this._ifenes.filter((function(e) {

            return (e.type   == =  u.ShapeType.Sash  ||  e.type   == =  u.ShapeType.Screen)  &&  e.enabled
        }
)).map((function(e) {

    return e.obj
}
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "glassSashes", {

    get: function() {

        var e = this._ifenes.filter((function(e) {

            return e.type   == =  u.ShapeType.Sash  &&  e.enabled
        }
)).map((function(e) {

    return e.obj
}
))
, t = this._ifenes.filter((function(e) {

    return e.type   == =  u.ShapeType.DoubleSash  &&  e.enabled
}
)).map((function(e) {

    return e.obj
}
));
return o(e, t.map((function(e) {

    return e.sashes
}
)).flat())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "circleSashes", {

    get: function() {

        return this._ifenes.filter((function(e) {

            return e.type   == =  u.ShapeType.CircleSash  &&  e.enabled
        }
)).map((function(e) {

    return e.obj
}
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "kfcSashes", {

    get: function() {

        return this._ifenes.filter((function(e) {

            return e.type   == =  u.ShapeType.KfcSash  &&  e.enabled
        }
)).map((function(e) {

    return e.obj
}
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "doubleSashes", {

    get: function() {

        return this._ifenes.filter((function(e) {

            return (e.type   == =  u.ShapeType.DoubleSash  ||  e.type   == =  u.ShapeType.DoubleScreen)  &&  e.enabled
        }
)).map((function(e) {

    return e.obj
}
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "doubleKfcSashes", {

    get: function() {

        return this._ifenes.filter((function(e) {

            return e.type   == =  u.ShapeType.DoubleKfcSash  &&  e.enabled
        }
)).map((function(e) {

    return e.obj
}
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "thefts", {

    get: function() {

        return this._ifenes.filter((function(e) {

            return e.type   == =  u.ShapeType.AntiTheft  &&  e.enabled
        }
)).map((function(e) {

    return e.obj
}
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "folds", {

    get: function() {

        return this._ifenes.filter((function(e) {

            return (e.type   == =  u.ShapeType.FoldSash  ||  e.type   == =  u.ShapeType.FoldScreen)  &&  e.enabled
        }
)).map((function(e) {

    return e.obj
}
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "slides", {

    get: function() {

        return this._ifenes.filter((function(e) {

            return e.type   == =  u.ShapeType.Slide  &&  e.enabled
        }
)).map((function(e) {

    return e.obj
}
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "shadePushSashes", {

    get: function() {

        return this._ifenes.filter((function(e) {

            return e.type   == =  u.ShapeType.ShadePushSash  &&  e.enabled
        }
)).map((function(e) {

    return e.obj
}
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "doubleShadePushSashes", {

    get: function() {

        return this._ifenes.filter((function(e) {

            return e.type   == =  u.ShapeType.DoubleShadePushSash  &&  e.enabled
        }
)).map((function(e) {

    return e.obj
}
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "foldShades", {

    get: function() {

        return this._ifenes.filter((function(e) {

            return e.type   == =  u.ShapeType.FoldShade  &&  e.enabled
        }
)).map((function(e) {

    return e.obj
}
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "guardSashes", {

    get: function() {

        return this._ifenes.filter((function(e) {

            return e.type   == =  u.ShapeType.GuardSash  &&  e.enabled
        }
)).map((function(e) {

    return e.obj
}
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "truncateSashes", {

    get: function() {

        var e = []
        , t = [];
        return o(this.sashes, this.doubleSashes, this.slides).forEach((function(n) {

            n.truncateFrame  &&  (t.some((function(e) {

                return n.polyId.equalTo(e)
            }
    ))  ||  (t.push(n.polyId),
    e.push(n)))
}
)),
e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "allSashes", {

    get: function() {

        var e = [];
        return e.push.apply(e, o(this.sashes)),
        this.circleSashes.forEach((function(t) {

            return e.push(t)
        }
)),
this.kfcSashes.forEach((function(t) {

    return e.push(t)
}
)),
this.doubleKfcSashes.forEach((function(t) {

    return e.push.apply(e, o(t.sashes))
}
)),
this.doubleSashes.forEach((function(t) {

    return e.push.apply(e, o(t.sashes))
}
)),
this.slides.forEach((function(t) {

    return e.push.apply(e, o(t.sashes))
}
)),
this.folds.forEach((function(t) {

    return e.push.apply(e, o(t.sashes))
}
)),
this.shadePushSashes.forEach((function(t) {

    return e.push(t)
}
)),
this.doubleShadePushSashes.forEach((function(t) {

    return e.push.apply(e, o(t.sashes))
}
)),
this.foldShades.forEach((function(t) {

    return e.push.apply(e, o(t.sashes))
}
)),
e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(d.prototype, "dims", {

    get: function() {

        var e = [];
        return this.allSashes.forEach((function(t) {

            t.dim.diMgr.allDims.forEach((function(t) {

                t.type   == =  u.DimType.Mullion  &&  e.push(t)
            }
    )),
    (t instanceof u.PushSash  ||  t instanceof u.KfcSash)  &&  (t.bottomDim.hidden  ||  e.push(t.bottomDim)),
    (t.hardwareManager instanceof c.PushSashHardwareManager  ||  t.hardwareManager instanceof c.FoldHardwareManager)  &&  ((t = t.hardwareManager.handle).hidden  ||  t.dim.hidden  ||  e.push(t.dim))
}
)),
e
},
enumerable: !1,
configurable: !0
}),
d.prototype.translate = function(e) {

    this._ifenes.forEach((function(t) {

        return t.obj.translate(e)
    }
))
}
,
d.prototype.hitBar = function(e, t) {

    var n,
    r = l.HitResult.None;
    return o(this.sashes, this.circleSashes, this.kfcSashes, this.doubleKfcSashes, this.thefts, this.doubleSashes, this.folds, this.slides, this.shadePushSashes, this.doubleShadePushSashes, this.foldShades, this.guardSashes).forEach((function(i) {

        var o = i.hitBar(e, t);
        o   == =  l.HitResult.All  &&  (n = i),
        o  ! ==   l.HitResult.None  &&  (r = o)
    }
)),
n  &&  this.emitSashGroupSettings(n, t),
r  ! ==   l.HitResult.None
}
,
d.prototype.emitSashGroupSettings = function(e, t) {

    var n = []
    ,
    r = (n = (n = (n = (n = (n = (n = (n = (n = (n = (n = n.concat(this.sashes.filter((function(t) {

        return t.polyId.equalTo(e.polyId)
    }
)))).concat(this.kfcSashes.filter((function(t) {

    return t.polyId.equalTo(e.polyId)
}
)))).concat(this.doubleKfcSashes.filter((function(t) {

    return t.polyId.equalTo(e.polyId)
}
)))).concat(this.thefts.filter((function(t) {

    return t.polyId.equalTo(e.polyId)
}
)))).concat(this.doubleSashes.filter((function(t) {

    return t.polyId.equalTo(e.polyId)
}
)))).concat(this.folds.filter((function(t) {

    return t.polyId.equalTo(e.polyId)
}
)))).concat(this.slides.filter((function(t) {

    return t.polyId.equalTo(e.polyId)
}
)))).concat(this.shadePushSashes.filter((function(t) {

    return t.polyId.equalTo(e.polyId)
}
)))).concat(this.doubleShadePushSashes.filter((function(t) {

    return t.polyId.equalTo(e.polyId)
}
)))).concat(this.foldShades.filter((function(t) {

    return t.polyId.equalTo(e.polyId)
}
)))).map((function(e) {

    return e instanceof u.KfcSash ? new p.KfcSashSettings(e.hardwareManager, t) : e instanceof u.DoubleKfcSash ? new p.DoubleKfcSashSettings(e, t) : e instanceof u.Sash ? new p.SashSettings(e.hardwareManager, t) : new (e instanceof u.AntiTheft ? p.AntiTheftSettings : e instanceof u.DoubleSash ? p.DoubleSashSettings : e instanceof u.Slide ? p.SlideSettings : p.FoldSashSettings)(e, t)
}
));
this.host.view.eventBus.emit({

    type: p.EventType.sash_group_settings,
    payload: new p.SashGroupSettings(r, n.indexOf(e), t)
})
}
,
d.prototype.hideAssist = function() {

    this._ifenes.forEach((function(e) {

        return e.obj.hideAssist()
    }
))
}
,
d.prototype.snapEdge = function(e, t, n) {

    var i,
    o;
    try {

        for (var a = r(this.allSashes), s = a.next(); !s.done; s = a.next()) {

            var l = s.value.snapEdge(e, t, n);
            if (l)
            return l
        }
} catch (e) {

i = {

    error: e
}
} finally {

try {

    s  &&  !s.done  &&  (o = a.return)  &&  o.call(a)
} finally {

if (i)
throw i.error
}
}
}
,
n = d;
function d(e, t) {

    var n = this;
    void 0   == =  t  &&  (t = !0),
    this.host = e,
    this._ifenes = [],
    this.findHandle = function(e) {

        return n.sashes.find((function(t) {

            return t.polyId.equalTo(e)
        }
))
}
,
t  &&  this.hookEvent()
}
t.SashManager = n
}
