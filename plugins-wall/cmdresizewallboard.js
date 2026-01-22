/**
 * Module: CmdResizeWallBoard
 * Original ID: 348720
 * Exports: CmdResizeWallBoard
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdResizeWallBoard = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(704124);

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
t.CmdResizeWallBoard = function(e) {

    function t(e, n, i, o) {

        var r;
        return (0, a.default)(this, t),
        (r = d(this, t))._content = e,
        r._requestType = n,
        r._targetSize = i,
        r._draggingGizmo = o,
        r.output = r._content,
        r._contents = {
        },
    r._ctrlKey = !1,
    r
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {

            this._contents = this._content.contents  ||  {
            }, this._content.contents = {
        };
    var e = this.context.transManager,
    t = this._content;
    if (this._targetSize) return this._commitRequest((0, u.getTargetSize)(t, this._targetSize)), void this.mgr.complete(this);
    this._session = e.startSession({

        undoRedo: !1
    }), this._contentBase = ["x", "y", "z", "XSize", "YSize", "ZSize"].reduce((function(e, n) {

    return e[n] = t[n], e
}), {
}), this.snappingHelper = new HSApp.Snapping.Helper(t);
var n = this._getSnappingStrategies(this.snappingHelper);
this.snappingHelper.strategies = n
}
}, {

key: "_getTargetSizeAndOffsetZ",
value: function(e) {

    var t = this._content,
    n = this._contentBase,
    i = this._draggingGizmo,
    a = {
    },
o = [];
a.z = n.ZSize + e * i.z, o.push("z");
var r = (0, u.getTargetSize)(t, a, o),
l = {
};
l.z = i.z * (r.z ? r.z - n.ZSize : 0);
var s = {
};
return void 0  ! ==   l.z  &&  (i.z < 0 ? (s.z = l.z, s.z  +=  n.z - t.z) : s.z = 0), {

    targetSize: r,
    offset: s
}
}
}, {

key: "_doSnappingCallbackContentTop",
value: function(e) {

    if (!this._ctrlKey) {

        var t = {

            x: 0,
            y: 0,
            z: 0
        };
    t.z = this._content.ZLength * this._content.ZScale - this._contentBase.ZSize + e[2];
    var n = this._getTargetSizeAndOffsetZ(t.z),
    i = n.targetSize,
    a = n.offset;
    this._commitRequest(i, a)
}
}
}, {

key: "_doSnappingCallback",
value: function(e) {

    if (!this._ctrlKey) {

        var t = {

            x: 0,
            y: 0
        },
    n = HSCore.Util.Math.rotatePointCW(t, {

        x: e[0],
        y: e[1]
    }, -this._content.rotation);
n.x = this._draggingGizmo.x * (this._content.XLength * this._content.XScale - this._contentBase.XSize + this._draggingGizmo.x * n.x), n.y = this._draggingGizmo.y * (this._content.YLength * this._content.YScale - this._contentBase.YSize + this._draggingGizmo.y * n.y), n = HSCore.Util.Math.rotatePointCW(t, {

    x: n.x,
    y: n.y
}, this._content.rotation);
var i = this._getTargetSizeAndOffset([n.x, n.y]),
a = i.targetSize,
o = i.offset;
this._commitRequest(a, o)
}
}
}, {

key: "_doSnappingWallCallback",
value: function(e) {

    var t = {

        x: 0,
        y: 0
    },
n = HSCore.Util.Math.rotatePointCW(t, {

    x: e[0],
    y: e[1]
}, -this._content.rotation);
n.x = this._draggingGizmo.x * (this._content.XLength * this._content.XScale - this._contentBase.XSize + this._draggingGizmo.x * n.x), n.y = this._draggingGizmo.y * (this._content.YLength * this._content.YScale - this._contentBase.YSize + this._draggingGizmo.y * n.y), n = HSCore.Util.Math.rotatePointCW(t, {

    x: n.x,
    y: n.y
}, this._content.rotation);
var i = this._getTargetSizeAndOffset([n.x, n.y]),
a = i.targetSize,
o = i.offset;
this._commitRequest(a, o)
}
}, {

key: "_wallVialidator",
value: function(e) {

    for (var t = HSCore.Util.Math.rotatePointCW({

        x: 0,
        y: 0
    }, {

    x: this._content.x,
    y: this._content.y
}, -this._content.rotation), n = {

x: e.from.x,
y: e.from.y
}, i = {

x: e.to.x,
y: e.to.y
}, a = this._poly(t, this._content), o = 0; o < a.length; o++) {

if (HSCore.Util.Math.isPointInPolygon(n, a[o])) return !0;
if (HSCore.Util.Math.isPointInPolygon(i, a[o])) return !0;
if (HSCore.Util.Math.isSegmentIntersectedWithPolygon(n, i, a[o])) return !0
}
return !1
}
}, {

key: "_contentVialidator",
value: function(e) {

    if (!this._ctrlKey) {

        if (e.ID  ==  this._content.ID) return !1;
        var t = e.outline;
        if (t.length < 3) return !1;
        for (var n = HSCore.Util.Math.rotatePointCW({

            x: 0,
            y: 0
        }, {

        x: this._content.x,
        y: this._content.y
    }, -this._content.rotation), i = this._poly(n, this._content), a = 0; a < i.length; a++)
if (HSCore.Util.Math.isPolygonOverlapped(t, i[a])) return !0;
return !1
}
}
}, {

key: "_contentSnapTopVialidator",
value: function(e) {

    if (!this._ctrlKey) return e.ID  !=  this._content.ID  &&  e.getHost()   == =  this._content.getHost()
}
}, {

key: "onCleanup",
value: function() {

    this._session  &&  this._session.abort(), this.snappingHelper = null, this._content.contents = this._contents
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "onReceive",
value: function(e, n) {

    var i, a, o, r, c, u = !0;
    switch (n.event  &&  (this._ctrlKey = n.event.ctrlKey), e) {

        case "dragmove":
        this._content.disableClip = !0;
        var d = this._getTargetSizeAndOffset(n.offset),
        p = d.targetSize,
        g = d.offset;
        this._commitRequest(p, g), this._doSnapping();
        break;
        case "dragend":
        this._content.disableClip = !1, this._session.commit(), this._session = void 0, this.mgr.complete(this), this._content.dirtyGeometry();
        break;
        default:
        u = (i = t, a = "onReceive", o = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? i.prototype : i), a, o), 2 & r  &&  "function"  ==  typeof c ? function(e) {

            return c.apply(o, e)
        } : c)([e, n])
}
return u
}
}, {

key: "_poly",
value: function(e, t) {

    var n, i, a, o, r = {

        x: 0,
        y: 0
    },
l = [];
if (0  !=  this._draggingGizmo.x) {

    for (var s = [{

            x: n = e.x,
            y: a = e.y - t.YLength * t.YScale * .5
        }, {

        x: i = e.x + 500 * this._draggingGizmo.x,
        y: a
    }, {

    x: i,
    y: o = e.y + t.YLength * t.YScale * .5
}, {

x: n,
y: o
}], c = 0; c < 4; c++) s[c] = HSCore.Util.Math.rotatePointCW(r, {

x: s[c].x,
y: s[c].y
}, this._content.rotation);
l.push(s)
}
if (0  !=  this._draggingGizmo.y  &&  [n = e.x - t.XLength * t.XScale * .5, a = e.y, i = e.x + t.XLength * t.XScale * .5, o = e.y + 500 * this._draggingGizmo.y].every(HSCore.Util.Object.isValidNumber)) {

    for (var u = [{

            x: n,
            y: a
        }, {

        x: i,
        y: a
    }, {

    x: i,
    y: o
}, {

x: n,
y: o
}], d = 0; d < 4; d++) u[d] = HSCore.Util.Math.rotatePointCW(r, {

x: u[d].x,
y: u[d].y
}, this._content.rotation);
l.push(u)
}
if (0  !=  this._draggingGizmo.z  &&  [n = e.x - t.XLength * t.XScale * .5, a = e.y, i = e.x + t.XLength * t.XScale * .5, o = e.y + 500 * this._draggingGizmo.y].every(HSCore.Util.Object.isValidNumber)) {

    for (var p = [{

            x: n,
            y: a
        }, {

        x: i,
        y: a
    }, {

    x: i,
    y: o
}, {

x: n,
y: o
}], g = 0; g < 4; g++) p[g] = HSCore.Util.Math.rotatePointCW(r, {

x: p[g].x,
y: p[g].y
}, this._content.rotation);
l.push(p)
}
return l
}
}, {

key: "_doSnapping",
value: function() {

    this.snappingHelper  &&  !this._content.instanceOf(HSConstants.ModelClass.NgOpening)  &&  this.snappingHelper.doSnapping({

        snapOffset: .05,
        autoFitEnable: !1,
        ignoreSnapOffset: !0,
        notZ: !1,
        fixedZValue: this._content.z
    })
}
}, {

key: "_commitRequest",
value: function(e, t) {

    var n = this.context.transManager,
    i = n.createRequest(this._requestType, [this._content, e, t]);
    n.commit(i)
}
}, {

key: "_getTargetSizeAndOffset",
value: function(e) {

    var t = this._content,
    n = this._draggingGizmo,
    i = this._contentBase,
    a = {

        x: 0,
        y: 0,
        z: 0
    },
o = HSCore.Util.Math.rotatePointCW(a, {

    x: e[0],
    y: e[1]
}, -t.rotation),
r = {
},
l = {

    x: n.x * o.x,
    y: n.y * o.y
};
void 0  ! ==   e[2]  &&  (l.z = n.z * e[2]);
var s = [];
0  ! ==   n.x  &&  (r.x = i.XSize + l.x, s.push("x")), 0  ! ==   n.y  &&  (r.y = i.YSize + l.y, s.push("y")), 0  ! ==   n.z  &&  void 0  ! ==   l.z  &&  (r.z = i.ZSize + l.z, s.push("z"));
var c = (0, u.getTargetSize)(t, r, s),
d = {

    x: n.x * (c.x ? c.x - i.XSize : 0),
    y: n.y * (c.y ? c.y - i.YSize : 0)
};
void 0  ! ==   c.z  &&  (d.z = n.z * (c.z ? c.z - i.ZSize : 0));
var p = HSCore.Util.Math.rotatePointCW(a, d, t.rotation);
return ["x", "y"].forEach((function(e) {

    p[e]  *=  .5, p[e]  +=  i[e] - t[e]
})), void 0  ! ==   d.z  &&  (n.z < 0 ? (p.z = d.z, p.z  +=  i.z - t.z) : p.z = 0), {

targetSize: c,
offset: p
}
}
}, {

key: "_getSnappingStrategies",
value: function(e) {

    var t = {

        SnapToWall2D: {

            doSnappingCallback: this._doSnappingWallCallback.bind(this)
        },
    snapToContent: {

        doSnappingCallback: this._doSnappingCallback.bind(this),
        vialidatorCallback: this._contentVialidator.bind(this)
    },
SnapContentTop: {

    doSnappingCallback: this._doSnappingCallbackContentTop.bind(this),
    vialidatorCallback: this._contentSnapTopVialidator.bind(this)
}
},
n = this._content;
return [HSApp.Snapping.SnapContentTop, HSApp.Snapping.SnapToWall2D, HSApp.Snapping.SnapToContent].map((function(i) {

    var a = t[i.ClassName] ? t[i.ClassName].doSnappingCallback : void 0,
    o = t[i.ClassName] ? t[i.ClassName].vialidatorCallback : void 0;
    return new i(n, e, a, o)
}))
}
}])
}(HSApp.Cmd.Command)
}
