/**
 * Module: NCPBackgroundWallBasePropertyBarHandler
 * Original ID: 874127
 * Exports: NCPBackgroundWallBasePropertyBarHandler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCPBackgroundWallBasePropertyBarHandler = void 0;
var o = a(n(420799)),
i = a(n(797560)),
r = a(n(684190)),
l = a(n(999944)),
s = n(635589),
c = n(104699),
u = n(555330),
p = n(853024),
d = n(160760);

function g(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function m(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function h(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? m(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : m(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.NCPBackgroundWallBasePropertyBarHandler = function() {

    return (0, l.default)((function e() {

        (0, r.default)(this, e), this.app = void 0, this.catalogPlugin = void 0, this.cmdMgr = void 0, this.entity = void 0, this.modelData = void 0, this.commandType = void 0, this.app = HSApp.App.getApp(), this.catalogPlugin = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog), this.cmdMgr = this.app.cmdManager, this.commandType = HSFPConstants.CommandType.EditNCPBackgroundWallBase
    }), [{

        key: "getPropertyBarItems",
        value: function(e) {

            if (!e) return [];
            this.entity  ! ==   e  &&  (this.entity = e);
            var t = this._getPropertyTreeParseOptions();
            return new c.PropertyTreeParseUtil(this.entity).hookPropertyItem(t)
        }
}, {

key: "_getPropertyTreeParseOptions",
value: function() {

    var e = this,
    t = "";
    return this.entity instanceof s.HSCore.Model.NCustomizedParametricBackgroundWall ? t = ResourceManager.getString("plugin_parametric_background_wall_title") : this.entity instanceof s.HSCore.Model.NCPBackgroundWallUnit  &&  (t = ResourceManager.getString("plugin_parametric_background_wall_unit_title")), {

        title: t,
        basicPropertyItems: this._getBasicPropertyItems(),
        defaultSizeRange: {

            minSize: u.IDefaultSizeRange.minSize,
            maxSize: u.IDefaultSizeRange.maxSize
        },
    onBasicPropertyResetClick: function() {

        e._onBasicPropertyResetClick()
    },
onValueChange: function(t, n) {

    e._onValueChange(t, n)
},
getMaterialEditCardProps: function(t, n) {

    return e._getMaterialEditCardProps(t, n)
},
onBoolInputDataChange: function(t, n) {

    return e._onBoolInputDataChange(t, n)
},
hookPropertyMolding: function(t) {

    return e._hookPropertyMolding(t)
},
onProfileReplaceClick: function(t) {

    e._onProfileReplaceClick(t)
},
onResetClick: function(t) {

    e._onResetClick(t)
}
}
}
}, {

key: "_getBasicPropertyItems",
value: function() {

    var e = this;
    if (!this.entity) return [];
    var t = !0,
    n = s.HSCore.Util.Content.getHostedFace(this.entity);
    (!n  ||  n instanceof s.HSCore.Model.Floor)  &&  (t = !1);
    var a = this.getDistanceToFace(),
    o = this.isMovingContent(),
    i = this.entity instanceof s.HSCore.Model.NCustomizedParametricBackgroundWall;
    return [{

            id: "parametric-backgroundwall-basic-setting-size",
            label: ResourceManager.getString("plugin_right_propertybar_custom_tile_size"),
            type: HSFPConstants.PropertyBarType.ThirdLevelNode,
            rightStatus: i ? this.entity.isScalable : void 0,
            uiMode: [HSFPConstants.UIMode.layoutDesignMode],
            onRightStatusChange: i ? function(t) {

                var n = t ? ResourceManager.getString("plugin_parametric_background_close_isautofit") : ResourceManager.getString("plugin_parametric_background_open_isautofit");
                LiveHint.show(n, 5e3, void 0, {

                    canclose: !0
                });
            var a = !t,
            o = e.cmdMgr.createCommand(HSFPConstants.CommandType.EditParametricBackgroundWallIsAutoFit, [e.entity, a]);
            e.cmdMgr.execute(o), e.cmdMgr.complete()
        } : void 0,
    items: p.ParametricModelPropertyBarUtil.getSizePropertyItems(this.entity)
}, {

id: "parametric-backgroundwall-basic-setting-position",
label: ResourceManager.getString("plugin_propertybar_position_setting"),
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
items: [{

        id: "parametric-backgroundwall-basic-setting-plugin_elevation",
        type: PropertyBarControlTypeEnum.sliderInput,
        uniqueKey: !0,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
        data: {

            label: ResourceManager.getString("plugin_elevation"),
            options: {

                rules: {

                    range: {

                        min: 0,
                        max: HSApp.App.getApp().floorplan.scene.activeLayer.height
                    },
                positiveOnly: !0
            },
        includeUnit: !0
    },
value: this.entity.z,
onValueChangeStart: function() {

    var t = e.cmdMgr.createCommand(e.commandType, [e.entity, {

            clip: !0
        }]);
e.cmdMgr.execute(t)
},
onValueChange: function(t) {

    e.entity.parameters.isAutoFit  &&  LiveHint.show(ResourceManager.getString("plugin_parametric_background_noFit_limittip"), 3e3, void 0, {

        canclose: !0
    }), e.cmdMgr.receive("onElevationValueChange", {

    newValue: t.detail.value
})
},
onValueChangeEnd: function(t) {

    e.cmdMgr.receive("onElevationValueChangeEnd", {

        newValue: t.detail.value
    }), e.cmdMgr.complete()
}
}
}, {

id: "parametric-backgroundwall-basic-setting-distance",
type: PropertyBarControlTypeEnum.sliderInput,
uniqueKey: !0,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
data: {

    label: ResourceManager.getString("plugin_manuallighting_attr_distance_to_wall"),
    name: ResourceManager.getString("plugin_manuallighting_attr_distance_to_wall"),
    options: {

        rules: {

            range: {

                min: 0,
                max: 2
            },
        positiveOnly: !0
    },
includeUnit: !0,
readOnly: !t  ||  o
},
disabled: !t  ||  o,
value: a,
onValueChangeStart: function() {

    var t = e.cmdMgr.createCommand(e.commandType, [e.entity]);
    e.cmdMgr.execute(t)
},
onValueChange: function(t) {

    e.entity.parameters.isAutoFit  &&  LiveHint.show(ResourceManager.getString("plugin_parametric_background_noFit_limittip"), 3e3, void 0, {

        canclose: !0
    }), e.cmdMgr.receive("onDistanceToWallValueChange", {

    newValue: t.detail.value
})
},
onValueChangeEnd: function(t) {

    e.cmdMgr.receive("onDistanceToWallValueChangeEnd", {

        newValue: t.detail.value
    }), e.cmdMgr.complete()
}
}
}, {

id: "parametric-backgroundwall-basic-setting-axis",
type: HSFPConstants.PropertyBarType.AxialRotation,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
data: {

    label: ResourceManager.getString("plugin_propertybar_axial_rotation"),
    valueData: [p.ParametricModelPropertyBarUtil.convertAngle(this.entity.XRotation), p.ParametricModelPropertyBarUtil.convertAngle(this.entity.ZRotation), p.ParametricModelPropertyBarUtil.convertAngle(this.entity.YRotation)],
    labelData: [ResourceManager.getString("plugin_manuallighting_attr_axis_red"), ResourceManager.getString("plugin_manuallighting_attr_axis_blue"), ResourceManager.getString("plugin_manuallighting_attr_axis_green")],
    onValueChangeStart: function() {

        var t = e.cmdMgr.createCommand(e.commandType, [e.entity]);
        e.cmdMgr.execute(t)
    },
onValueChanged: function(t, n) {

    if (n  &&  3   == =  n.length) {

        var a = 0,
        o = "onRedAxisValueChange";
        switch (t) {

            case u.CircleSelectorColorType.RED:
            o = "onRedAxisValueChange", a = 0;
            break;
            case u.CircleSelectorColorType.BLUE:
            o = "onBlueAxisValueChange", a = 1;
            break;
            case u.CircleSelectorColorType.GREEN:
            o = "onGreenAxisValueChange", a = 2
        }
    var i = n[a];
    e.cmdMgr.receive(o, {

        newValue: i
    })
}
},
onValueChangeEnd: function(t, n) {

    if (n  &&  3   == =  n.length) {

        var a = 0,
        o = "onRedAxisValueChangeEnd";
        switch (t) {

            case u.CircleSelectorColorType.RED:
            o = "onRedAxisValueChangeEnd", a = 0;
            break;
            case u.CircleSelectorColorType.BLUE:
            o = "onBlueAxisValueChangeEnd", a = 1;
            break;
            case u.CircleSelectorColorType.GREEN:
            o = "onGreenAxisValueChangeEnd", a = 2
        }
    var i = n[a];
    e.cmdMgr.receive(o, {

        newValue: i
    }), e.cmdMgr.complete()
}
}
}
}]
}]
}
}, {

key: "getDistanceToFace",
value: function() {

    return s.HSCore.Util.NCustomizedParametricModel.getDistanceToWall(this.entity)
}
}, {

key: "isMovingContent",
value: function() {

    var e = HSApp.App.getApp().cmdManager.current,
    t = [HSFPConstants.CommandType.MoveParametricBackgroundWall, HSFPConstants.CommandType.MoveNCPBackgroundWallUnit, HSFPConstants.CommandType.PlaceProduct];
    return !!(e  &&  e.type  &&  t.includes(e.type))
}
}, {

key: "_onBasicPropertyResetClick",
value: function() {

    var e = this.cmdMgr.createCommand(this.commandType, [this.entity, {

            clip: !0
        }]);
this.cmdMgr.execute(e), this.cmdMgr.receive("onBasicPropertyReset", {
}), this.cmdMgr.complete()
}
}, {

key: "_onValueChange",
value: function(e, t) {

    var n = this.cmdMgr.createCommand(this.commandType, [this.entity, {

            clip: !0
        }]);
this.cmdMgr.execute(n), this.cmdMgr.receive("onValueChange", {

    node: e,
    newValue: t
}), this.cmdMgr.complete()
}
}, {

key: "_willShowIndependentPanel",
value: function() {

    this.cmdMgr.cancel(), this.catalogPlugin.closeIndependent()
}
}, {

key: "_getMaterialReplaceOptions",
value: function(e, t) {

    var n = e.metadata.isFromEnterprise,
    a = null  ==  t ? void 0 : t.limitType,
    o = {
    };
return n  &&  a  &&  ("INTERVAL"   == =  a  ||  "OPTIONS"   == =  a ? Object.assign(o, {

    sceneType: "material",
    parentModelId: e.metadata.aliModelId,
    eId: t.eId,
    customizedTabs: d.MenuBuilder.getInstance().getEnterpriseTabData(e)
}) : "NONE"   == =  a  &&  Object.assign(o, {

sceneType: "material",
customizedTabs: d.MenuBuilder.getInstance().getEnterpriseTabData(e)
})), o
}
}, {

key: "_getMaterialEditCardProps",
value: function(e, t) {

    var n = this,
    a = HSApp.App.getApp().cmdManager,
    o = t.readonly,
    i = null  ==  t ? void 0 : t.limitType,
    r = this._getMaterialReplaceOptions(e, t),
    l = t.name;
    return h(h({

        seekId: t.value,
        replaceDisabled: o  ||  i  &&  "FIXED"   == =  i
    }, c.PropertyTreeParseUtil.getMaterialInfoByVariableName(e, l)), {
}, {

updateMaterialInfo: function() {

    return c.PropertyTreeParseUtil.getMaterialInfoByVariableName(e, l)
},
onReplaceBtnClick: function() {

    n._willShowIndependentPanel();
    var o = a.createCommand(HSFPConstants.CommandType.ChangeNCPBackgroundWallBase, [e, t, r]);
    a.execute(o)
},
onRotateIconClick: function() {

    var t = c.PropertyTreeParseUtil.getMaterialInfoByVariableName(e, l),
    o = p.ParametricModelPropertyBarUtil.convertAngle(t.rotation + 45),
    i = a.createCommand(n.commandType, [e]);
    a.execute(i), a.receive("onMaterialRotateChange", {

        faceTags: new s.HSCore.Model.ParametricModelDecorator(e).getFacesInfoByVariableName(l),
        newValue: o
    }), a.complete()
},
position: {

    onRotateChangeStart: function() {

        var t = a.createCommand(n.commandType, [e]);
        a.execute(t)
    },
onRotateChange: function() {
},
onRotateChangeEnd: function(t) {

    a.receive("onMaterialRotateChange", {

        faceTags: new s.HSCore.Model.ParametricModelDecorator(e).getFacesInfoByVariableName(l),
        newValue: t
    }), a.complete()
},
onOffsetXChangeStart: function() {

    var t = a.createCommand(n.commandType, [e]);
    a.execute(t)
},
onOffsetXChange: function() {
},
onOffsetXChangeEnd: function(t) {

    a.receive("onMaterialHorizontalOffsetChange", {

        faceTags: new s.HSCore.Model.ParametricModelDecorator(e).getFacesInfoByVariableName(l),
        newValue: t
    }), a.complete()
},
onOffsetYChangeStart: function() {

    var t = a.createCommand(n.commandType, [e]);
    a.execute(t)
},
onOffsetYChange: function() {
},
onOffsetYChangeEnd: function(t) {

    a.receive("onMaterialVerticalOffsetChange", {

        faceTags: new s.HSCore.Model.ParametricModelDecorator(e).getFacesInfoByVariableName(l),
        newValue: t
    }), a.complete()
}
},
onPositionReset: function() {

    var o = a.createCommand(n.commandType, [e]);
    a.execute(o), a.receive("onMaterialPositionReset", {

        node: t,
        faceTags: new s.HSCore.Model.ParametricModelDecorator(e).getFacesInfoByVariableName(l)
    }), a.complete()
},
scale: {

    onScaleXChangeStart: function() {

        var t = a.createCommand(n.commandType, [e]);
        a.execute(t)
    },
onScaleXChange: function() {
},
onScaleXChangeEnd: function(t, n) {

    a.receive("onMaterialScaleXChange", {

        faceTags: new s.HSCore.Model.ParametricModelDecorator(e).getFacesInfoByVariableName(l),
        newValue: t,
        lockRatio: n
    }), a.complete()
},
onScaleYChangeStart: function() {

    var t = a.createCommand(n.commandType, [e]);
    a.execute(t)
},
onScaleYChange: function() {
},
onScaleYChangeEnd: function(t, n) {

    a.receive("onMaterialScaleYChange", {

        faceTags: new s.HSCore.Model.ParametricModelDecorator(e).getFacesInfoByVariableName(l),
        newValue: t,
        lockRatio: n
    }), a.complete()
}
},
onScaleReset: function() {

    var o = a.createCommand(n.commandType, [e]);
    a.execute(o), a.receive("onMaterialScaleReset", {

        node: t,
        faceTags: new s.HSCore.Model.ParametricModelDecorator(e).getFacesInfoByVariableName(l)
    }), a.complete()
}
})
}
}, {

key: "_onBoolInputDataChange",
value: function(e, t) {

    var n = HSApp.App.getApp().cmdManager,
    a = n.createCommand(this.commandType, [this.entity, {

            clip: !0
        }]);
n.execute(a), n.receive("onBoolInputDataChange", {

    node: e.boolInputData,
    newValue: t
}), n.complete()
}
}, {

key: "_hookPropertyMolding",
value: function(e) {

    var t, n, a, o, i = this;
    if (!(this.entity instanceof s.HSCore.Model.NCPBackgroundWallUnit)) return {
    };
var r = this;
return [{

        id: "parametric-backgroundwall-property-left-molding-".concat(e.reactKey),
        label: ResourceManager.getString("plugin_parametric_background_wall_unit_molding_left"),
        type: HSFPConstants.PropertyBarType.ThirdLevelNode,
        status: !!r.entity.findSelfMoldingByType("left"),
        onStatusChange: function(e) {

            var t = {

                checked: e,
                selfMoldingType: "left"
            };
        i.unitSelfMoldingStatusChange(t)
    },
items: [{

        id: "parametric-backgroundwall-property-left-molding-profile-".concat(e.reactKey),
        type: HSFPConstants.PropertyBarType.ImageButton,
        data: {

            seekId: null   == =  (t = r.entity.findSelfMoldingByType("left"))  ||  void 0   == =  t ? void 0 : t.metadata.seekId,
            disabled: e.readonly,
            onClick: function() {

                r._willShowIndependentPanel();
                var e = r.cmdMgr.createCommand(HSFPConstants.CommandType.ReplaceNCPBackgroundWallUnitSelfMolding, [r.entity, "profile", r.entity.findSelfMoldingByType("left")]);
                r.cmdMgr.execute(e)
            }
    }
}, {

id: "parametric-backgroundwall-property-left-molding-material-".concat(e.reactKey),
type: HSFPConstants.PropertyBarType.ImageButton,
data: {

    seekId: null   == =  (n = r.entity.findSelfMoldingByType("left"))  ||  void 0   == =  n ? void 0 : n.materialData.seekId,
    disabled: e.readonly,
    onClick: function() {

        r._willShowIndependentPanel();
        var e = r.cmdMgr.createCommand(HSFPConstants.CommandType.ReplaceNCPBackgroundWallUnitSelfMolding, [r.entity, "material", r.entity.findSelfMoldingByType("left")]);
        r.cmdMgr.execute(e)
    }
}
}]
}, {

id: "parametric-backgroundwall-property-right-molding-".concat(e.reactKey),
label: ResourceManager.getString("plugin_parametric_background_wall_unit_molding_right"),
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
status: !!r.entity.findSelfMoldingByType("right"),
onStatusChange: function(e) {

    var t = {

        checked: e,
        selfMoldingType: "right"
    };
i.unitSelfMoldingStatusChange(t)
},
items: [{

        id: "parametric-backgroundwall-property-right-molding-profile-".concat(e.reactKey),
        type: HSFPConstants.PropertyBarType.ImageButton,
        data: {

            seekId: null   == =  (a = r.entity.findSelfMoldingByType("right"))  ||  void 0   == =  a ? void 0 : a.metadata.seekId,
            disabled: e.readonly,
            onClick: function() {

                r._willShowIndependentPanel();
                var e = r.cmdMgr.createCommand(HSFPConstants.CommandType.ReplaceNCPBackgroundWallUnitSelfMolding, [r.entity, "profile", r.entity.findSelfMoldingByType("right")]);
                r.cmdMgr.execute(e)
            }
    }
}, {

id: "parametric-backgroundwall-property-right-molding-material-".concat(e.reactKey),
type: HSFPConstants.PropertyBarType.ImageButton,
data: {

    seekId: null   == =  (o = r.entity.findSelfMoldingByType("right"))  ||  void 0   == =  o ? void 0 : o.materialData.seekId,
    disabled: e.readonly,
    onClick: function() {

        r._willShowIndependentPanel();
        var e = r.cmdMgr.createCommand(HSFPConstants.CommandType.ReplaceNCPBackgroundWallUnitSelfMolding, [r.entity, "material", r.entity.findSelfMoldingByType("right")]);
        r.cmdMgr.execute(e)
    }
}
}]
}]
}
}, {

key: "unitSelfMoldingStatusChange",
value: function(e) {

    var t = this.cmdMgr.createCommand(HSFPConstants.CommandType.EditNCPBackgroundWallUnitSelfMolding, [this.entity]);
    this.cmdMgr.execute(t), e.checked ? this.cmdMgr.receive("onSelfMoldingOpen", {

        moldingType: e.selfMoldingType
    }) : this.cmdMgr.receive("onSelfMoldingClose", {

    moldingType: e.selfMoldingType
}), this.cmdMgr.complete()
}
}, {

key: "_onProfileReplaceClick",
value: function(e) {

    var t = {
    };
this.entity.metadata.isFromEnterprise  &&  Object.assign(t, {

    sceneType: "hardcover_params_backdrop_profile"
}), this._willShowIndependentPanel();
var n = this.cmdMgr.createCommand(HSFPConstants.CommandType.ChangeNCPBackgroundWallBase, [this.entity, e, t]);
this.cmdMgr.execute(n)
}
}, {

key: "_onResetClick",
value: function(e) {

    if (e  &&  e.children  &&  Array.isArray(e.children)  &&  1   == =  e.children.length  &&  "3c8b472e-f452-4bdc-a398-74c4047eddcc"   == =  e.children[0].type) {

        var t = this.cmdMgr.createCommand(HSFPConstants.CommandType.EditNCPBackgroundWallUnitSelfMolding, [this.entity]);
        this.cmdMgr.execute(t), this.cmdMgr.receive("onSelfMoldingReset"), this.cmdMgr.complete()
    }
var n = [],
a = function(e) {

    var t, o = g(e);
    try {

        for (o.s(); !(t = o.n()).done;) {

            var i = t.value;
            i  &&  i.type  &&  "MATERIIAL"   == =  i.type ? n.push(i.name) : i.children  &&  Array.isArray(i.children)  &&  i.children.length > 0  &&  a(i.children)
        }
} catch (e) {

o.e(e)
} finally {

o.f()
}
};
a(e.children);
var i = [];
if (n.length > 0) {

    var r, l = g(n);
    try {

        for (l.s(); !(r = l.n()).done;) {

            var c = r.value,
            u = new s.HSCore.Model.ParametricModelDecorator(this.entity).getFacesInfoByVariableName(c);
            i.push.apply(i, (0, o.default)(u))
        }
} catch (e) {

l.e(e)
} finally {

l.f()
}
}
var p = this.cmdMgr.createCommand(this.commandType, [this.entity, {

        clip: !0
    }]);
this.cmdMgr.execute(p), this.cmdMgr.receive("onReset", {

    node: e,
    faceTags: i
}), this.cmdMgr.complete()
}
}])
}()
}
