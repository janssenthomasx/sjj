/**
 * Module: WallDimension
 * Original ID: 762374
 * Exports: WallDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.sortTolerance = t.showShortDim = t.minDimLength = t.dimOffsetLength = t.WallDimension = void 0;
var a = i(n(416996)),
r = i(n(420799)),
o = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
u = i(n(474653)),
c = i(n(713688)),
d = i(n(690294)),
p = n(635589),
f = n(815362),
h = n(800128),
g = n(185445),
y = n(756288);

function v(e, t, n) {

    return t = (0, u.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}

function S(e, t, n, i) {

    var a = (0, c.default)((0, u.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
var C = function(e) {

    return e.Length = "_length",
    e.Height = "_height",
    e
}(C  ||  {
}),
_ = t.sortTolerance = 5,
M = t.minDimLength = .25,
P = t.showShortDim = 200,
k = t.dimOffsetLength = .2;
t.WallDimension = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        (a = v(this, t, [e, n, i])).context = void 0,
        a.layer = void 0,
        a.entity = void 0,
        a.type = "hsw.view.svg.gizmo.WallDimension",
        a.childItems = new Set,
        a.options = void 0,
        a._selfDirty = !0,
        a._visible = !0,
        a._dimensions = [],
        a._dimensionCache = [],
        a._horizontalItem = void 0,
        a._radianDim = void 0,
        a._dimWallIdMap = new Map,
        a._dimKeyInfo = [],
        a._geoDirtyKeys = [],
        a._tabDirty = !1,
        a._haskeyDown = !1,
        a._showShortDimWhenZoomStart = void 0,
        a._refreshShowDimensionTimerId = void 0,
        a._wallJointManager = void 0,
        a._invalid = !1,
        a.options = {

            fontFamily: "'Frutiger Next LT W1G', Calibri, Arial, Helvetica, sans-serif",
            fontColor: "#202020",
            fontWeight: 600,
            areaLabel: {

                fontSize: 12
            },
        roomType: {

            fontSize: 14
        }
},
a.context = e,
a.layer = n,
a.entity = i,
a._wallJointManager = e.document.wallJointManager,
a._refreshShowDimensionTimerId = void 0,
a._radianDim = new h.Dimension(a.context, {

    type: h.InputBoxType.Angle
}),
a._horizontalItem = new h.PathItem(a.context).attr(y.DashAttr),
a.defineField("dimensionType", e.application.appSettings.dimensionType),
a
}
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "onActivate",
        value: function() {

            var e = this,
            n = this.context.application;
            this.signalHook.listen(n.selectionManager.signalSelectionChanged, (function(t) {

                var n = (0, r.default)(t.data.oldEntities  ||  []),
                i = (0, r.default)(t.data.newEntities  ||  []);
                0   == =  i.length  ||  [].concat((0, r.default)(n), (0, r.default)(i)).some((function(e) {

                    return e instanceof p.HSCore.Model.Wall
                })) ? e.selfDirty() : e._clear()
        })).listen(this.entity.roomBuilder.signalDirty, (function() {

        e.selfDirty(!0)
    })).listen(n.appSettings.signalValueChanged, (function(t) {

    "dimensionType"   == =  t.data.fieldName  ||  "dimensionVisiable"   == =  t.data.fieldName ? e.selfDirty() : "displayLengthUnit"   == =  t.data.fieldName  &&  e._dimensions.forEach((function(e) {

        return e.update()
    }))
})).listen(this.getCanvas().signalViewBoxChanged, (function(t) {

if (e.context.application.is2DViewActive()  &&  n.floorplan.scene.activeLayer   == =  e.entity  &&  t.data  &&  (t.data.scaleChanged  ||  t.data.positionChanged)  &&  e._visible) {

    e._refreshShowDimensionTimerId  &&  clearTimeout(e._refreshShowDimensionTimerId), e.hide();
    var i = e.context,
    a = function() {

        return HSApp.View.SVG.Util.ModelToScreenFactor(i) < P
    };
void 0   == =  e._showShortDimWhenZoomStart  &&  (e._showShortDimWhenZoomStart = a()), e._refreshShowDimensionTimerId = setTimeout((function() {

    HSApp.App.getApp().is2DViewActive()  &&  a() ? (e._dimensions.forEach((function(e) {

        return e.update()
    })), e.show()) : e.selfDirty(), e._showShortDimWhenZoomStart = void 0
}), 400)
}
})).listen(n.floorplan.scene.signalActiveLayerChanged, (function() {

e._clear(), e.selfDirty()
})).listen(n.signalViewActivated, (function() {

n.is2DViewActive() ? (e._dimensions.forEach((function(e) {

    return e.update()
})), e.show()) : e.hide()
})), S(t, "onActivate", this, 3)([])
}
}, {

key: "canDraw",
value: function() {

    var e = this.context.application;
    return !(e.is3DViewActive()  ||  e.floorplan.scene.activeLayer  ! ==   this.entity  ||  !this._selfDirty  ||  !this._visible  ||  this._invalid)  &&  (!(HSApp.View.SVG.Util.ModelToScreenFactor(this.context) < 12.5)  ||  (this._clear(), !1))
}
}, {

key: "draw",
value: function() {

    this.canDraw()  &&  (S(t, "draw", this, 3)([]), this._selfDirty = !1)
}
}, {

key: "onDraw",
value: function() {

    var e, n = this;
    this._clear();
    var i = this.context.application;
    if (i.appSettings.getViewItem("dimensionVisiable")) {

        var a = i.selectionManager.selected();
        if (!a.some((function(e) {

            return !(e instanceof p.HSCore.Model.Wall)
        }))) {

        var r = this._prepareHandle();
        if (r) {

            var o, s;
            if (1   == =  a.length  &&  (o = a[0]), appSettingsUtil.appSettings.dimensionType   == =  HSApp.App.DimensionTypeEnum.center) this._centerDimInfoHandle(r);
            else this._innerDimInfoHandle(r, (null   == =  (s = o)  ||  void 0   == =  s ? void 0 : s.id)  ||  "");
            var l = this._selectHandle(o, r);
            this._createDimensions(r.dimInfos, l, o);
            var u = _ / HSApp.View.SVG.Util.ModelToScreenFactor(this.context);
            this._dimensions.sort((function(e, t) {

                if (e.canFocus  &&  t.canFocus) {

                    var n = e.inputPosition,
                    i = t.inputPosition;
                    return n.y - i.y > u ? -1 : i.y - n.y > u ? 1 : n.x - i.x
                }
            return e.canFocus ? -1 : 1
        }));
    var c = null   == =  (e = this._dimKeyInfo.find((function(e) {

        return e.keys.some((function(e) {

            return n._geoDirtyKeys.includes(e)
        }))
})))  ||  void 0   == =  e ? void 0 : e.dimension;
c  &&  (c.focus(), this._tabDirty  &&  this._changeWalls(this._dimensions, c)), (this._tabDirty  ||  this._geoDirtyKeys.length)  &&  (this._haskeyDown = !0), S(t, "onDraw", this, 3)([])
}
}
}
}
}, {

key: "onDeactivate",
value: function() {

    this.unlistenAllEvents(), S(t, "onDeactivate", this, 3)([])
}
}, {

key: "onCleanup",
value: function() {

    var e;
    this._dimensionCache.forEach((function(e) {

        return e.dispose()
    })), null   == =  (e = this._horizontalItem)  ||  void 0   == =  e  ||  e.dispose(), this._radianDim.dispose(), S(t, "onCleanup", this, 3)([])
}
}, {

key: "setVisible",
value: function(e) {

    this._visible = e, e ? (this._dimensions.forEach((function(e) {

        return e.update()
    })), this.show()) : this.hide()
}
}, {

key: "setInvalid",
value: function(e) {

    [].concat((0, r.default)(this._dimensions), (0, r.default)(this._dimensionCache)).forEach((function(t) {

        return t.setInvalid(e)
    })), this._invalid = e
}
}, {

key: "hide",
value: function() {

    var e;
    this._dimensions.forEach((function(e) {

        return e.hide()
    })), null   == =  (e = this._horizontalItem)  ||  void 0   == =  e  ||  e.hide()
}
}, {

key: "show",
value: function() {

    var e;
    this._dimensions.forEach((function(e) {

        return e.show()
    })), null   == =  (e = this._horizontalItem)  ||  void 0   == =  e  ||  e.show()
}
}, {

key: "selfDirty",
value: function(e) {

    this._selfDirty = !0, this.dirty = !0, e  ||  (this._geoDirtyKeys.length = 0, this._tabDirty = !1)
}
}, {

key: "_clear",
value: function() {

    this._dimensions.forEach((function(e) {

        return e.hide()
    })), this._dimensions.length = 0, this._horizontalItem.hide(), this._dimWallIdMap.clear(), this._dimKeyInfo.length = 0, this._haskeyDown = !1
}
}, {

key: "_prepareHandle",
value: function() {

    var e = this.entity.walls,
    t = [],
    n = [],
    i = [];
    if (Object.values(e).forEach((function(e) {

        if (e.isArcWall()) {

            var a = (0, g.getArcDimensionLines)(e.positionCurve),
            r = a.length,
            o = a.height;
            t.push({

                curve: r,
                wallId: e.id,
                keys: [e.id + C.Length]
            }), t.push({

            curve: p.HSCore.Util.TgWall.makeByOffseted(o, k),
            wallId: e.id,
            keys: [e.id + C.Height]
        }), i.push(e)
} else n.push(e)
})), 0  ! ==   t.length  ||  0  ! ==   n.length) {

var a = [],
o = function(e) {

    return e.linkStructures.every((function(e) {

        return e instanceof p.HSCore.Model.Wall
    }))
},
s = function(e) {

    return e.linkStructures.every((function(e) {

        return !e.isArcWall()
    }))
};
return this.entity.forEachRoom((function(e) {

    var n = [],
    i = [];
    e.roomInfos.forEach((function(e) {

        var t = e.structureFaceInfos,
        a = t.outer,
        s = t.holes;
        n.push.apply(n, (0, r.default)(a.filter(o))), i.push.apply(i, (0, r.default)(s.flat().filter(o)))
    })), 2   == =  n.length  &&  (n.forEach((function(e) {

    var n = e.face.getMaster();
    if (n instanceof p.HSCore.Model.Wall  &&  n.isArcWall()) {

        var i = t.findIndex((function(e) {

            return e.keys.includes(n.id + C.Length)
        })); - 1  ! ==   i  &&  t.splice(i, 1)
}
})), n.length = 0), a.push.apply(a, (0, r.default)([].concat(n, i).filter(s)))
})), {

dimInfos: t,
lineWalls: n,
arcWalls: i,
roomFaces: a
}
}
}
}, {

key: "_centerDimInfoHandle",
value: function(e) {

    var t = this,
    n = e.dimInfos,
    i = e.roomFaces,
    r = e.lineWalls,
    o = function(e) {

        var n = [!0, !1].map((function(n) {

            return t._getEndPointOnMidMode(e, n)
        })),
    i = (0, a.default)(n, 2),
    r = i[0],
    o = i[1];
    return new f.Line2d(r, o)
};
i.forEach((function(e) {

    var t = e.linkStructures,
    i = e.curve,
    a = t[0];
    if (n.every((function(e) {

        return e.wallId  ! ==   a.id
    }))  &&  i) {

    var r = o(a),
    s = i.getDirection().isSameDirection(r.getDirection());
    n.push({

        curve: p.HSCore.Util.TgWall.makeByOffseted(s ? r.reversed() : r, -a.width / 2),
        wallId: a.id,
        keys: [a.id]
    })
}
})), r.forEach((function(e) {

var t = e.width,
i = e.roomInfos,
a = e.id;
i.length  ||  n.push({

    curve: p.HSCore.Util.TgWall.makeByOffseted(o(e), -t / 2),
    wallId: a,
    keys: [a]
})
}))
}
}, {

key: "_getEndPointOnMidMode",
value: function(e, t) {

    var n = t ? e.curve.getStartPt() : e.curve.getEndPt(),
    i = n;
    return (t ? this._wallJointManager.getWallFromJoints(e) : this._wallJointManager.getWallToJoints(e)).forEach((function(t) {

        return t.walls.forEach((function(a) {

            a  ! ==   e  &&  t.point  &&  t.point.distanceTo(n) > i.distanceTo(n)  &&  (i = t.point)
        }))
})), i
}
}, {

key: "_innerDimInfoHandle",
value: function(e, t) {

    var n = this,
    i = e.dimInfos,
    a = e.roomFaces,
    o = e.lineWalls,
    s = e.arcWalls,
    l = [],
    u = new Set;
    a.forEach((function(e) {

        var t = e.face,
        i = t.getMaster().id;
        n.getFaceCurves(t).forEach((function(e) {

            l.push({

                curve: e.curve.reversed(),
                wallId: i,
                keys: [e.id]
            }), u.add(t.id)
    }))
})), l = this._mergeDimensionInfos(l, t), l = this._filterSameDimensionInfos(l), i.push.apply(i, (0, r.default)(l));
var c = [],
d = [];
o.forEach((function(e) {

    if (e.roomInfos.length) {

        var t = function(t) {

            var n = [e.curve.getParamAt(t.getStartPt()), e.curve.getParamAt(t.getEndPt())];
            return {

                min: Math.min.apply(Math, n),
                max: Math.max.apply(Math, n)
            }
    },
i = e.faceList.filter((function(e) {

    return u.has(e.id)
})).map((function(e) {

return t(e.faceInfo.curve)
})),
a = [];
[e.leftFaces, e.rightFaces].forEach((function(r) {

    return Object.values(r).forEach((function(r) {

        r.getMaster()   == =  e  &&  n.getFaceCurves(r).forEach((function(n) {

            var r = n.curve,
            o = n.id,
            s = t(r);
            i.every((function(e) {

                return s.min  >=  e.max  ||  s.max  <=  e.min
            }))  &&  (c.push({

            curve: r.reversed(),
            wallId: e.id,
            keys: [o]
        }), a.push(r.getStartPt(), r.getEndPt()))
}))
}))
})), [e.frontFaces, e.backFaces].forEach((function(t) {

return Object.values(t).forEach((function(t) {

    t.getMaster()   == =  e  &&  n.getFaceCurves(t).forEach((function(t) {

        var n = t.curve,
        i = t.id;
        [n.getStartPt(), n.getEndPt()].some((function(e) {

            return a.some((function(t) {

                return e.equals(t)
            }))
    }))  &&  c.push({

    curve: n.reversed(),
    wallId: e.id,
    keys: [i]
})
}))
}))
}))
} else [e.leftFaces, e.rightFaces, e.frontFaces, e.backFaces].forEach((function(t) {

return Object.values(t).forEach((function(t) {

    d.push({

        face: t,
        wallId: e.id
    })
}))
}))
})), s.forEach((function(e) {

0   == =  e.roomInfos.length  &&  [e.frontFaces, e.backFaces].forEach((function(t) {

    return Object.values(t).forEach((function(t) {

        d.push({

            face: t,
            wallId: e.id
        })
}))
}))
})), d.forEach((function(e) {

n.getFaceCurves(e.face).forEach((function(t) {

    var n = t.curve,
    i = t.id;
    n.isLine2d()  &&  c.push({

        curve: n.reversed(),
        wallId: e.wallId,
        keys: [i]
    })
}))
})), c = this._mergeDimensionInfos(c, t), c = this._filterSameDimensionInfos(c), i.push.apply(i, (0, r.default)(c))
}
}, {

key: "_mergeDimensionInfos",
value: function(e, t) {

    var n = this;
    return e.forEach((function(i) {

        var o = [i.curve.getStartPt(), i.curve.getEndPt()],
        s = o[0],
        l = o[1],
        u = e.find((function(e) {

            var t = [e.curve.getStartPt(), e.curve.getEndPt()],
            n = t[0],
            a = t[1];
            return e  ! ==   i  &&  e.wallId.length  &&  [s, l].some((function(e) {

                return p.HSCore.Util.Math.isPointOnLineSegment(e, n, a)  &&  l.subtracted(s).isSameDirection(a.subtracted(n))
            }))
    }));
if (u) {

    if ([i.wallId, u.wallId].includes(t)) {

        var c = [i.wallId, u.wallId].map((function(e) {

            return n.entity.walls[e].curve
        })),
    d = (0, a.default)(c, 2),
    f = d[0],
    h = d[1];
    if (p.HSCore.Util.Math.isParallel(f.getStartPt(), f.getEndPt(), h.getStartPt(), h.getEndPt())) return;
    var g = i.wallId   == =  t ? f : h;
    p.HSCore.Util.Math.isParallel(g.getStartPt(), g.getEndPt(), s, l) ? u.wallId = t : u.wallId   == =  t  &&  (u.wallId = i.wallId)
} else i.curve.getLength() > u.curve.getLength()  &&  (u.wallId = i.wallId);
var y = [u.curve.getStartParam(), u.curve.getEndParam(), u.curve.getParamAt(s), u.curve.getParamAt(l)];
u.curve.setRange(Math.min.apply(Math, y), Math.max.apply(Math, y)), u.keys = [].concat((0, r.default)(i.keys), (0, r.default)(u.keys)), i.wallId = ""
}
})), e.filter((function(e) {

return ""  ! ==   e.wallId
}))
}
}, {

key: "_filterSameDimensionInfos",
value: function(e) {

    var t = this;
    return e.forEach((function(n) {

        var i = e.find((function(e) {

            var t = [n.curve.getStartPt(), n.curve.getEndPt(), e.curve.getStartPt(), e.curve.getEndPt()],
            i = t[0],
            a = t[1],
            r = t[2],
            o = t[3];
            return e  ! ==   n  &&  e.wallId   == =  n.wallId  &&  p.HSCore.Util.Math.nearlyEquals(e.curve.getLength(), n.curve.getLength())  &&  p.HSCore.Util.Math.isParallel(i, a, r, o)  &&  [r, o].map((function(e) {

                return n.curve.getProjectedPtBy(e)
            })).every((function(e) {

            return [i, a].some((function(t) {

                return t.equals(e)
            }))
    }))
}));
if (i) {

    var a = t.entity.walls[n.wallId];
    if (a  &&  a.curve instanceof f.Line2d) {

        var r = a.curve.getDirection();
        [r.x  >=  0 ? a.frontFaces : a.backFaces, r.y  >=  0 ? a.leftFaces : a.rightFaces].some((function(e) {

            return Object.values(e).some((function(e) {

                return n.keys.some((function(t) {

                    return t.split("_")[0]   == =  e.id
                }))
        }))
})) ? i.wallId = "" : n.wallId = ""
}
}
})), e.filter((function(e) {

return e.wallId.length
}))
}
}, {

key: "_selectHandle",
value: function(e, t) {

    var n = this,
    i = new Set;
    if (!e) return i;
    var o = [p.HSCore.Model.JointPointType.from, p.HSCore.Model.JointPointType.to].map((function(t) {

        return n._wallJointManager.getWallEndJoints(e, t)
    })),
s = (0, a.default)(o, 2),
l = s[0],
u = s[1];
if (e.isArcWall()) return i.add(e.id + C.Height), l.length  &&  u.length  ||  i.add(e.id + C.Length), i;
if (l.length  &&  u.length  ||  i.add(e.id), appSettingsUtil.appSettings.dimensionType   == =  HSApp.App.DimensionTypeEnum.center) return e.roomInfos.length  &&  t.lineWalls.forEach((function(t) {

    t  ! ==   e  &&  !p.HSCore.Util.Math.isParallel(e.from, e.to, t.from, t.to)  &&  e.path.some((function(e) {

        return t.path.some((function(t) {

            return f.MathAlg.Intersect.curve2ds(e, t).length > 0
        }))
}))  &&  i.add(t.id)
})), i;
var c = [e.leftFaces, e.rightFaces].map((function(t) {

    return Object.values(t).filter((function(e) {

        var t;
        return null   == =  (t = e.faceInfo)  ||  void 0   == =  t ? void 0 : t.curve
    })).sort((function(t, n) {

    var i = [t, n].map((function(t) {

        return e.curve.getParamAt(t.faceInfo.curve.getStartPt())
    })),
r = (0, a.default)(i, 2);
return r[0] - r[1]
}))
})),
d = (0, a.default)(c, 2),
h = d[0],
g = d[1];
if (e.roomInfos.length) {

    var y = [].concat((0, r.default)(h), (0, r.default)(g)).reduce((function(e, t) {

        var n, i = null   == =  (n = t.faceInfo)  ||  void 0   == =  n ? void 0 : n.curve;
        return i  &&  e.push(i.getStartPt(), i.getEndPt()), e
    }), []);
t.dimInfos.filter((function(t) {

    return t.wallId   == =  e.id
})).forEach((function(e) {

y.push(e.curve.getStartPt(), e.curve.getEndPt())
})), t.dimInfos.filter((function(t) {

return t.wallId  ! ==   e.id  &&  y.some((function(e) {

    return e.equals(t.curve.getStartPt())  ||  e.equals(t.curve.getEndPt())
}))
})).forEach((function(e) {

return e.keys.forEach((function(e) {

    return i.add(e)
}))
}))
}
var v = function(e, t) {

    var r = e.faceInfo.curve,
    o = n.getFaceCurves(e).sort((function(e, n) {

        var i = [e, n].map((function(e) {

            return r.getParamAt(e.curve.getStartPt())
        })),
    o = (0, a.default)(i, 2);
    return (o[0] - o[1]) * t
}))[0].id;
i.add(o)
};
return l.filter((function(e) {

    return e.type  ! ==   p.HSCore.Model.JointType.Tangent
})).length  ||  [h, g].forEach((function(e, t) {

e[0]  &&  v(e[0], t  ||  -1)
})), u.filter((function(e) {

return e.type  ! ==   p.HSCore.Model.JointType.Tangent
})).length  ||  [g, h].forEach((function(e, t) {

e[0]  &&  v(e[e.length - 1], t  ||  -1)
})), i
}
}, {

key: "_createDimensions",
value: function(e, t, n) {

    var i = this,
    a = e.length - this._dimensionCache.length;
    if (a > 0)
    for (var r = 0; r < a; r++) {

        var o = new h.Dimension(this.context, {

            type: h.InputBoxType.Number
        }, {

        offset: -k,
        offsetByScreen: !1
    });
this._dimensionCache.push(o)
}
var s = {

    type: h.InputBoxType.Number,
    editable: !0,
    onEnter: function(e, t, a) {

        i._repositeWall(e, a, n)
    },
onTab: function(e, t, a) {

    t ? (i._repositeWall(e, a, n), i._tabDirty = !0) : i._changeWalls(i._dimensions, a)
},
onKeyDown: function(e) {

    i._haskeyDown = !0
}
},
l = HSApp.View.SVG.Util.ModelToScreenFactor(this.context) < P ? M : 0;
if (e.forEach((function(e, n) {

    var a = e.curve,
    r = e.wallId,
    o = e.keys;
    if (!(a.getLength() < l)) {

        var u = i._dimensionCache[n],
        c = o.some((function(e) {

            return t.has(e)
        })) ? s : {

        type: h.InputBoxType.Number,
        editable: !1
    };
u.updateProps(c), u.path = a, u.show(), i._dimensions.push(u), i._dimWallIdMap.set(u, r), i._dimKeyInfo.push({

    dimension: u,
    keys: o
})
}
})), n  &&  !n.isArcWall()  &&  t.has(n.id)) {

var u = (0, g.getRadianArc)(n.positionCurve);
u  &&  (this._radianDim.path = u, this._radianDim.updateProps(s), this._radianDim.show(), this._dimensions.push(this._radianDim), this._horizontalItem.path = new f.Line2d(u.getCenter(), u.getStartPt()), this._horizontalItem.show())
}
}
}, {

key: "_repositeWall",
value: function(e, t, n) {

    var i;
    if (n) {

        this._geoDirtyKeys = (null   == =  (i = this._dimKeyInfo.find((function(e) {

            return e.dimension   == =  t
        })))  ||  void 0   == =  i ? void 0 : i.keys)  ||  [];
    var a = t.curve;
    t.inputBoxType   == =  h.InputBoxType.Angle ? this._changeWallAngel(n, e, a) : this._changeWallPosition(n, 1e3 * e / (0, g.getUnitParam)(), a, t), HSApp.App.getApp().userTrackLogger.push("walldimenison.change", {

        description: "在场景中设置尺寸线",
        group: HSFPConstants.LogGroupTypes.WallOperation,
        activeSection: HSFPConstants.LogGroupTypes.WallOperation,
        activeSectionName: "墙体操作",
        clicksRatio: {

            id: "walldimenison.change",
            name: "在场景中设置尺寸线"
        }
}, {
})
}
}
}, {

key: "_changeWalls",
value: function(e, t) {

    if (t) {

        var n = e.filter((function(e) {

            return e.canFocus
        })),
    i = n.findIndex((function(e) {

        return e   == =  t
    }));
if (-1  ! ==   i) {

    var a = i + 1  >=  n.length ? 0 : i + 1;
    n[i].blur(), n[a].focus()
}
}
}
}, {

key: "_changeWallPosition",
value: function(e, t, n, i) {

    var a = new f.Vector2(e.direction.clone().normalize()),
    r = n.getDirection(),
    o = t / 1e3 - n.getLength();
    if (e.isArcWall()) a.isParallel(r) ? this._moveWallPoint(e, o) : this._moveWallPoint(e, o, p.HSCore.Model.JointPointType.between);
    else {

        var s = HSApp.App.getApp().floorplan.getEntityById(this._dimWallIdMap.get(i));
        s   == =  e ? this._moveWallPoint(e, o) : p.HSCore.Util.TgWall.getTangentJoint(s, e) ? this._moveWallPoint(s, o) : this._moveWall(e, o, n)
    }
}
}, {

key: "_changeWallAngel",
value: function(e, t, n) {

    var i = this,
    a = function(e) {

        var t, n = i._wallJointManager.getWallEndJoints(e, p.HSCore.Model.JointPointType.from);
        return 0   == =  i._wallJointManager.getWallEndJoints(e, p.HSCore.Model.JointPointType.to).length ? t = p.HSCore.Model.JointPointType.to : 0   == =  n.length  &&  (t = p.HSCore.Model.JointPointType.from), t
    }(e),
r = n.getRange(),
o = n.clone().setRange(r.min, r.min + t * Math.PI / 180).getEndPt().subtracted(n.getEndPt());
a   == =  p.HSCore.Model.JointPointType.from  &&  o.reverse(), this._moveWallPointByOffset(e, o, a)
}
}, {

key: "_mergeWalls",
value: function(e, t, n) {

    var i = this;
    if (!e.isArcWall()  &&  t  ! ==   p.HSCore.Model.JointPointType.between  &&  this._wallJointManager.getWallEndJoint(e, t, {

        include: p.HSCore.Model.JointType.Tangent
    })) {

    for (var a, r = e.faceList.find((function(e) {

        return i._geoDirtyKeys.some((function(t) {

            return t.split("_")[0]   == =  e.id
        }))
})).faceInfo.curve, o = p.HSCore.Util.TgWall.getTangentWall(e, t), s = f.MathAlg.CalculateDistance.curve2dToCurve2d(r, o.leftCurve) < f.MathAlg.CalculateDistance.curve2dToCurve2d(r, o.rightCurve) ? Object.values(o.leftFaces) : Object.values(o.rightFaces), l = t   == =  p.HSCore.Model.JointPointType.from ? e.fromCurve : e.toCurve, u = 1 / 0, c = 0; c < s.length; c++) {

var d = s[c],
h = f.MathAlg.CalculateDistance.curve2dToCurve2d(d.faceInfo.curve, l);
f.MathUtil.isNearlySmallerOrEqual(h, u)  &&  (u = h, a = d)
}
var g = r.getLength(),
y = a.faceInfo.curve.getLength() + g,
v = g + n;
if (f.MathUtil.isNearlySmallerOrEqual(v, 0)  ||  f.MathUtil.isNearlyBiggerOrEqual(v, y, .001)) {

    var m = HSApp.App.getApp().transManager,
    S = m.createRequest(HSFPConstants.RequestType.MergeWall, [e, o]);
    return m.commit(S), !0
}
}
return !1
}
}, {

key: "_moveWallPoint",
value: function(e, t, n) {

    if ((n = n  ||  this._determineMovedPointType(e))  &&  !this._mergeWalls(e, n, t)) {

        var i = new f.Vector2(e.direction.clone().normalize());
        n   == =  p.HSCore.Model.JointPointType.from ? i.reverse() : n   == =  p.HSCore.Model.JointPointType.between  &&  (i = new f.Vector2(e.from.added(e.to).multiply(.5), e.middle).normalize()), i.multiply(t), this._moveWallPointByOffset(e, i, n)
    }
}
}, {

key: "_moveWallPointByOffset",
value: function(e, t, n) {

    var i = HSApp.App.getApp().cmdManager,
    a = i.createCommand(HSFPConstants.CommandType.MoveNGWallPoint, [{

            wall: e,
            pointType: n
        }]);
a.showGizmo = !1, i.execute(a), i.receive("gizmo.mousemove", {

    offset: t
}), i.receive("gizmo.mouseup", {

entity: void 0
}), i.complete(), HSApp.App.getApp().selectionManager.select(e)
}
}, {

key: "_moveWall",
value: function(e, t, n) {

    var i = n.getDirection();
    i.multiply(t);
    var r = [e.curve, n].map((function(e) {

        return e.clone()
    })),
o = (0, a.default)(r, 2),
s = o[0],
l = o[1];
s.setRangeInfinit(), l.setRangeInfinit();
var u = f.MathAlg.Intersect.curve2ds(s, l);
u[0]  &&  u[0].point  &&  n.getParamAt(n.getMidPt()) > n.getParamAt(u[0].point)  &&  i.reverse();
var c = new f.Vector2(e.middle),
d = c.added(i),
p = {

    entity: e,
    position: c
},
h = HSApp.App.getApp().cmdManager,
g = h.createCommand(HSFPConstants.CommandType.MoveNGWall, [e]);
g.showGizmo = !1, h.execute(g, p), h.receive("gizmo.mousedown", {

    position: c
}), h.receive("gizmo.mousemove", {

offset: i
}), h.receive("gizmo.mouseup", {

position: d
}), h.complete()
}
}, {

key: "_determineMovedPointType",
value: function(e) {

    var t, n = this._wallJointManager.getWallEndJoints(e, p.HSCore.Model.JointPointType.from, {

        exclude: p.HSCore.Model.JointType.Tangent
    }),
i = this._wallJointManager.getWallEndJoints(e, p.HSCore.Model.JointPointType.to, {

    exclude: p.HSCore.Model.JointType.Tangent
}),
a = this._wallJointManager.getWallEndJoints(e, p.HSCore.Model.JointPointType.from, {

    include: p.HSCore.Model.JointType.Tangent
});
return this._wallJointManager.getWallEndJoints(e, p.HSCore.Model.JointPointType.to, {

    include: p.HSCore.Model.JointType.Tangent
}).length > 0  &&  0   == =  i.length ? t = p.HSCore.Model.JointPointType.to : a.length > 0  &&  0   == =  n.length ? t = p.HSCore.Model.JointPointType.from : 0   == =  i.length ? t = p.HSCore.Model.JointPointType.to : 0   == =  n.length  &&  (t = p.HSCore.Model.JointPointType.from), t
}
}, {

key: "getFaceCurves",
value: function(e) {

    return e  &&  e.faceInfo instanceof p.HSCore.Geometry.StructureFaceInfo  &&  e.faceInfo.curves ? p.HSCore.Geometry.TgUtil.convert3dCurvesTo2dCurves(e.faceInfo.curves).map((function(t, n) {

        return {

            curve: t,
            id: "".concat(e.id, "_").concat(n)
        }
})) : []
}
}])
}(HSApp.View.SVG.Gizmo)
}
