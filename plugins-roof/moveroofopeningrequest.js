/**
 * Module: MoveRoofOpeningRequest
 * Original ID: 127273
 * Exports: MoveRoofOpeningRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoveRoofOpeningRequest = void 0;
var r = a(n(420799)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(713688)),
c = a(n(690294)),
d = n(635589),
p = n(518193),
f = n(105693);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}

function v(e, t, n, a) {

    var r = (0, u.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
var m = log.logger(f.PerformanceLogCategory.Operation);
t.MoveRoofOpeningRequest = function(e) {

    function t(e, n, a, r) {

        var i;
        return (0, o.default)(this, t),
        (i = g(this, t))._opening = void 0,
        i._mouseStart = void 0,
        i._openingStart = void 0,
        i._replaceTarget = void 0,
        i.initScales = void 0,
        i._bottomMaterial = void 0,
        i._hostRoof = void 0,
        i._hostFaceTag = void 0,
        i._preStatus = void 0,
        i._preHost = void 0,
        i._opening = e,
        i._hostRoof = n,
        i._hostFaceTag = a,
        i._bottomMaterial = r,
        i.initScales = {

            XScale: Number.isFinite(e.XScale) ? e.XScale : 1,
            YScale: Number.isFinite(e.YScale) ? e.YScale : 1,
            ZScale: Number.isFinite(e.ZScale) ? e.ZScale : 1
        },
    i._preHost = e.getHost(),
    i._openingStart = {

        x: i._opening.x,
        y: i._opening.y,
        z: i._opening.z
    },
i
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onReceive",
        value: function(e, t) {

            var n = this;
            t.newHostRoof  &&  this._hostRoof  ! ==   t.newHostRoof  &&  (this._hostRoof = t.newHostRoof), t.newHostFaceTag  &&  this._hostFaceTag  ! ==   t.newHostFaceTag  &&  (this._hostFaceTag = t.newHostFaceTag);
            var a = null   == =  p.HSDevice  ||  void 0   == =  p.HSDevice ? void 0 : p.HSDevice.MouseEvents;
            if (e   == =  (null  ==  a ? void 0 : a.DragStart)) this._opening.getHost() instanceof d.HSCore.Model.NCustomizedParametricRoof  ||  d.HSCore.Util.Opening.setWindowSillOff(this._opening), this._opening.setRoofHost(this._hostRoof, this._hostFaceTag), this._mouseStart = this.getMousePos(t);
            else if (e   == =  (null  ==  a ? void 0 : a.Move)  ||  e   == =  (null  ==  a ? void 0 : a.DragMove)) {

                this._opening.getHost() instanceof d.HSCore.Model.NCustomizedParametricRoof  ||  d.HSCore.Util.Opening.setWindowSillOff(this._opening);
                var o = this.getMousePos(t);
                if (this._mouseStart  ||  (this._mouseStart = o), this._opening.getHost()   == =  this._hostRoof  &&  this._opening.getHostRoofFaceId()   == =  this._hostFaceTag  ||  this._opening.setRoofHost(this._hostRoof, this._hostFaceTag), this._opening instanceof d.HSCore.Model.Opening  &&  this._hostRoof) {

                    var i = this._hostRoof.getThickness(this._hostFaceTag) / 1e3;
                    this._opening.thickness  ! ==   i  &&  (this._opening.thickness = i)
                }
            var s = d.HSCore.Util.Layer.getEntityBaseHeight(this._hostRoof);
            if (this._opening.updateRotationAndPosOnRoof(this._hostRoof, this._hostFaceTag, {

                x: o.x,
                y: o.y,
                z: o.z - s
            }), !this._preStatus  ||  this._opening.host  &&  this._opening.host.id   == =  this._preStatus.hostId  ||  (this._preStatus.opening.forEach((function(e) {

            var t;
            null  ==  e  ||  null   == =  (t = e.viewObject)  ||  void 0   == =  t  ||  null   == =  (t = t.signalValidityChanged)  ||  void 0   == =  t  ||  t.dispatch(e.isInvalid)
        })), this._preStatus = void 0), (null  ==  t  ||  !t.ignoreValidate)  &&  this._opening.host) {

        var l = p.HSApp.App.getApp().getActive2DView();
        if (!this._preStatus  &&  l instanceof p.HSApp.View.Base.CanvasBase) {

            var u = d.HSCore.Util.Layer.getEntityLayer(this._opening);
            if (u) {

                var c = u.openings,
                f = u.parametricOpenings;
                this._preStatus = {

                    hostId: this._opening.host.id,
                    opening: [].concat((0, r.default)(Object.values(c)), (0, r.default)(Object.values(f))).filter((function(e) {

                        return e.host   == =  n._opening.host  &&  e  ! ==   n._opening
                    })).map((function(e) {

                    return {

                        viewObject: e,
                        isInvalid: l.displayList[e.id].isInValid
                    }
            }))
    }
}
}
this._validate()
}
} else if ("moveto"   == =  e) {

if (null  ==  t  ||  !t.position  ||  Array.isArray(null  ==  t ? void 0 : t.position)) return !0;
this._moveTo(t.position), null  !=  t  &&  t.ignoreValidate  ||  this._validate()
} else if ("resize"   == =  e) this._resize(t), null  !=  t  &&  t.ignoreValidate  ||  this._validate();
else if (e   == =  (null  ==  a ? void 0 : a.Click)  ||  e   == =  (null  ==  a ? void 0 : a.Down)  ||  e   == =  (null  ==  a ? void 0 : a.Up)) null  !=  t  &&  t.ignoreValidate  ||  this._validate(), null  !=  t  &&  t.entity  &&  (this._replaceTarget = t.entity, this._replaceTarget instanceof d.HSCore.Model.Opening  &&  (this._opening.x = this._replaceTarget.x, this._opening.y = this._replaceTarget.y, this._opening.z = this._replaceTarget.z, this._resize({

    x: this._replaceTarget.XSize,
    y: this._replaceTarget.YSize,
    z: this._replaceTarget.ZSize,
    archHeight: this._replaceTarget.archHeight
})));
else if ("assignto"   == =  e) {

    if (void 0   == =  (null  ==  t ? void 0 : t.host)) return !0;
    this._opening.assignTo(t.host)
}
return !0
}
}, {

key: "_validate",
value: function() {

    var e = this,
    t = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0];
    if (this._opening.host instanceof d.HSCore.Model.NCustomizedParametricRoof) {

        var n;
        null   == =  (n = this._opening.signalValidityChanged)  ||  void 0   == =  n  ||  n.dispatch(!1)
    } else {

    var a = p.HSApp.Util.Layer.calcOverlapObject(this._opening),
    o = p.HSApp.Util.Layer.calcOverWallObject(this._opening),
    i = p.HSApp.Util.Layer.patchOverlapObejct(new Map([].concat((0, r.default)(a), (0, r.default)(o)))),
    s = i.update,
    l = i.recover;
    s.forEach((function(n) {

        if (n instanceof d.HSCore.Model.Opening  ||  n instanceof d.HSCore.Model.ParametricOpening) {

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
})), l.forEach((function(e) {

var t;
(e instanceof d.HSCore.Model.Opening  ||  e instanceof d.HSCore.Model.ParametricOpening)  &&  (null   == =  (t = e.signalValidityChanged)  ||  void 0   == =  t  ||  t.dispatch(!1))
}))
}
}
}, {

key: "_resize",
value: function(e) {

    e  &&  this._opening.resize(e.x  ||  this._opening.XSize, e.y  ||  this._opening.YSize, e.z  ||  this._opening.ZSize, e.archHeight)
}
}, {

key: "getMousePos",
value: function(e) {

    if (e.pointOnRoofFace) return e.pointOnRoofFace;
    if ("3d"   == =  e.viewType  &&  e.position) return e.position instanceof Array ? {

        x: e.position[0],
        y: e.position[1],
        z: e.position[2]
    } : e.position;
var t = e.event,
n = p.HSApp.App.getApp().activeView.context,
a = p.HSApp.View.SVG.Util.ScreenPointToModel([t.screenX, t.screenY], n);
return {

    x: a[0],
    y: a[1],
    z: a[2]
}
}
}, {

key: "_moveTo",
value: function(e) {

    var t = this._opening;
    void 0  ! ==   e.x  &&  (t.x = e.x), void 0  ! ==   e.y  &&  (t.y = e.y), void 0  ! ==   e.z  &&  (t.z = e.z)
}
}, {

key: "onCommit",
value: function() {

    var e, n;
    if (m.time(f.PerformanceOperationTypes.OpeningChangeBuild), (this._opening instanceof d.HSCore.Model.Opening  ||  this._opening instanceof d.HSCore.Model.ParametricOpening)  &&  (this._opening.build(), (this._opening instanceof d.HSCore.Model.Opening  ||  this._opening instanceof d.HSCore.Model.ParametricDoor)  &&  this._bottomMaterial  &&  (this._opening.bottomFaceMaterial = this._bottomMaterial.clone(), this._opening.getBottomFaces().forEach((function(e) {

        d.HSCore.Util.Paints.updateFaceMixpaint(e)
    }))), this._validate(!0)), (this._replaceTarget instanceof d.HSCore.Model.Opening  ||  this._replaceTarget instanceof d.HSCore.Model.ParametricOpening)  &&  this._replaceTarget.build(), this._opening instanceof d.HSCore.Model.Opening  &&  this._opening.getPocket()) {

    var a = this._opening.getPocket();
    a.side = a.getDefaultSide(), a.dirtyGeometry()
}
this._opening.dirty();
var r = this._hostRoof.getUniqueParent();
r instanceof d.HSCore.Model.Layer  &&  r.roomBuilder.build(), this._dirtyHostRoof(), v(t, "onCommit", this, 3)([]), null   == =  (e = p.HSApp.App.getApp().signalPropertyBarRefresh)  ||  void 0   == =  e  ||  e.dispatch(), null   == =  (n = p.HSApp.App.getApp().signalContextualtoolRefresh)  ||  void 0   == =  n  ||  n.dispatch(), m.timeEnd(f.PerformanceOperationTypes.OpeningChangeBuild, !0)
}
}, {

key: "onUndo",
value: function() {

    v(t, "onUndo", this, 3)([]), this._dirtyHostRoof()
}
}, {

key: "onRedo",
value: function() {

    v(t, "onRedo", this, 3)([]), this._dirtyHostRoof()
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "_dirtyHostRoof",
value: function() {

    this._hostRoof  &&  (this._hostRoof.dirtyClipGeometry(), this._hostRoof.refreshFaceMaterial()), this._preHost instanceof d.HSCore.Model.NCustomizedParametricRoof  &&  this._preHost  ! ==   this._hostRoof  &&  (this._preHost.dirtyClipGeometry(), this._preHost.refreshFaceMaterial())
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
