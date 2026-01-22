/**
 * Module: ChangeCornerWindowMaterialRequest
 * Original ID: 400153
 * Exports: ShowHideCornerWindowChildRequest, ChangeWindowFrameWidthRequest, ChangeWindowFrameNumberRequest, ChangeMaterialTohostRequest, ChangeCornerWindowPocketWidthRequest, ChangeCornerWindowPocketThicknessRequest, ChangeCornerWindowPocketStyleRequest, ChangeCornerWindowPocketOuterWidthRequest, ChangeCornerWindowPocketOuterThicknessRequest, ChangeCornerWindowMaterialRotation, ChangeCornerWindowMaterialRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ShowHideCornerWindowChildRequest = t.ChangeWindowFrameWidthRequest = t.ChangeWindowFrameNumberRequest = t.ChangeMaterialTohostRequest = t.ChangeCornerWindowPocketWidthRequest = t.ChangeCornerWindowPocketThicknessRequest = t.ChangeCornerWindowPocketStyleRequest = t.ChangeCornerWindowPocketOuterWidthRequest = t.ChangeCornerWindowPocketOuterThicknessRequest = t.ChangeCornerWindowMaterialRotation = t.ChangeCornerWindowMaterialRequest = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(518193);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.ChangeCornerWindowMaterialRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t))._parametricmodels = e,
        a._cornerWindow = e[0].getUniqueParent(),
        a._savedMaterialDatas = [],
        a._materialMeta = n,
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this._materialMeta,
            t = (!e  ||  e.instanceOf  &&  e.instanceOf(HSConstants.ModelClass.NgMaterial) ? e : HSCore.Material.Material.create(e)).getMaterialData(),
            n = this;
            this._parametricmodels.forEach((function(e) {

                var a;
                a = e.instanceOf(HSConstants.ModelClass.NgParametricWindow) ? e.parameters.frame.materialData.clone() : e.parameters.materialData.clone(), HSCore.Material.Util.setMaterialData(a, t), n._changeMaterial(e, a)
            }))
    }
}, {

key: "onUndo",
value: function() {

    this._executeUndoRedo()
}
}, {

key: "onRedo",
value: function() {

    this._executeUndoRedo()
}
}, {

key: "_executeUndoRedo",
value: function() {

    var e = this._savedMaterialDatas.map((function(e) {

        return e  &&  e.clone()
    }));
this._savedMaterialDatas = [];
for (var t = 0; t < this._parametricmodels.length; t++) this._changeMaterial(this._parametricmodels[t], e[t])
}
}, {

key: "_changeMaterial",
value: function(e, t) {

    if (e.instanceOf(HSConstants.ModelClass.NgParametricWindow)) this._savedMaterialDatas.push(e.parameters.frame.materialData), e.parameters.frame.materialData = t;
    else if (e.instanceOf(HSConstants.ModelClass.NgParametricWall)  ||  e.instanceOf(HSConstants.ModelClass.NgParametricWindowCeiling)) {

        var n = e.parameters.innerMaterialData  &&  e.parameters.innerMaterialData;
        this._savedMaterialDatas.push(n), e.parameters.innerMaterialData = t
    } else if (e.instanceOf(HSConstants.ModelClass.NgParametricWindowHole)) {

    var a = e.parameters.sideMaterialData  &&  e.parameters.sideMaterialData;
    this._savedMaterialDatas.push(a), e.parameters.sideMaterialData = t, e.parameters.topMaterialData = t, this._cornerWindow.instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow)  &&  (e.parameters.bottomMaterialData = t)
} else this._savedMaterialDatas.push(e.parameters.materialData), e.parameters.materialData = t;
e.onParametersChanged(), e.dirtyMaterial(), e.getUniqueParent().dirtyMaterial()
}
}])
}(HSCore.Transaction.Request),
t.ChangeCornerWindowPocketStyleRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t))._parametricmodels = e,
        a._cornerWindow = e[0].getUniqueParent(),
        a._meta = n,
        a._savedProfileData = {
        },
    a
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this;
            this._parametricmodels.forEach((function(t) {

                e._changeStyle(t, e._meta)
            }))
    }
}, {

key: "onUndo",
value: function() {

    this._executeUndoRedo()
}
}, {

key: "onRedo",
value: function() {

    this._executeUndoRedo()
}
}, {

key: "_executeUndoRedo",
value: function() {

    var e = this;
    this._parametricmodels.forEach((function(t) {

        e._changeStyle(t, e._savedProfileData)
    }))
}
}, {

key: "_constructProfileData",
value: function(e) {

    return {

        seekId: e.seekId,
        normalTexture: e.normalTexture,
        profile: e.profile,
        profileSizeX: e.profileSizeX,
        profileSizeY: e.profileSizeY,
        thumbnail: e.thumbnail  ||  e.images[0]
    }
}
}, {

key: "_changeStyle",
value: function(e, t) {

    e.instanceOf(HSConstants.ModelClass.NgParametricWindowPocket)  &&  (this._savedProfileData = Object.assign({
    }, e.parameters.profileData), e.parameters.profileData = this._constructProfileData(t), e.onParametersChanged(), e.dirtyGeometry(), e.getUniqueParent().dirtyGeometry())
}
}])
}(HSCore.Transaction.Request),
t.ChangeCornerWindowMaterialRotation = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = d(this, t))._parametricmodels = e,
        n._cornerWindow = e[0].getUniqueParent(),
        n._savedRotation = 0,
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this;
            this._parametricmodels.forEach((function(t) {

                e._changeRotation(t)
            }))
    }
}, {

key: "onUndo",
value: function() {

    this._executeUndoRedo()
}
}, {

key: "onRedo",
value: function() {

    this._executeUndoRedo()
}
}, {

key: "_executeUndoRedo",
value: function() {

    var e = this;
    this._parametricmodels.forEach((function(t) {

        e._changeRotation(t)
    }))
}
}, {

key: "_changeRotation",
value: function(e) {

    e.instanceOf(HSConstants.ModelClass.NgParametricWindowPocket)  ||  e.instanceOf(HSConstants.ModelClass.NgParametricWindowSill) ? (this._savedRotation = e.parameters.materialData.rotation, e.parameters.materialData.rotation = (this._savedRotation + 45) % 360) : e.instanceOf(HSConstants.ModelClass.NgParametricWindow) ? (this._savedRotation = e.parameters.frame.materialData.rotation, e.parameters.frame.materialData.rotation = (this._savedRotation + 45) % 360) : e.instanceOf(HSConstants.ModelClass.NgParametricWindowHole) ? (this._savedRotation = e.parameters.sideMaterialData.rotation, e.parameters.sideMaterialData.rotation = (this._savedRotation + 45) % 360) : (e.instanceOf(HSConstants.ModelClass.NgParametricWindowCeiling)  ||  e.instanceOf(HSConstants.ModelClass.NgParametricWall))  &&  e.parameters.innerMaterialData  &&  (this._savedRotation = e.parameters.innerMaterialData.rotation, e.parameters.innerMaterialData.rotation = (this._savedRotation + 45) % 360), e.onParametersChanged(), e.dirtyGeometry(), e.getUniqueParent().dirtyGeometry()
}
}])
}(HSCore.Transaction.Request),
t.ShowHideCornerWindowChildRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t))._parametricModels = e,
        a._cornerWindow = e[0].getUniqueParent(),
        a._isHide = n,
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this;
            this._parametricModels.forEach((function(t) {

                t instanceof HSCore.Model.Parametrization.WindowPocket  &&  (e._isHide  ||  (t.side = t.getDefaultSide()), e._prePocketSide = t.side)
            })), this._showHideChild(this._isHide)
    }
}, {

key: "onUndo",
value: function() {

    this._recoverPocketSide(), this._showHideChild(!this._isHide)
}
}, {

key: "onRedo",
value: function() {

    this._recoverPocketSide(), this._showHideChild(this._isHide)
}
}, {

key: "_recoverPocketSide",
value: function() {

    var e = this;
    this._parametricModels.forEach((function(t) {

        if (t instanceof HSCore.Model.Parametrization.WindowPocket) {

            var n = e._prePocketSide;
            e._prePocketSide = t.side, t.side = n
        }
}))
}
}, {

key: "_showHideChild",
value: function(e) {

    var t = this;
    this._parametricModels.forEach((function(n) {

        n.instanceOf(HSConstants.ModelClass.NgParametricWindowSill) ? t._cornerWindow.__parameters.showSill = !e : n.instanceOf(HSConstants.ModelClass.NgParametricWindowPocket)  &&  (t._cornerWindow.__parameters.showPocket = !e), e ? n.setFlagOn(HSCore.Model.EntityFlagEnum.hidden) : n.setFlagOff(HSCore.Model.EntityFlagEnum.hidden), n.dirtyGeometry(), n.getUniqueParent().dirtyGeometry()
    })), this._cornerWindow.buildPartsInfo()
}
}])
}(HSCore.Transaction.Request),
t.ChangeWindowFrameNumberRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t))._windowFrames = e,
        a._frameNumber = n,
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            this._editWindowFrameNumber(this._frameNumber)
        }
}, {

key: "onUndo",
value: function() {

    this._editWindowFrameNumber(this._oldframeNumber)
}
}, {

key: "onRedo",
value: function() {

    this._editWindowFrameNumber(this._frameNumber)
}
}, {

key: "_editWindowFrameNumber",
value: function(e) {

    var t = this;
    this._windowFrames.forEach((function(n) {

        t._oldframeNumber = n.parameters.frame.frameNumber, n.parameters.frame.frameNumber = e, n.dirtyGeometry(), n.getUniqueParent().dirtyGeometry()
    }))
}
}])
}(HSCore.Transaction.Request),
t.ChangeWindowFrameWidthRequest = function(e) {

    function t(e, n, a) {

        var i;
        return (0, o.default)(this, t),
        (i = d(this, t))._windowFrames = e,
        i._width = n,
        i._oldWidth = a,
        i
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            this._editWindowFrameWidth(this._width)
        }
}, {

key: "onUndo",
value: function() {

    this._editWindowFrameWidth(this._oldWidth)
}
}, {

key: "onRedo",
value: function() {

    this._editWindowFrameWidth(this._width)
}
}, {

key: "_editWindowFrameWidth",
value: function(e) {

    this._windowFrames.forEach((function(t) {

        t.parameters.frame.width = e, t.dirtyGeometry(), t.getUniqueParent().dirtyGeometry()
    }))
}
}])
}(HSCore.Transaction.Request),
t.ChangeMaterialTohostRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t))._cornerWindow = e[0].getUniqueParent(),
        a._windowHoles = e,
        a._sameToHost = n,
        a._savedMaterialDatas = [],
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            this._changeSameToHost(this._sameToHost)
        }
}, {

key: "onUndo",
value: function() {

    this._executeUndoRedo(!this._sameToHost)
}
}, {

key: "onRedo",
value: function() {

    this._executeUndoRedo(this._sameToHost)
}
}, {

key: "_executeUndoRedo",
value: function(e) {

    var t = this._savedMaterialDatas.map((function(e) {

        return e  &&  e.clone()
    }));
this._savedMaterialDatas = [];
for (var n = 0; n < this._windowHoles.length; n++) {

    var a = this._windowHoles[n],
    o = t[n];
    if (a.instanceOf(HSConstants.ModelClass.NgParametricWall)  ||  a.instanceOf(HSConstants.ModelClass.NgParametricWindowCeiling)) {

        var i = a.parameters.innerMaterialData  &&  a.parameters.innerMaterialData.clone();
        this._savedMaterialDatas.push(i), a.parameters.innerMaterialData = o
    } else if (a.instanceOf(HSConstants.ModelClass.NgParametricWindowHole)) {

    var r = a.parameters.sideMaterialData  &&  a.parameters.sideMaterialData.clone();
    this._savedMaterialDatas.push(r), a.parameters.sideMaterialData = o, a.parameters.topMaterialData = o, this._cornerWindow.instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow)  &&  (a.parameters.bottomMaterialData = o)
}
a.onParametersChanged(), a.dirtyGeometry(), a.getUniqueParent().dirtyGeometry()
}
}
}, {

key: "_changeMaterial",
value: function(e, t, n) {

    if (e.instanceOf(HSConstants.ModelClass.NgParametricWall)  ||  e.instanceOf(HSConstants.ModelClass.NgParametricWindowCeiling)) {

        var a = e.parameters.innerMaterialData  &&  e.parameters.innerMaterialData.clone();
        this._savedMaterialDatas.push(a), t  &&  (e.parameters.innerMaterialData = n)
    } else if (e.instanceOf(HSConstants.ModelClass.NgParametricWindowHole)) {

    var o = e.parameters.sideMaterialData  &&  e.parameters.sideMaterialData.clone();
    this._savedMaterialDatas.push(o), t  &&  (e.parameters.sideMaterialData = n, e.parameters.topMaterialData = n, e.parameters.bottomMaterialData = n)
}
e.onParametersChanged(), e.dirtyMaterial(), e.getUniqueParent().dirtyMaterial()
}
}, {

key: "_changeSameToHost",
value: function(e) {

    var t = this,
    n = function(e) {

        var n = HSCore.Model.WallFaceType,
        a = e.getFaces(n.left),
        o = e.getFaces(n.right),
        i = c.HSApp.App.getApp().geometryManager.getWallInfo(e).outerWallSide   == =  n.left ? o : a,
        r = t._cornerWindow.getWindowHoles(),
        l = Object.values(e.openings).find((function(e) {

            return r.includes(e)
        }));
    return Object.values(i).find((function(e) {

        return HSCore.Util.Face.isHoleOnWallFace(e, l)
    }))
},
a = this._cornerWindow.getHost(),
o = this,
i = c.HSApp.App.getApp(),
r = n(a),
l = new THREE.Vector3(this._cornerWindow.x, this._cornerWindow.y, this._cornerWindow.z + this._cornerWindow.ZSize / 2);
this._getMaterialDataFromFaceMaterial(r, l).then((function(t) {

    if (o._cornerWindow.instanceOf(HSConstants.ModelClass.NgBayWindow)  ||  o._cornerWindow.instanceOf(HSConstants.ModelClass.NgPOrdinaryWindow)) o._windowHoles.forEach((function(n) {

        var a = n.parameters.materialData.clone();
        HSCore.Material.Util.setMaterialData(a, t), o._changeMaterial(n, e, a)
    }));
else {

    if (0   == =  o._windowHoles.length) return;
    var r = i.geometryManager.getWallInfo(a),
    l = n(r.next).material;
    o._windowHoles.forEach((function(n, a) {

        var i = n.parameters.materialData.clone();
        switch (!0) {

            case n.instanceOf(HSConstants.ModelClass.NgParametricWall):
            a % 2  ==  0 ? HSCore.Material.Util.setMaterialData(i, l) : HSCore.Material.Util.setMaterialData(i, t);
            break;
            case n.instanceOf(HSConstants.ModelClass.NgParametricWindowCeiling):
            HSCore.Material.Util.setMaterialData(i, t);
            break;
            case n.instanceOf(HSConstants.ModelClass.NgParametricWindowHole):
            a % 2  ==  0 ? HSCore.Material.Util.setMaterialData(i, l) : HSCore.Material.Util.setMaterialData(i, t)
        }
    o._changeMaterial(n, e, i)
}))
}
}))
}
}, {

key: "_getMaterialDataFromFaceMaterial",
value: function(e, t) {

    var a = e.material;
    if (a.mixpaint  &&  a.mixpaint.mixPave) {

        var o = HSCore.Doc.getDocManager().activeDocument.geometryManager.getFaceGeomInfo(e),
        i = o  &&  o.faceGeomPath,
        r = o  &&  o.matrixToLocal;
        if (i  &&  i.length > 3  &&  r) {

            var l = n.g.GeLib.VectorUtils.toTHREEVector3(t);
            l.applyMatrix4(r), 0   == =  l.x  &&  (l.x  +=  1e-4), 0   == =  l.y  &&  (l.y  +=  1e-4);
            var s = c.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getMaterialByPoint(a.mixpaint, l);
            return s  &&  s.materialData ? s.pattern ? c.HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.prepareBrickPattern(s.pattern).then((function(e) {

                if (!e) return Promise.resolve(HSCore.Material.Util.getSafeMaterialData(s.materialData));
                var t = HSCore.Util.Meta.createPaveMetaFromGeneratedMaterial(e),
                n = new HSCore.Material.MaterialData;
                return n.seekId = t.seekId, n
            })) : Promise.resolve(HSCore.Material.Util.getSafeMaterialData(s.materialData)) : Promise.resolve(HSCore.Material.Util.getSafeMaterialData(a))
    }
}
return Promise.resolve(HSCore.Material.Util.getSafeMaterialData(a))
}
}])
}(HSCore.Transaction.Request),
t.ChangeCornerWindowPocketWidthRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t))._parametricmodels = e,
        a._cornerWindow = e[0].getUniqueParent(),
        a._width = n,
        a._savedProfileX = n,
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this;
            this._parametricmodels.forEach((function(t) {

                e._changeWidth(t, e._width)
            }))
    }
}, {

key: "onUndo",
value: function() {

    this._executeUndoRedo()
}
}, {

key: "onRedo",
value: function() {

    this._executeUndoRedo()
}
}, {

key: "_executeUndoRedo",
value: function() {

    var e = this;
    this._parametricmodels.forEach((function(t) {

        e._changeWidth(t, e._savedProfileX)
    }))
}
}, {

key: "_changeWidth",
value: function(e, t) {

    e.instanceOf(HSConstants.ModelClass.NgParametricWindowPocket)  &&  (this._savedProfileX = e.parameters.profileData.profileSizeX, e.parameters.profileData.profileSizeX = t, e.onParametersChanged(), e.dirtyGeometry(), e.getUniqueParent().dirtyGeometry()), this._cornerWindow.buildPartsInfo()
}
}])
}(HSCore.Transaction.Request),
t.ChangeCornerWindowPocketThicknessRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t))._parametricmodels = e,
        a._cornerWindow = e[0].getUniqueParent(),
        a._thickness = n,
        a._savedProfileY = n,
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this;
            this._parametricmodels.forEach((function(t) {

                e._changeWidth(t, e._thickness)
            }))
    }
}, {

key: "onUndo",
value: function() {

    this._executeUndoRedo()
}
}, {

key: "onRedo",
value: function() {

    this._executeUndoRedo()
}
}, {

key: "_executeUndoRedo",
value: function() {

    var e = this;
    this._parametricmodels.forEach((function(t) {

        e._changeWidth(t, e._savedProfileY)
    }))
}
}, {

key: "_changeWidth",
value: function(e, t) {

    e.instanceOf(HSConstants.ModelClass.NgParametricWindowPocket)  &&  (this._savedProfileY = e.parameters.profileData.profileSizeY, e.parameters.profileData.profileSizeY = t, e.onParametersChanged(), e.dirtyGeometry(), e.getUniqueParent().dirtyGeometry()), this._cornerWindow.buildPartsInfo()
}
}])
}(HSCore.Transaction.Request),
t.ChangeCornerWindowPocketOuterWidthRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t))._parametricmodels = e,
        a._cornerWindow = e[0].getUniqueParent(),
        a._width = n,
        a._savedProfileX = n,
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this;
            this._parametricmodels.forEach((function(t) {

                e._changeWidth(t, e._width)
            }))
    }
}, {

key: "onUndo",
value: function() {

    this._executeUndoRedo()
}
}, {

key: "onRedo",
value: function() {

    this._executeUndoRedo()
}
}, {

key: "_executeUndoRedo",
value: function() {

    var e = this;
    this._parametricmodels.forEach((function(t) {

        e._changeWidth(t, e._savedProfileX)
    }))
}
}, {

key: "_changeWidth",
value: function(e, t) {

    e.instanceOf(HSConstants.ModelClass.NgParametricWindowPocket)  &&  (this._savedProfileX = e.parameters.outerMoldingSizeX, e.parameters.outerMoldingSizeX = t, e.onParametersChanged(), e.dirtyGeometry(), e.getUniqueParent().dirtyGeometry()), this._cornerWindow.buildPartsInfo()
}
}])
}(HSCore.Transaction.Request),
t.ChangeCornerWindowPocketOuterThicknessRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t))._parametricmodels = e,
        a._cornerWindow = e[0].getUniqueParent(),
        a._thickness = n,
        a._savedProfileY = n,
        a
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this;
            this._parametricmodels.forEach((function(t) {

                e._changeWidth(t, e._thickness)
            }))
    }
}, {

key: "onUndo",
value: function() {

    this._executeUndoRedo()
}
}, {

key: "onRedo",
value: function() {

    this._executeUndoRedo()
}
}, {

key: "_executeUndoRedo",
value: function() {

    var e = this;
    this._parametricmodels.forEach((function(t) {

        e._changeWidth(t, e._savedProfileY)
    }))
}
}, {

key: "_changeWidth",
value: function(e, t) {

    e.instanceOf(HSConstants.ModelClass.NgParametricWindowPocket)  &&  (this._savedProfileY = e.parameters.outerMoldingSizeY, e.parameters.outerMoldingSizeY = t, e.onParametersChanged(), e.dirtyGeometry(), e.getUniqueParent().dirtyGeometry()), this._cornerWindow.buildPartsInfo()
}
}])
}(HSCore.Transaction.Request)
}
