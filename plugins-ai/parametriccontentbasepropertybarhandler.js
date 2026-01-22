/**
 * Module: ParametricContentBasePropertyBarHandler
 * Original ID: 119621
 * Exports: ParametricContentBasePropertyBarHandler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParametricContentBasePropertyBarHandler = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(420799)),
l = a(n(797560)),
s = a(n(684190)),
c = a(n(999944)),
u = n(635589),
p = n(104699),
d = n(555330),
g = n(853024),
f = n(904171),
m = n(160760);

function h(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return y(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? y(e, t) : void 0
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

function y(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function v(e, t) {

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

function C(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? v(Object(n), !0).forEach((function(t) {

        (0, l.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : v(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var _ = {

    minSize: .001,
    maxSize: 9.999
};
t.ParametricContentBasePropertyBarHandler = function() {

    return (0, c.default)((function e() {

        (0, s.default)(this, e), this.app = void 0, this.catalogPlugin = void 0, this.cmdMgr = void 0, this.entity = void 0, this.modelData = void 0, this.commandType = void 0, this.app = HSApp.App.getApp(), this.catalogPlugin = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog), this.cmdMgr = this.app.cmdManager, this.commandType = HSFPConstants.CommandType.EditParametricContentBase
    }), [{

        key: "getPropertyBarItems",
        value: function(e) {

            if (!e) return [];
            this.entity  ! ==   e  &&  (this.entity = e);
            var t = this._getPropertyTreeParseOptions();
            return new p.PropertyTreeParseUtil(this.entity).hookPropertyItem(t)
        }
}, {

key: "_getPropertyTreeParseOptions",
value: function() {

    var e = this,
    t = "";
    return this.entity instanceof u.HSCore.Model.ParametricCurtain ? t = ResourceManager.getString("plugin_parametric_curtain_title") : this.entity instanceof u.HSCore.Model.ParametricBathroomCabinet  &&  (t = ResourceManager.getString("plugin_parametric_bathroom_cabinet_title")), {

        title: t,
        basicPropertyItems: this._getBasicPropertyItems(),
        defaultSizeRange: _,
        onBasicPropertyResetClick: function() {

            e._onBasicPropertyResetClick()
        },
    onValueChange: function(t, n) {

        e._onValueChange(t, n)
    },
getMaterialEditCardProps: function(t, n) {

    return e._getMaterialEditCardProps(t, n)
},
onReplaceSubpartClick: function(t, n) {

    return e._onReplaceSubpartClick(t, n)
},
onBoolInputDataChange: function(t, n) {

    return e._onBoolInputDataChange(t, n)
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
    var t = new f.ContentFieldController([this.entity], ["z"], {

        onValueChanged: function(t) {

            e.cmdMgr.receive("onElevationValueChange", {

                newValue: t.detail.value
            })
    },
onValueChangeStart: function() {

    var t = e.cmdMgr.createCommand(e.commandType, [e.entity]);
    e.cmdMgr.execute(t)
},
onValueChangeEnd: function(t) {

    e.cmdMgr.receive("onElevationValueChangeEnd", {

        newValue: t.detail.value
    }), e.cmdMgr.complete()
}
});
return [{

        id: "parametric-content-basic-setting-size",
        label: ResourceManager.getString("plugin_right_propertybar_custom_tile_size"),
        type: HSFPConstants.PropertyBarType.ThirdLevelNode,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
        items: g.ParametricModelPropertyBarUtil.getSizePropertyItems(this.entity)
    }, {

    id: "parametric-content-basic-setting-position",
    label: ResourceManager.getString("plugin_propertybar_position_setting"),
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    items: [{

            id: "parametric-content-basic-setting-plugin_elevation",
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
    controller: t,
    value: this.entity.z
}
}, {

id: "parametric-content-basic-setting-axis",
type: HSFPConstants.PropertyBarType.AxialRotation,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
data: {

    label: ResourceManager.getString("plugin_propertybar_axial_rotation"),
    valueData: [g.ParametricModelPropertyBarUtil.convertAngle(this.entity.XRotation), g.ParametricModelPropertyBarUtil.convertAngle(this.entity.ZRotation), g.ParametricModelPropertyBarUtil.convertAngle(this.entity.YRotation)],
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

            case d.CircleSelectorColorType.RED:
            o = "onRedAxisValueChange", a = 0;
            break;
            case d.CircleSelectorColorType.BLUE:
            o = "onBlueAxisValueChange", a = 1;
            break;
            case d.CircleSelectorColorType.GREEN:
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

            case d.CircleSelectorColorType.RED:
            o = "onRedAxisValueChangeEnd", a = 0;
            break;
            case d.CircleSelectorColorType.BLUE:
            o = "onBlueAxisValueChangeEnd", a = 1;
            break;
            case d.CircleSelectorColorType.GREEN:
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

key: "_onBasicPropertyResetClick",
value: function() {

    var e = this.cmdMgr.createCommand(this.commandType, [this.entity]);
    this.cmdMgr.execute(e), this.cmdMgr.receive("onBasicPropertyReset", {
    }), this.cmdMgr.complete()
}
}, {

key: "_onValueChange",
value: function(e, t) {

    var n = this.cmdMgr.createCommand(this.commandType, [this.entity]);
    this.cmdMgr.execute(n), this.cmdMgr.receive("onValueChange", {

        node: e,
        newValue: t
    }), this.cmdMgr.complete()
}
}, {

key: "_willShowIndependentPanel",
value: function() {

    this.cmdMgr.cancel()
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
    customizedTabs: m.MenuBuilder.getInstance().getEnterpriseTabData(e)
}) : "NONE"   == =  a  &&  Object.assign(o, {

sceneType: "material",
customizedTabs: m.MenuBuilder.getInstance().getEnterpriseTabData(e)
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
    return C(C({

        seekId: t.value,
        replaceDisabled: o  ||  i  &&  "FIXED"   == =  i
    }, p.PropertyTreeParseUtil.getMaterialInfoByVariableName(e, l)), {
}, {

updateMaterialInfo: function() {

    return p.PropertyTreeParseUtil.getMaterialInfoByVariableName(e, l)
},
onReplaceBtnClick: function() {

    n._willShowIndependentPanel();
    var o = a.createCommand(HSFPConstants.CommandType.ChangeParametricContentBase, [e, t, r]);
    a.execute(o)
},
onRotateIconClick: function() {

    var t = p.PropertyTreeParseUtil.getMaterialInfoByVariableName(e, l),
    o = g.ParametricModelPropertyBarUtil.convertAngle(t.rotation + 45),
    i = a.createCommand(n.commandType, [e]);
    a.execute(i), a.receive("onMaterialRotateChange", {

        faceTags: new u.HSCore.Model.ParametricModelDecorator(e).getFacesInfoByVariableName(l),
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

        faceTags: new u.HSCore.Model.ParametricModelDecorator(e).getFacesInfoByVariableName(l),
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

        faceTags: new u.HSCore.Model.ParametricModelDecorator(e).getFacesInfoByVariableName(l),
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

        faceTags: new u.HSCore.Model.ParametricModelDecorator(e).getFacesInfoByVariableName(l),
        newValue: t
    }), a.complete()
}
},
onPositionReset: function() {

    var o = a.createCommand(n.commandType, [e]);
    a.execute(o), a.receive("onMaterialPositionReset", {

        node: t,
        faceTags: new u.HSCore.Model.ParametricModelDecorator(e).getFacesInfoByVariableName(l)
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

        faceTags: new u.HSCore.Model.ParametricModelDecorator(e).getFacesInfoByVariableName(l),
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

        faceTags: new u.HSCore.Model.ParametricModelDecorator(e).getFacesInfoByVariableName(l),
        newValue: t,
        lockRatio: n
    }), a.complete()
}
},
onScaleReset: function() {

    var o = a.createCommand(n.commandType, [e]);
    a.execute(o), a.receive("onMaterialScaleReset", {

        node: t,
        faceTags: new u.HSCore.Model.ParametricModelDecorator(e).getFacesInfoByVariableName(l)
    }), a.complete()
}
})
}
}, {

key: "_onBoolInputDataChange",
value: function(e, t) {

    var n = HSApp.App.getApp().cmdManager,
    a = n.createCommand(this.commandType, [this.entity]);
    n.execute(a), n.receive("onBoolInputDataChange", {

        node: e.boolInputData,
        newValue: t
    }), n.complete()
}
}, {

key: "_onProfileReplaceClick",
value: function(e) {

    var t = {
    };
this.entity.metadata.isFromEnterprise  &&  Object.assign(t, {

    sceneType: "hardcover_params_backdrop_profile"
}), this._willShowIndependentPanel();
var n = self.cmdMgr.createCommand(HSFPConstants.CommandType.ChangeParametricContentBase, [this.entity, e, t]);
self.cmdMgr.execute(n)
}
}, {

key: "_onResetClick",
value: function(e) {

    var t = [],
    n = function(e) {

        var a, o = h(e);
        try {

            for (o.s(); !(a = o.n()).done;) {

                var i = a.value;
                i  &&  i.type  &&  "MATERIIAL"   == =  i.type ? t.push(i.name) : i.children  &&  Array.isArray(i.children)  &&  i.children.length > 0  &&  n(i.children)
            }
    } catch (e) {

    o.e(e)
} finally {

o.f()
}
};
n(e.children);
var a = [];
if (t.length > 0) {

    var o, i = h(t);
    try {

        for (i.s(); !(o = i.n()).done;) {

            var l = o.value,
            s = new u.HSCore.Model.ParametricModelDecorator(this.entity).getFacesInfoByVariableName(l);
            a.push.apply(a, (0, r.default)(s))
        }
} catch (e) {

i.e(e)
} finally {

i.f()
}
}
var c = this.cmdMgr.createCommand(this.commandType, [this.entity]);
this.cmdMgr.execute(c), this.cmdMgr.receive("onReset", {

    node: e,
    faceTags: a
}), this.cmdMgr.complete()
}
}, {

key: "getSceneType",
value: (t = (0, i.default)(o.default.mark((function e(t) {

    var n;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = this.catalogPlugin.BaseApiManager.dataManager, e.next = 1, n.getReplaceContentSceneType({

                jid: null  ==  t ? void 0 : t.seekId
            }).then((function(e) {

            return (null  ==  e ? void 0 : e.result)  ||  "hardcover_params_backdrop_inner"
        }));
    case 1:
    return e.abrupt("return", e.sent);
    case 2:
    case "end":
    return e.stop()
}
}), e, this)
}))), function(e) {

return t.apply(this, arguments)
})
}, {

key: "_onReplaceSubpartClick",
value: (e = (0, i.default)(o.default.mark((function e(t, n) {

    var a, i, r, l, s, c, u, p, d;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return i = HSApp.App.getApp().cmdManager, this._willShowIndependentPanel(), r = null  ==  n ? void 0 : n.limitType, l = {
            }, r  &&  ("INTERVAL"   == =  r  ||  "OPTIONS"   == =  r ? Object.assign(l, {

            sceneType: "hardcover_params_backdrop_inner",
            parentModelId: t.metadata.aliModelId,
            eId: n.eId,
            customizedTabs: m.MenuBuilder.getInstance().getEnterpriseTabData(t)
        }) : "NONE"   == =  r  &&  Object.assign(l, {

        sceneType: "hardcover_params_backdrop_inner",
        customizedTabs: m.MenuBuilder.getInstance().getEnterpriseTabData(t)
    })), s = HSApp.App.getApp().catalogManager, c = s.getProductBySeekIdSync(n.value.toString(), void 0), e.next = 1, this.getSceneType(c);
case 1:
if (d = e.sent) {

    e.next = 2;
    break
}
d = "hardcover_params_backdrop_inner";
case 2:
u = d, Object.assign(l, {

    categoryId: null  ==  c  ||  null   == =  (a = c.categories)  ||  void 0   == =  a ? void 0 : a[0],
    sceneType: u
}), p = i.createCommand(HSFPConstants.CommandType.ChangeParametricContentBase, [t, n, l]), i.execute(p);
case 3:
case "end":
return e.stop()
}
}), e, this)
}))), function(t, n) {

return e.apply(this, arguments)
})
}]);
var e,
t
}()
}
