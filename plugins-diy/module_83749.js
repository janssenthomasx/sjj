/**
 * Module: module_83749
 * Original ID: 83749
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, a, i, r, l) {

        var s;
        (0, o.default)(this, t),
        (s = c(this, t))._content = e,
        s._msg = n,
        s._parameters = a,
        s._profileType = i,
        s._beforeData = r,
        s._afterData = {
        },
    s._diyBefores = l;
    var d = s._lightsfilter(),
    u = s._content.getHost();
    return s._transEntities = [e].concat(d).concat(u),
    s.originWebCADDoc = e.webCADDocument,
    s.originalMaterialMap = e.materialManager.getMaterialData(e),
    s._beforeData  ||  (s._beforeData = {
    }, HSCore.Util.Transaction.saveEntityToData(s._transEntities, s._beforeData)),
s.MaterialBrushUtil = HSApp.PaintPluginHelper.Util.MaterialBrushUtil,
!s._diyBefores  &&  s._content instanceof HSCore.Model.CustomizedModel  &&  (s._diyBefores = s.MaterialBrushUtil.getDiyFaceMaterialDump(s._content)),
s
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_lightsfilter",
        value: function() {

            var e = HSApp.App.getApp().getView("aux2d").displayList,
            t = [];
            if (!e) return t;
            for (var n in e) {

                var a = e[n],
                o = a  &&  a.entity;
                if (o) {

                    var i = o.metadata;
                    if (i) {

                        var r = i.contentType;
                        r  &&  (r.isTypeOf(HSCatalog.ContentTypeEnum.Lighting)  ||  r.isTypeOf(HSCatalog.ContentTypeEnum.CeilingLight)  ||  r.isTypeOf(HSCatalog.ContentTypeEnum.PendantLight))  &&  t.push(o)
                    }
            }
    }
return t
}
}, {

key: "_updateCornerRectCeilingParameters",
value: function(e, t) {

    if (t  &&  e.moldingProfileData  &&  e.flippedMoldingProfileData) {

        var n = "flippedMoldingProfileData"   == =  t ? "moldingProfileData" : "flippedMoldingProfileData";
        e[n].profileSizeY = e[t].profileSizeX, e[n].profileSizeX = e[t].profileSizeY
    }
}
}, {

key: "onCommit",
value: function() {

    var e = _.cloneDeep(this._content.metadata.parameters);
    switch (this._msg) {

        case "ceilingchangeend":
        this._updateCornerRectCeilingParameters(this._parameters, this._profileType), this._parameters.needUpdateMaterial = !0, this._content.metadata.parameters = this._parameters;
        break;
        case "deletesmartmolding":
        e[HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedFeatureModel).getParametricCeilingPresets().getProfileTypeByMoldingId(this._content, this._parameters.moldingId).addMoldingType] = !1, this._content.metadata.parameters = e;
        break;
        case "deletesmartlightslot":
        var t = this._content.metadata.parameters;
        "lightslot2"   == =  this._parameters.lightSlotId  &&  t.parametricCeilingType   == =  HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.CascadeCeiling ? e.addLightSlotLevel2 = !1 : "lightslot3"   == =  this._parameters.lightSlotId  &&  t.parametricCeilingType   == =  HSCore.Util.ParametricCeilingHelper.ParametricCeilingTypeEnum.CascadeCeiling ? e.addLightSlotLevel3 = !1 : "lightslot_path1"   == =  this._parameters.lightSlotId ? e.addInnerLightSlot = !1 : e.addLightSlot = !1, this._content.metadata.parameters = e
    }
this._apply(), HSCore.Util.Transaction.saveEntityToData(this._transEntities, this._afterData), this._content instanceof HSCore.Model.CustomizedModel  &&  (this._content.refreshFaceMaterial(), this._diyAfters = this.MaterialBrushUtil.getDiyFaceMaterialDump(this._content))
}
}, {

key: "onUndo",
value: function() {

    HSCore.Util.Transaction.restoreEntityFromData(this._transEntities, this._beforeData);
    var e = this._content;
    e instanceof HSCore.Model.CustomizedModel  &&  Object.values(e.children).forEach((function(e) {

        e.dirtyGeometry()
    })), this._diyBefores  &&  this.MaterialBrushUtil.setDiyFaceMaterialDump(this._content, this._diyBefores)
}
}, {

key: "onRedo",
value: function() {

    HSCore.Util.Transaction.restoreEntityFromData(this._transEntities, this._afterData);
    var e = this._content;
    e instanceof HSCore.Model.CustomizedModel  &&  Object.values(e.children).forEach((function(e) {

        e.dirtyGeometry()
    })), this._diyAfters  &&  this.MaterialBrushUtil.setDiyFaceMaterialDump(this._content, this._diyAfters)
}
}, {

key: "_apply",
value: function() {

    var e = this._content;
    if (e instanceof HSCore.Model.CustomizedModel) {

        e.updateSmartCustomizedCeiling(!0, e._hostPolygon, this.originWebCADDoc), this.originWebCADDoc = void 0
    }
}
}])
}(HSCore.Transaction.Request)
}
