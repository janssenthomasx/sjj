/**
 * Module: Handler
 * Original ID: 947700
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var o = a(n(796219)),
i = a(n(420799)),
r = a(n(751224)),
l = a(n(684190)),
s = a(n(999944)),
c = n(635589),
u = n(8741),
p = a(n(361698)),
d = n(55766),
g = [HSFPConstants.RequestType.AddProduct,
    HSFPConstants.RequestType.PasteContent],
f = [HSFPConstants.RequestType.DeleteContent,
    HSFPConstants.RequestType.DeleteProduct],
m = [HSFPConstants.CommandType.PlaceProduct,
    HSFPConstants.CommandType.DuplicateSequence,
    HSFPConstants.CommandType.PasteSequence,
    HSFPConstants.CommandType.DeleteSelection],
h = [HSFPConstants.CommandType.EditMaterial,
    HSFPConstants.CommandType.Decoration,
    HSFPConstants.CommandType.MixPaint.MixDecoration,
    HSFPConstants.CommandType.MixPaint.ApplyMixPaintPlanToFaces,
    HSFPConstants.CommandType.MixPaint.PickMaterialToFaces,
    HSFPConstants.CommandType.DeleteCustomizedPMInstanceModel,
    HSFPConstants.CommandType.CopyCustomizedPMInstanceModel,
    HSFPConstants.PluginType.MaterialBrush],
y = [HSFPConstants.CommandType.CmdClearFurniture,
    HSFPConstants.CommandType.CmdClearHardDecorations,
    HSFPConstants.CommandType.CmdClearDecorations,
    HSFPConstants.CommandType.CmdClearView],
v = [HSFPConstants.CommandType.CmdAddRecommendAccessories,
    HSFPConstants.CommandType.AddRecommendContents];
t.Handler = function() {

    return (0, s.default)((function e() {

        (0, l.default)(this, e), this._signalHook = void 0, this.signalUpdateCommission = void 0, this._app = void 0, this.cmdMgr = void 0, this.isShowCommission = void 0, this.modelData = void 0, this.materialData = void 0, this.cacheDict = void 0, this.isShowCommissionInfo = void 0, this.userCommissionStatus = void 0, this.currentStoreName = void 0, this.bindStoreName = void 0, this.commissionBar = void 0, this.userSettingLocalStorage = new HSApp.Util.Storage(HSFPConstants.PluginType.UserSetting), this._signalHook = new c.HSCore.Util.SignalHook(this), this.signalUpdateCommission = new c.HSCore.Util.Signal
    }), [{

        key: "init",
        value: function(e) {

            this._app = e.app, this.cmdMgr = this._app.cmdManager, this.isShowCommission = adskUser.hasRate, this.modelData = new Map, this.materialData = new Map, this.cacheDict = new Map, this.isShowCommissionInfo = !1, this.userCommissionStatus = 0, this.currentStoreName = "", this.bindStoreName = "", this.commissionBar = new p.default, this.commissionBar.init(), this._bindSignalHook(), this._getUserCommissionStatus()
        }
}, {

key: "cleanup",
value: function() {

    this._signalHook.unlistenAll(), this.signalUpdateCommission = void 0
}
}, {

key: "_bindSignalHook",
value: function() {

    var e = this._app.pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin");
    this._signalHook.listen(this.cmdMgr.signalCommandTerminated, this._onCmdComplete).listen(this._app.environmentManager.signalEnvironmentActivated, this._onEnvActivated).listen(this._app.signalDocumentOpened, this._onDocumentOpened).listen(this._app.appSettings.signalValueChanged, this._onSettingValueChanged).listen(this._app.transManager.signalUndone, this._handleUndoInCommand).listen(this._app.transManager.signalRedone, this._handleRedoInCommand).listen(this._app.transManager.signalCommitted, this._onRequestCommitted).listen(null  ==  e ? void 0 : e.signalCheckPermissionsCompleted, this._handleCheckPermission)
}
}, {

key: "_handleCheckPermission",
value: function() {

    if (adskUser.hasRate) {

        var e = this.userSettingLocalStorage.get("user-setting-commission-bar");
        this.setShowCommissionBar(e)
    } else this.isShowCommission = !1, this.cleanup()
}
}, {

key: "_clearCommissionData",
value: function() {

    this.modelData.clear(), this.materialData.clear(), this._updateCommissionData()
}
}, {

key: "_getCommissionData",
value: function() {

    this._getModelData(), this._getMaterialData()
}
}, {

key: "_getModelData",
value: function() {

    var e = this;
    HSApp.App.getApp().floorplan.forEachContent((function(t) {

        var n = t.metadata,
        a = (void 0   == =  n ? {
        } : n).id,
    o = void 0   == =  a ? "" : a;
    o  &&  e._addModel(o)
}));
var t = [];
this.modelData.forEach((function(e, n) {

    e  &&  0   == =  e.rebate  &&  t.push(n)
})), t.length > 0  &&  this._getGoodsRebate("model", t)
}
}, {

key: "_onCmdComplete",
value: function(e) {

    var t, n, a = null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t  ||  null   == =  (t = t.cmd)  ||  void 0   == =  t ? void 0 : t.type,
    o = null  ==  e  ||  null   == =  (n = e.data)  ||  void 0   == =  n  ||  null   == =  (n = n.cmd)  ||  void 0   == =  n ? void 0 : n.output;
    if (a  &&  (m.includes(a)  ||  h.includes(a)  ||  y.includes(a)  ||  v.includes(a))  &&  HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.Default  &&  (!this.isEACommission()  ||  this.isShowCommission))
    if (a   == =  HSFPConstants.CommandType.DeleteSelection) {

        var i, r = null  ==  e  ||  null   == =  (i = e.data)  ||  void 0   == =  i  ||  null   == =  (i = i.cmd)  ||  void 0   == =  i ? void 0 : i.selected[0];
        if (r instanceof c.HSCore.Model.CustomizedModel  ||  r instanceof c.HSCore.Model.NCustomizedFeatureModel) this.materialData.clear(), this._getMaterialData();
        else {

            var l, s = null  ==  r  ||  null   == =  (l = r.metadata)  ||  void 0   == =  l ? void 0 : l.seekId;
            s  &&  this.modelData.has(s)  &&  this._delModel(s)
        }
} else if (m.includes(a)) {

var u, p, d = (null  ==  e  ||  null   == =  (u = e.data)  ||  void 0   == =  u  ||  null   == =  (u = u.cmd)  ||  void 0   == =  u  ||  null   == =  (u = u.output)  ||  void 0   == =  u ? void 0 : u.metadata)  ||  (null  ==  e  ||  null   == =  (p = e.data)  ||  void 0   == =  p  ||  null   == =  (p = p.cmd)  ||  void 0   == =  p  ||  null   == =  (p = p.output)  ||  void 0   == =  p  ||  null   == =  (p = p.content)  ||  void 0   == =  p ? void 0 : p.metadata),
g = null  ==  d ? void 0 : d.seekId;
if (!o) return;
var f = null  ==  o ? void 0 : o.host,
C = o instanceof c.HSCore.Model.Opening;
g  &&  (C  &&  f  ||  !C)  &&  (this._addModel(g), this._getGoodsRebate("model", [g]))
} else h.includes(a) ? (this.materialData.clear(), this._getMaterialData()) : (y.includes(a)  ||  v.includes(a))  &&  (this._clearCommissionData(), this._getCommissionData())
}
}, {

key: "_onEnvActivated",
value: function(e) {

    if (adskUser.hasRate  &&  HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.Default  &&  !(0, d.isHXRR)()) {

        if (this.isShowCommission  &&  this.isEACommission()) return void this.setShowCommissionBar(!0);
        var t = !1  ! ==   this.userSettingLocalStorage.get("user-setting-commission-bar");
        this.setShowCommissionBar(t), "empty"  ! ==   e.data.oldEnvironmentId  &&  (this._clearCommissionData(), this._getCommissionData())
    } else this.setShowCommissionBar(!1)
}
}, {

key: "_onDocumentOpened",
value: function() {

    HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.Default  &&  (this._clearCommissionData(), this._getCommissionData())
}
}, {

key: "_onSettingValueChanged",
value: function(e) {

    var t, n;
    "commissionBarVisible"   == =  (null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.fieldName)  &&  this.setShowCommissionBar(null  ==  e  ||  null   == =  (n = e.data)  ||  void 0   == =  n ? void 0 : n.value)
}
}, {

key: "setShowCommissionBar",
value: function(e) {

    this.isShowCommission = e, this._updateCommissionData()
}
}, {

key: "_handleUndoInCommand",
value: function(e) {

    var t, n = this;
    if (HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.Default) {

        var a = e.data.request.result,
        o = (null  ==  a  ||  null   == =  (t = a.metadata)  ||  void 0   == =  t ? void 0 : t.id)  ||  "",
        i = e.data.request.subRequests;
        if (o  &&  i  &&  i.length > 0) {

            var r = [];
            i.map((function(e) {

                var t, i = null  ==  e ? void 0 : e.type,
                l = null  ==  e  ||  null   == =  (t = e.result)  ||  void 0   == =  t  ||  null   == =  (t = t.metadata)  ||  void 0   == =  t ? void 0 : t.seekId;
                g.indexOf(i) > -1 ? n._delModel(o) : f.indexOf(i) > -1 ? a instanceof c.HSCore.Model.NCustomizedFeatureModel  ||  a instanceof c.HSCore.Model.CustomizedModel ? (n.materialData.clear(), n._getMaterialData()) : (n._addModel(l), r.push(l)) : i   == =  HSFPConstants.RequestType.DeleteCustomizedModel  &&  (n.materialData.clear(), n._getMaterialData())
            })), r.length > 0  &&  this._getGoodsRebate("model", r)
    } else this._clearCommissionData(), this._getCommissionData()
}
}
}, {

key: "_handleRedoInCommand",
value: function(e) {

    var t, n = this;
    if (HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.Default) {

        var a = e.data.request.result,
        o = (null  ==  a  ||  null   == =  (t = a.metadata)  ||  void 0   == =  t ? void 0 : t.id)  ||  "",
        i = e.data.request.subRequests;
        if (o  &&  (null  ==  i ? void 0 : i.length) > 0) {

            var r = [];
            i.map((function(e) {

                var t, o = null  ==  e ? void 0 : e.type,
                i = null  ==  e  ||  null   == =  (t = e.result)  ||  void 0   == =  t  ||  null   == =  (t = t.metadata)  ||  void 0   == =  t ? void 0 : t.seekId;
                f.indexOf(o) > -1 ? a instanceof c.HSCore.Model.NCustomizedFeatureModel  ||  a instanceof c.HSCore.Model.CustomizedModel ? (n.materialData.clear(), n._getMaterialData()) : n._delModel(i) : g.indexOf(o) > -1 ? (n._addModel(i), r.push(i)) : o   == =  HSFPConstants.RequestType.DeleteCustomizedModel  &&  (n.materialData.clear(), n._getMaterialData())
            })), r.length > 0  &&  this._getGoodsRebate("model", r)
    } else this._clearCommissionData(), this._getCommissionData()
}
}
}, {

key: "_onRequestCommitted",
value: function(e) {

    if (HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.Default  &&  e  &&  e.data  &&  e.data.request) {

        var t = e.data.request.type;
        if (t   == =  HSFPConstants.RequestType.ReplaceProduct) {

            var n, a, o = null   == =  (n = e.data.request)  ||  void 0   == =  n  ||  null   == =  (n = n.oldContent)  ||  void 0   == =  n  ||  null   == =  (n = n.metadata)  ||  void 0   == =  n ? void 0 : n.id,
            i = null   == =  (a = e.data.request)  ||  void 0   == =  a  ||  null   == =  (a = a.newEntity)  ||  void 0   == =  a  ||  null   == =  (a = a.metadata)  ||  void 0   == =  a ? void 0 : a.id;
            o  &&  this._delModel(o), i  &&  this._addModel(i), i  &&  this._getGoodsRebate("model", [i])
        } else if (t   == =  HSFPConstants.RequestType.OverwriteEntityRequest) {

        var r, l = null   == =  (r = e.data.request)  ||  void 0   == =  r  ||  null   == =  (r = r.oldContent)  ||  void 0   == =  r  ||  null   == =  (r = r.metadata)  ||  void 0   == =  r ? void 0 : r.id;
        l  &&  this._delModel(l)
    }
}
}
}, {

key: "_getUserCommissionStatus",
value: function() {

    var e = this;
    this.isEACommission() ? (NWTK.mtop.User.userCommissionStatus().then((function(e) {

        return e.data
    })).then((function(t) {

    var n = t.isJoined,
    a = t.isRelated,
    o = t.isSame,
    i = t.storeName;
    n ? a ? o ? e.isShowCommissionInfo = !0 : e.userCommissionStatus = 5 : e.userCommissionStatus = 4 : e.userCommissionStatus = 3, e.bindStoreName = i  ||  "", new HSApp.Util.Storage(HSFPConstants.PluginType.Commission).set("userCommissionStatus", JSON.stringify(t)), e._updateCommissionData()
})), this._setCurrentStoreName()) : 2  ! ==   this.userCommissionStatus  &&  NWTK.mtop.User.taobaoVerification().then((function(e) {

return e.data
})).then((function(t) {

if (!t) return e.userCommissionStatus = 0, void(e.isShowCommissionInfo = !0);
var n = t.checkVerification,
a = t.bindTaobao;
n  &&  a ? e.isShowCommissionInfo = !0 : e.userCommissionStatus = 1, e._updateCommissionData()
}))
}
}, {

key: "_getTooltipStatus",
value: function(e) {

    return this.isShowCommissionInfo ? e > 0 ? 2 : 0 : this.userCommissionStatus
}
}, {

key: "_updateCommissionData",
value: function() {

    var e, t = this._calcCommissionCount(),
    n = this._calcCommissionAmount(),
    a = this._getTooltipStatus(t);
    null   == =  (e = this.signalUpdateCommission)  ||  void 0   == =  e  ||  e.dispatch({

        count: t,
        amount: n,
        isShowCommission: this.isShowCommission,
        tooltipStatus: a,
        storeName: this.currentStoreName,
        bindStoreName: this.bindStoreName
    })
}
}, {

key: "_updateModelData",
value: function(e, t, n) {

    "update"   == =  e  &&  this.modelData.set(t, n), "delete"   == =  e  &&  this.modelData.delete(t), this._updateCommissionData()
}
}, {

key: "_updateMaterialData",
value: function(e, t, n) {

    "update"   == =  e  &&  this.materialData.set(t, n), "delete"   == =  e  &&  this.materialData.delete(t), this._updateCommissionData()
}
}, {

key: "_delModel",
value: function(e) {

    if (e) {

        var t = this.modelData.get(e);
        t  &&  (1   == =  t.count ? this._updateModelData("delete", e) : t.count > 1  &&  (t.count--, this._updateModelData("update", e, t)))
    }
}
}, {

key: "_addModel",
value: function(e) {

    if (e)
    if (this.modelData.has(e)) {

        var t = this.modelData.get(e);
        t.count++, this._updateModelData("update", e, t)
    } else if (this.cacheDict.has(e)) {

    var n = this.cacheDict.get(e);
    n  &&  this._updateModelData("update", e, {

        rebate: n,
        count: 1
    })
} else this.modelData.set(e, {

rebate: 0,
count: 1
}), this.cacheDict.set(e, 0)
}
}, {

key: "_addMaterial",
value: function(e) {

    if (e  &&  !this.materialData.has(e))
    if (this.cacheDict.has(e)) {

        var t = Math.abs(this.cacheDict.get(e));
        t  &&  this._updateMaterialData("update", e, {

            rebate: t,
            count: 1
        })
} else this.materialData.set(e, {

rebate: 0,
count: 1
}), this.cacheDict.set(e, 0)
}
}, {

key: "_getMaterialData",
value: function() {

    var e = this,
    t = this._getMaterialIdSet();
    t  &&  t.forEach((function(t) {

        t  &&  e._addMaterial(t)
    }));
var n = [];
this.materialData.forEach((function(e, t) {

    e  &&  0   == =  e.rebate  &&  n.push(t)
})), 0   == =  n.length  &&  this._updateCommissionData(), n.length > 0  &&  this._getGoodsRebate("material", n)
}
}, {

key: "_getMaterialIdSet",
value: function() {

    var e, t = new Set;
    HSApp.App.getApp().floorplan.forEachWallFace((function(e) {

        null  !=  e  &&  e.material  &&  new c.HSCore.Material.MaterialDecorator(e.material).getMaterials().materials.forEach((function(e) {

            var n = null  ==  e ? void 0 : e.seekId;
            n  &&  t.add(n)
        }))
})), HSApp.App.getApp().floorplan.forEachFloor((function(e) {

null  !=  e  &&  e.material  &&  new c.HSCore.Material.MaterialDecorator(e.material).getMaterials().materials.forEach((function(e) {

    var n = null  ==  e ? void 0 : e.seekId;
    n  &&  t.add(n)
}))
})), HSApp.App.getApp().floorplan.forEachRoom((function(e) {

var n, a = HSApp.App.getApp().floorplan.geometryManager.getFaceRoomInfo(e);
null  !=  a  &&  null  ! ==   (n = a.ceilingFace)  &&  void 0  ! ==   n  &&  n.material  &&  new c.HSCore.Material.MaterialDecorator(a.ceilingFace.material).getMaterials().materials.forEach((function(e) {

    var n = null  ==  e ? void 0 : e.seekId;
    n  &&  t.add(n)
}))
})), HSApp.App.getApp().floorplan.forEachContent((function(e) {

if (e instanceof c.HSCore.Model.Beam  ||  e instanceof c.HSCore.Model.Column  ||  e instanceof c.HSCore.Model.Obstacle  ||  e instanceof c.HSCore.Model.Flue) null  ==  e  ||  e.matMap.forEach((function(e) {

    var n = null  ==  e ? void 0 : e.seekId;
    n  &&  t.add(n)
}));
else if (e instanceof c.HSCore.Model.NCustomizedBeam  ||  e instanceof c.HSCore.Model.NCustomizedStructure) e.faceList.forEach((function(e) {

    var n, a = null   == =  (n = e.material)  ||  void 0   == =  n ? void 0 : n.seekId;
    a  &&  t.add(a)
}));
else if (e instanceof c.HSCore.Model.CustomizedModel  ||  e instanceof c.HSCore.Model.NCustomizedFeatureModel) {

    if (!e.faceMaterials) return;
    e.faceMaterials.forEach((function(e) {

        new c.HSCore.Material.MaterialDecorator(e).getMaterials().materials.forEach((function(e) {

            var n = null  ==  e ? void 0 : e.seekId;
            n  &&  t.add(n)
        }))
}))
}
}));
var n = (null   == =  (e = this._app.floorplan.scene)  ||  void 0   == =  e  ||  null   == =  (e = e.getCustomizedPms()[0])  ||  void 0   == =  e ? void 0 : e.getAllMaterialSeekIds())  ||  [];
return n.length > 0  &&  n.forEach((function(e) {

    e  &&  t.add(e)
})), t
}
}, {

key: "_getGoodsRebate",
value: (e = (0, r.default)(o.default.mark((function e(t, n) {

    var a, i = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (0  ! ==   n.length) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        return a = this, e.next = 2, NWTK.mtop.ModelChannel.getGoodsRebate({

            data: {

                modelIdList: n
            }
    }).then((function(e) {

    var n = e.data;
    e  &&  e.ret[0].includes("SUCCESS")  &&  n  &&  n.items  &&  0  ! ==   n.items.length  &&  n.items.map((function(e) {

        var n = e.modelId,
        o = void 0   == =  n ? "" : n,
        r = e.maxRebate,
        l = Math.abs(r);
        if (l) {

            if ("model"   == =  t) {

                var s = a.modelData.get(o);
                if (!s) return;
                s.rebate = l, i._updateModelData("update", o, s)
            } else if ("material"   == =  t) {

            var c = a.materialData.get(o);
            if (!c) return;
            c.rebate = l, i._updateMaterialData("update", o, c)
        }
    a.cacheDict.set(o, r)
}
}))
}));
case 2:
return e.abrupt("return", e.sent);
case 3:
case "end":
return e.stop()
}
}), e, this)
}))), function(t, n) {

return e.apply(this, arguments)
})
}, {

key: "_getModelCount",
value: function() {

    var e = 0;
    return this.modelData.forEach((function(t) {

        t  &&  t.rebate > 0  &&  t.count > 0  &&  (e = u.Util.addFunc(e, t.count))
    })), e
}
}, {

key: "_getMaterialCount",
value: function() {

    var e = 0;
    return this.materialData.forEach((function(t) {

        t  &&  t.rebate > 0  &&  (e = u.Util.addFunc(e, 1))
    })), e
}
}, {

key: "_calcCommissionCount",
value: function() {

    var e = this._getModelCount(),
    t = this._getMaterialCount();
    return u.Util.addFunc(e, t)
}
}, {

key: "_getModelAmount",
value: function() {

    var e = 0;
    return this.modelData.forEach((function(t) {

        t  &&  t.rebate > 0  &&  t.count > 0  &&  (e  +=  Math.abs(t.count) * Math.abs(t.rebate))
    })), e
}
}, {

key: "_getMaterialAmount",
value: function() {

    var e = 0;
    return this.materialData.forEach((function(t) {

        e = u.Util.addFunc(e, null  ==  t ? void 0 : t.rebate)
    })), e
}
}, {

key: "_calcCommissionAmount",
value: function() {

    var e = this._getModelAmount(),
    t = this._getMaterialAmount();
    return u.Util.addFunc(e, t).toFixed(2)
}
}, {

key: "getUpdateCommissionSignal",
value: function() {

    return this.signalUpdateCommission
}
}, {

key: "getCommissionId",
value: function() {

    var e = new Set;
    return this.modelData.forEach((function(t, n) {

        t  &&  t.rebate > 0  &&  t.count > 0  &&  e.add(n)
    })), this.materialData.forEach((function(t, n) {

    t  &&  t.rebate > 0  &&  e.add(n)
})), (0, i.default)(e)
}
}, {

key: "_setCurrentStoreName",
value: function() {

    var e = this;
    NWTK.mtop.User.getUserAsset({

        type: "store"
    }).then((function(t) {

    var n;
    if (null  !=  t  &&  null  ! ==   (n = t.ret)  &&  void 0  ! ==   n  &&  n[0].includes("SUCCESS")) {

        var a, o, i = t.data,
        r = null  ==  i  ||  null   == =  (a = i.result)  ||  void 0   == =  a ? void 0 : a.filter((function(e) {

            return !0   == =  e.current
        }));
    e.currentStoreName = null   == =  (o = r[0])  ||  void 0   == =  o ? void 0 : o.name
}
})).catch((function(e) {

return e
}))
}
}, {

key: "getCurrentStoreName",
value: function() {

    return this.currentStoreName
}
}, {

key: "isEACommission",
value: function() {

    var e = HSApp.App.getApp().appParams;
    return e.biz   == =  HSFPConstants.Environment.TPZZ  ||  "ihomedecoration"   == =  e.env
}
}]);
var e
}()
}
