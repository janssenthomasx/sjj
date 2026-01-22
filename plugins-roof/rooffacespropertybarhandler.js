/**
 * Module: RoofFacesPropertyBarHandler
 * Original ID: 748092
 * Exports: RoofFacesPropertyBarHandler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoofFacesPropertyBarHandler = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(635589),
s = a(n(966036));
t.RoofFacesPropertyBarHandler = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this.lockTextureScale = void 0, this.hasFaceMaterial = void 0, this._mixPaintPluginHelper = void 0, this._pluginHandler = void 0, this._faceMaterialMap = new Map, this._defaultMaterialMap = new Map, this._roofId = void 0, this.lockTextureScale = !1, this.hasFaceMaterial = !1, this._mixPaintPluginHelper = HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper
    }), [{

        key: "pluginHandler",
        get: function() {

            if (!this._pluginHandler) {

                var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ParametricRoof);
                this._pluginHandler = e.handler
            }
        return this._pluginHandler
    }
}, {

key: "clearData",
value: function() {

    this._roofId = "", this._faceMaterialMap.clear(), this._defaultMaterialMap.clear()
}
}, {

key: "getStylePropertyBarItems",
value: function(e) {

    var t = this;
    this._roofId  ! ==   e.id  &&  (this._roofId = e.id, this._faceMaterialMap.clear(), this._defaultMaterialMap.clear(), e.faceMaterials.forEach((function(e, n) {

        t._faceMaterialMap.set(n, e.clone())
    })), e.defaultmaterialmap.forEach((function(e, n) {

    var a = {

        material: e.material.clone(),
        name: e.name,
        sketchComId: e.sketchComId,
        tag: e.tag
    };
t._defaultMaterialMap.set(n, a)
})));
var n = e.getPartFaceIds(),
a = [];
n.top.length > 0  &&  a.push(this._getFacesStylePropertyProps(e, n.top, ResourceManager.getString("material_topface"))), n.bottom.length > 0  &&  a.push(this._getFacesStylePropertyProps(e, n.bottom, ResourceManager.getString("material_bottomface"))), n.side.length > 0  &&  a.push(this._getFacesStylePropertyProps(e, n.side, ResourceManager.getString("material_sideface")));
var r = {

    entity: e,
    getEntityFaceMaterial: s.default.getEntityFaceMaterial,
    groupFacesStyleParams: a
};
return this._mixPaintPluginHelper.getEntityMultiFaceMaterialPropertyBarItems(r)
}
}, {

key: "_getFacesStylePropertyProps",
value: function(e, t, n) {

    var a = this;
    if (0  ! ==   t.length) {

        var r = [],
        o = [];
        t.forEach((function(t) {

            var n = s.default.getEntityFaceMaterial(e, t);
            i.HSCore.Util.PaintMaterial.isMixPaintMaterial(n) ? r.push(t) : o.push(t)
        }));
    var l = this,
    u = HSApp.App.getApp(),
    c = u.transManager,
    d = function(t) {

        var n = [],
        a = c.startSession();
        if (r.length > 0) {

            var i = c.createRequest(HSFPConstants.RequestType.EditNCustomizedFacesMaterialRTS, [e, r, t]);
            n.push(i)
        }
    if (o.length > 0) {

        var d = {
        };
    d = t;
    var p = s.default.getEntityFaceMaterial(e, o[0]);
    if (void 0  ! ==   t.scaleX  ||  void 0  ! ==   t.scaleY) {

        var f = (new HSPaveSDK.Material).setFrom({

            scaleX: p.tileSize_x / p.initTileSize_x,
            scaleY: p.tileSize_y / p.initTileSize_y
        });
    void 0  ! ==   t.scaleX ? HSPaveSDK.MaterialApi.editScale(f, {

        lockRatio: l.lockTextureScale,
        scaleX: t.scaleX
    }) : HSPaveSDK.MaterialApi.editScale(f, {

    lockRatio: l.lockTextureScale,
    scaleY: t.scaleY
}), d = {

tileSize_x: p.initTileSize_x * f.scaleX,
tileSize_y: p.initTileSize_y * f.scaleY
}
}
t.resetScale  &&  (d = {

    tileSize_x: p.initTileSize_x,
    tileSize_y: p.initTileSize_y
}), t.resetPosition  &&  (d = {

rotation: 0,
offsetX: 0,
offsetY: 0
}), t.reset  &&  (d = {

rotation: 0,
offsetX: 0,
offsetY: 0,
tileSize_x: p.initTileSize_x,
tileSize_y: p.initTileSize_y
});
var g = l._mixPaintPluginHelper.getEntityMaterialUpdateData(e, o, d),
h = c.createRequest(HSFPConstants.RequestType.ApplyNCustomizedModelMaterial, [e, g]);
n.push(h)
}
var v = c.createRequest(HSConstants.RequestType.Composite, [n]);
c.commit(v), a.commit(), u.signalPropertyBarRefresh.dispatch()
};
return {

    faceIds: t,
    groupName: n,
    showRotationBtn: !0,
    showEditBtn: !0,
    onReplaceClick: function() {

        l.pluginHandler.openReplacePanel(t, e)
    },
materialRTSParam: {

    lockTextureScale: l.lockTextureScale,
    onScaleXChanged: function(e) {

        d({

            scaleX: e.detail.value
        })
},
onScaleYChanged: function(e) {

    d({

        scaleY: e.detail.value
    })
},
onLockClick: function() {

    l.lockTextureScale = !l.lockTextureScale
},
onOffsetXChange: function(e) {

    d({

        offsetX: -e.detail.value
    })
},
onOffsetYChange: function(e) {

    d({

        offsetY: e.detail.value
    })
},
onRotationChange: function(e) {

    d({

        rotation: e
    })
},
onResetPosition: function() {

    d({

        resetPosition: !0
    })
},
onResetScale: function() {

    d({

        resetScale: !0
    })
},
onReset: function() {

    d({

        reset: !0
    })
}
},
onReset: function() {

    var n;
    n = c.createRequest(HSFPConstants.RequestType.ResetRoofFaceMaterial, [e, t, a._defaultMaterialMap, a._faceMaterialMap]), c.commit(n), u.signalPropertyBarRefresh.dispatch()
}
}
}
}
}])
}()
}
