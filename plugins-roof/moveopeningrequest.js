/**
 * Module: MoveOpeningRequest
 * Original ID: 169399
 * Exports: MoveOpeningRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoveOpeningRequest = void 0;
var r = a(n(420799)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(713688)),
c = a(n(690294)),
d = n(635589),
p = n(518193),
f = n(368462),
g = n(105693),
h = n(333824);

function v(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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

function y(e, t, n, a) {

    var r = (0, u.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
var S = log.logger(g.PerformanceLogCategory.Operation);
t.MoveOpeningRequest = function(e) {

    function t(e) {

        var n,
        a = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
        r = arguments.length > 2 ? arguments[2] : void 0,
        i = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3],
        s = arguments.length > 4  &&  void 0  ! ==   arguments[4]  &&  arguments[4];
        (0, o.default)(this, t),
        (n = v(this, t))._opening = void 0,
        n._mouseStart = void 0,
        n._openingStart = void 0,
        n._dirtyFloors = new Set,
        n._replaceTarget = void 0,
        n.snapHelper = void 0,
        n.initScales = void 0,
        n._followMouse = void 0,
        n._bottomMaterial = void 0,
        n._isPlaceOpening = void 0,
        n._slabOpeningOldInfo = void 0,
        n._preStatus = void 0,
        n._prevParentLayer = void 0,
        n._preRoofHost = void 0,
        n._opening = e,
        n._prevParentLayer = e.getUniqueParent(),
        n._followMouse = a,
        n._bottomMaterial = r,
        n._isPlaceOpening = s,
        n.initScales = {

            XScale: e.XScale,
            YScale: e.YScale,
            ZScale: e.ZScale
        },
    (n._opening instanceof d.HSCore.Model.Opening  ||  n._opening instanceof d.HSCore.Model.ParametricDoor  ||  n._opening instanceof d.HSCore.Model.DOpening)  &&  n._opening.getRefreshFloors().forEach((function(e) {

        return n._dirtyFloors.add(e)
    })),
n._openingStart = {

    x: n._opening.x,
    y: n._opening.y
},
n._mouseStart = n._openingStart;
var l = n._opening.getUniqueParent();
if (n._opening instanceof d.HSCore.Model.Hole  &&  d.HSCore.Util.Content.isSlabOpening(n._opening)  &&  p.HSApp.App.getApp().activeView.is2DView()) {

    var u = {

        layer: l,
        snapMaster: n._opening
    };
n.snapHelper = new f.HoleSnapHelper(u)
} else n.snapHelper = new d.HSCore.Util.OpeningSnapHelper(e, void 0, i);
return d.HSCore.Util.Content.isSlabOpening(n._opening)  &&  n._opening.host  &&  (n._slabOpeningOldInfo = {

    slab: n._opening.host,
    layer: n._opening.getUniqueParent()
}),
n
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onReceive",
        value: function(e, t) {

            var n = this,
            a = null   == =  p.HSDevice  ||  void 0   == =  p.HSDevice ? void 0 : p.HSDevice.MouseEvents,
            o = this._opening.getHost();
            if (o instanceof d.HSCore.Model.NCustomizedParametricRoof  &&  (this._preRoofHost = o, this._opening.XRotation = 0, this._opening.YRotation = 0, this._opening.ZRotation = 0, this._opening.z = h.OpeningUtil.getDefaultHeight(this._opening), this._opening instanceof d.HSCore.Model.DOpening  ||  this._opening.setHostRoofFaceId(void 0)), e   == =  (null  ==  a ? void 0 : a.DragStart)) this._mouseStart = this.getMousePos(t);
            else if (e   == =  (null  ==  a ? void 0 : a.Move)  ||  e   == =  (null  ==  a ? void 0 : a.DragMove)) {

                this.restoreScale();
                var i, s, l = this.getMousePos(t);
                if (!l) return;
                if (this._mouseStart  ||  (this._mouseStart = l), this._followMouse ? (i = l.x, s = l.y) : (i = this._openingStart.x + l.x - this._mouseStart.x, s = this._openingStart.y + l.y - this._mouseStart.y), this._opening.x = i, this._opening.y = s, this.snapHelper instanceof d.HSCore.Util.OpeningSnapHelper) this.snapHelper.snapToWall(t.pickedLayer);
                else if (this.snapHelper instanceof f.HoleSnapHelper) {

                    var u = this.snapHelper.doSnap();
                    if (u) {

                        var c = u.dx ? u.dx : 0,
                        g = u.dy ? u.dy : 0;
                        this._opening.x  +=  c, this._opening.y  +=  g, u.center  &&  u.drotation  &&  (this._opening.rotateAround(u.center, u.drotation), this._openingStart = {

                            x: this._opening.x,
                            y: this._opening.y
                        }, this._mouseStart = l)
                }
            this.snapHelper.reClacLayer()
        }
    if (this._opening instanceof d.HSCore.Model.Opening  &&  d.HSCore.Util.Content.isSlabOpening(this._opening)) {

        var v = void 0;
        "3d"   == =  t.viewType  &&  (v = this._opening.host), d.HSCore.Util.Opening.refreshSlabOpeningHost(this._opening, v)
    }
if (this._opening instanceof d.HSCore.Model.Opening  &&  d.HSCore.Util.Opening.resizeContent(this._opening), !this._preStatus  ||  this._opening.host  &&  this._opening.host.id   == =  this._preStatus.hostId  ||  (this._preStatus.opening.forEach((function(e) {

    var t;
    null  ==  e  ||  null   == =  (t = e.viewObject)  ||  void 0   == =  t  ||  null   == =  (t = t.signalValidityChanged)  ||  void 0   == =  t  ||  t.dispatch(e.isInvalid)
})), this._preStatus = void 0), (null  ==  t  ||  !t.ignoreValidate)  &&  this._opening.host) {

var m = p.HSApp.App.getApp().getActive2DView();
if (!this._preStatus  &&  m instanceof p.HSApp.View.Base.CanvasBase) {

    var y = d.HSCore.Util.Layer.getEntityLayer(this._opening);
    if (y) {

        var S = y.openings,
        b = y.parametricOpenings;
        this._preStatus = {

            hostId: this._opening.host.id,
            opening: [].concat((0, r.default)(Object.values(S)), (0, r.default)(Object.values(b))).filter((function(e) {

                return e.host   == =  n._opening.host  &&  e  ! ==   n._opening
            })).map((function(e) {

            return {

                viewObject: e,
                isInvalid: m.displayList[e.id].isInValid
            }
    }))
}
}
}
this._validate()
}
} else if ("moveto"   == =  e) {

if (null  ==  t  ||  !t.position  ||  Array.isArray(null  ==  t ? void 0 : t.position)) return !0;
this._moveTo(t.position, t.snap), null  !=  t  &&  t.ignoreValidate  ||  this._validate()
} else if ("resize"   == =  e) this._opening instanceof d.HSCore.Model.DOpening ? this._dealDOpeningResize(t) : (this._resize(t), null  !=  t  &&  t.ignoreValidate  ||  this._validate());
else if (e   == =  (null  ==  a ? void 0 : a.Click)  ||  e   == =  (null  ==  a ? void 0 : a.Down)  ||  e   == =  (null  ==  a ? void 0 : a.Up)) null  !=  t  &&  t.ignoreValidate  ||  this._validate(), null  !=  t  &&  t.entity  &&  (this._replaceTarget = t.entity, this._replaceTarget instanceof d.HSCore.Model.Opening  &&  (this._opening.x = this._replaceTarget.x, this._opening.y = this._replaceTarget.y, this._opening.z = this._replaceTarget.z, this._resize({

    x: this._replaceTarget.XSize,
    y: this._replaceTarget.YSize,
    z: this._replaceTarget.ZSize,
    archHeight: this._replaceTarget.archHeight
}))), this._isPlaceOpening  &&  this._placeArcParametricopening(t);
else if ("rotate"   == =  e) {

    if (void 0   == =  (null  ==  t ? void 0 : t.rotation)) return !0;
    this._opening.rotation = t.rotation
} else if ("assignto"   == =  e) {

if (void 0   == =  (null  ==  t ? void 0 : t.host)) return !0;
this._opening.assignTo(t.host)
}
return !0
}
}, {

key: "_dealDOpeningResize",
value: function(e) {

    var t = this._opening;
    if (t instanceof d.HSCore.Model.DOpening) {

        var n, a = {

            size: {

                x: e.x,
                y: e.y,
                z: e.z
            },
        position: {

            x: void 0   == =  e.posx ? t.x : e.posx,
            y: void 0   == =  e.posy ? t.y : e.posy,
            z: void 0   == =  e.posz ? t.z : e.posz
        }
},
r = t.getProxyObject().prepareUndoData(t);
this.proxyUndoRedoObjs.add(r), p.HSApp.App.getApp().cmdManager.freezeProcess(), null   == =  (n = t.getProxyObject())  ||  void 0   == =  n  ||  n.resizeContent(t, a).then((function() {

    r.prepareRedo(), p.HSApp.App.getApp().cmdManager.unfreezeProcess(), e.callback  &&  e.callback()
}))
}
}
}, {

key: "_placeArcParametricopening",
value: function(e) {

    var t = this._opening.getHost();
    if (this._opening instanceof d.HSCore.Model.ParametricOpening  &&  t instanceof d.HSCore.Model.Wall  &&  "A"   == =  this._opening.getWallType()  &&  t.isArcWall()) {

        var n, a, r = "left"   == =  (null   == =  (n = t.wallInfo)  ||  void 0   == =  n ? void 0 : n.outerWallSide) ? "right" : "left",
        o = Object.values(t.faces[r]),
        i = this._opening.getPropertiesNode(d.HSConstants.ParametricDoorWindowSystemVariablesName.CurvedBayWindowWidth);
        if (o  &&  0   == =  o.length) return !0;
        var s = null   == =  (a = o[0].faceInfo)  ||  void 0   == =  a ? void 0 : a.curve;
        if (!s) return !0;
        var l = s.getStartPt().distanceTo(s.getEndPt());
        i  &&  i.onEnter  &&  i.onEnter(i, 1e3 * l);
        var u = s.getMidPt();
        this._opening.x = u.x, this._opening.y = u.y, this.snapHelper instanceof d.HSCore.Util.OpeningSnapHelper  &&  this.snapHelper.snapToWall(e.pickedLayer)
    }
return !0
}
}, {

key: "_validate",
value: function() {

    var e = this,
    t = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0],
    n = p.HSApp.Util.Layer.calcOverlapObject(this._opening),
    a = p.HSApp.Util.Layer.calcOverWallObject(this._opening),
    o = p.HSApp.Util.Layer.patchOverlapObejct(new Map([].concat((0, r.default)(n), (0, r.default)(a)))),
    i = o.update,
    s = o.recover;
    return i.forEach((function(n) {

        if (n instanceof d.HSCore.Model.Opening  ||  n instanceof d.HSCore.Model.ParametricOpening  ||  n instanceof d.HSCore.Model.DOpening) {

            var a, r;
            null   == =  (a = n.signalValidityChanged)  ||  void 0   == =  a  ||  a.dispatch(!0);
            var o = (null   == =  (r = p.HSApp.App.getApp().cmdManager.current)  ||  void 0   == =  r ? void 0 : r.type)   == =  HSFPConstants.CommandType.PlaceProduct  &&  e._opening instanceof d.HSCore.Model.Door;
            if (t  &&  !o  &&  e._opening  ! ==   n) {

                var i = ResourceManager.getString("plugin_parametricopening_opening_valid").replace("%name", n.metadata.name);
                LiveHint.show(i, 3e3, (function() {

                    LiveHint.hide()
                }), {

                canclose: !0
            })
    }
}
})), s.forEach((function(e) {

var t;
(e instanceof d.HSCore.Model.Opening  ||  e instanceof d.HSCore.Model.ParametricOpening  ||  e instanceof d.HSCore.Model.DOpening)  &&  (null   == =  (t = e.signalValidityChanged)  ||  void 0   == =  t  ||  t.dispatch(!1))
})), {

update: i,
recover: s
}
}
}, {

key: "restoreScale",
value: function() {

    this._opening.XScale  ! ==   this.initScales.XScale  &&  (this._opening.XScale = this.initScales.XScale), this._opening.YScale  ! ==   this.initScales.YScale  &&  (this._opening.YScale = this.initScales.YScale), this._opening.ZScale  ! ==   this.initScales.ZScale  &&  (this._opening.ZScale = this.initScales.ZScale)
}
}, {

key: "_resize",
value: function(e) {

    e  &&  this._opening.resize(e.x  ||  this._opening.XSize, e.y  ||  this._opening.YSize, e.z  ||  this._opening.ZSize, e.archHeight)
}
}, {

key: "getMousePos",
value: function(e) {

    if ("3d"   == =  e.viewType) {

        var t = e.pickResults.find((function(e) {

            return e.viewObject.entity instanceof d.HSCore.Model.Wall  ||  e.viewObject.entity instanceof d.HSCore.Model.Slab
        }));
    return t ? {

        x: t.point.x,
        y: -t.point.z
    } : e.position ? {

    x: e.position[0],
    y: e.position[1]
} : e.groundPos
}
if (e.position) return {

    x: e.position[0],
    y: e.position[1]
};
this._followMouse = !0;
var n = e.event,
a = p.HSApp.App.getApp().activeView.context,
r = p.HSApp.View.SVG.Util.ScreenPointToModel([n.screenX, n.screenY], a);
return {

    x: r[0],
    y: r[1]
}
}
}, {

key: "_moveTo",
value: function(e, t) {

    var n = this._opening;
    void 0  ! ==   e.x  &&  (n.x = e.x), void 0  ! ==   e.y  &&  (n.y = e.y), void 0  ! ==   e.z  &&  (n.z = e.z), t  &&  this.snapHelper instanceof d.HSCore.Util.OpeningSnapHelper  &&  this.snapHelper.snapToWall()
}
}, {

key: "cleanUp",
value: function() {
}
}, {

key: "onCommit",
value: function() {

    var e, n = this;
    if (S.time(g.PerformanceOperationTypes.OpeningChangeBuild), this._opening instanceof d.HSCore.Model.Opening  ||  this._opening instanceof d.HSCore.Model.ParametricOpening  ||  this._opening instanceof d.HSCore.Model.DOpening) {

        var a, r;
        if (this._opening instanceof d.HSCore.Model.Opening)(null   == =  (r = this._slabOpeningOldInfo)  ||  void 0   == =  r ? void 0 : r.layer)  ! ==   this._opening.getUniqueParent()  &&  (a = this._slabOpeningOldInfo);
        this._opening.build(a), this._prevParentLayer  ! ==   this._opening.getUniqueParent()  &&  this._prevParentLayer.holeBuilder.buildHole(this._opening.id), (this._opening instanceof d.HSCore.Model.Opening  ||  this._opening instanceof d.HSCore.Model.ParametricDoor  ||  this._opening instanceof d.HSCore.Model.DOpening)  &&  (this._opening.getRefreshFloors(Array.from(this._dirtyFloors)).forEach((function(e) {

            return n._dirtyFloors.add(e)
        })), this._bottomMaterial  &&  (this._opening.bottomFaceMaterial = this._bottomMaterial.clone(), this._opening.getBottomFaces().forEach((function(e) {

        d.HSCore.Util.Paints.updateFaceMixpaint(e)
    })))), this._validate(!0)
}
if ((this._replaceTarget instanceof d.HSCore.Model.Opening  ||  this._replaceTarget instanceof d.HSCore.Model.ParametricOpening)  &&  (this._replaceTarget.build(), (this._replaceTarget instanceof d.HSCore.Model.Opening  ||  this._replaceTarget instanceof d.HSCore.Model.ParametricDoor)  &&  this._replaceTarget.getRefreshFloors(Array.from(this._dirtyFloors)).forEach((function(e) {

    return n._dirtyFloors.add(e)
}))), this._opening instanceof d.HSCore.Model.Opening  &&  this._opening.getPocket()) {

var o = this._opening.getPocket();
o.side = o.getDefaultSide(), o.dirtyGeometry(), this._opening.dirty()
}
this._opening.getHost() instanceof d.HSCore.Model.Wall  &&  (this._opening instanceof d.HSCore.Model.Opening  ||  this._opening instanceof d.HSCore.Model.ParametricOpening  ||  this._opening instanceof d.HSCore.Model.DOpening)  &&  this._opening.linkFaces.forEach((function(e) {

    return d.HSCore.Util.Molding.reAddFaceMolding(e)
})), this._preRoofHost  &&  this._preRoofHost.dirtyClipGeometry(), this._dirtyFloors.forEach((function(e) {

return e.dirtyGeometry()
})), null   == =  (e = p.HSApp.App.getApp().signalPropertyBarRefresh)  ||  void 0   == =  e  ||  e.dispatch(), y(t, "onCommit", this, 3)([]), S.timeEnd(g.PerformanceOperationTypes.OpeningChangeBuild, !0)
}
}, {

key: "onUndo",
value: function() {

    y(t, "onUndo", this, 3)([]), this._dirtyFloors.forEach((function(e) {

        return e.dirtyGeometry()
    }))
}
}, {

key: "onRedo",
value: function() {

    y(t, "onRedo", this, 3)([]), this._dirtyFloors.forEach((function(e) {

        return e.dirtyGeometry()
    }))
}
}, {

key: "hideAllSnapAuxilaries",
value: function() {

    this.snapHelper instanceof f.HoleSnapHelper  &&  this.snapHelper.hideAuxiliaries()
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
