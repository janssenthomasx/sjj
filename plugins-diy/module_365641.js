/**
 * Module: module_365641
 * Original ID: 365641
 */

(e, t, n) => {

    "use strict";
    var a,
    o,
    i,
    r,
    l,
    s,
    c,
    d = n(283673),
    u = d(n(797560)),
    p = n(837936),
    g = d(n(783599)),
    f = d(n(856637)),
    h = d(n(404753)),
    m = d(n(183617)),
    y = d(n(404865)),
    v = d(n(69231)),
    C = d(n(779135)),
    b = d(n(347650)),
    S = (d(n(445267)), d(n(111299))),
    w = d(n(663435)),
    I = d(n(651951)),
    M = d(n(945776)),
    A = d(n(437176)),
    T = d(n(745031)),
    x = d(n(289687)),
    E = d(n(414504)),
    k = d(n(627037)),
    P = d(n(99704)),
    H = d(n(423504));
    a = "hsw.plugin.customizedmodeling",
    o = HSApp.Util.Core.define(a),
    i = "customizedModeling.groupEdit.doNotShowLivehint",
    r = "customizedModeling.drawingctrl.doNotShowLivehint",
    l = "customizedModeling.viewoptions.doNotShowPopup",
    s = "customizedModeling.offline",
    c = {

        Null: "null",
        Mult: "mult",
        Line: "line",
        Rect: "rect",
        Group: "group",
        Lightband: "lightband",
        Molding: "molding",
        Content: "content",
        GuideLine: "guideLine",
        LightSlot: "lightSlot",
        Text: "text"
    },
o.ModelingMsgHandler = {

    _lightBandFlipIndex: 0,
    _items: [{

            type: PropertyBarControlTypeEnum.space
        }],
_rightItems: [{

        type: PropertyBarControlTypeEnum.space
    }],
selectionType: c.Null,
_currectCamera: 0,
_toolIconFileName: "",
_toolName: "",
currectRoomHeight: 0,
_isSnapFromMode: !1,
_isGroupEditMode: !1,
_groupEditLevel: 0,
lastMessage: void 0,
activeCommand: "",
_profileData: void 0,
_localStorage: new HSApp.Util.Storage(a + ".modelingMsgHandler"),
ceilingCameraMode: {

    _3D: 0,
    _Ortho: 1
},
featureWallCameraMode: {

    _3D: 0,
    _Ortho: 1
},
isShowCadImportLiveHint: !0,
isShowCeilingGenerateLiveHint: !0,
disableUnit: !1,
getStatusBarItemsForCommand: function() {

    return this._items
},
getRightItemsForCommand: function() {

    return o.UI.isModelingCeiling(),
    void 0  ! ==   this._rightItemsFunction ? [] : [{

            type: PropertyBarControlTypeEnum.space
        }]
},
_updateDisplayUnit: function(e, t) {

    var n = HSApp.App.getApp().floorplan;
    appSettingsUtil.defaultDisplayLengthUnit = e,
    n.displayLengthUnit = e,
    appSettingsUtil.defaultDisplayLengthDigits = t[e].digits,
    n.displayLengthPrecisionDigits = t[e].digits;
    var a = e   == =  HSCore.Util.Unit.LengthUnitTypeEnum.inch ? 0 : 2;
    appSettingsUtil.defaultDisplayAreaDigits = a,
    n.displayAreaPrecisionDigits = a;
    var o = e   == =  HSCore.Util.Unit.LengthUnitTypeEnum.inch ? HSCore.Util.Unit.AreaUnitTypeEnum.foot : HSCore.Util.Unit.AreaUnitTypeEnum.meter;
    appSettingsUtil.defaultDisplayAreaUnit = o,
    n.displayAreaUnit = o,
    appSettingsUtil.save()
},
_createUnitMap: function() {

    var e = "command.measure"   == =  this.activeCommand ? [6,
        4,
        3,
        3] : [3,
        1,
        0,
        0],
    t = {
    };
return t[HSCore.Util.Unit.LengthUnitTypeEnum.meter] = {

    digits: e[0],
    showUnitStr: !0
},
t[HSCore.Util.Unit.LengthUnitTypeEnum.centimeter] = {

    digits: e[1],
    showUnitStr: !0
},
t[HSCore.Util.Unit.LengthUnitTypeEnum.millimeter] = {

    digits: e[2],
    showUnitStr: !0
},
t[HSCore.Util.Unit.LengthUnitTypeEnum.inch] = {

    digits: e[3],
    showUnitStr: !1
},
t
},
_generateUnitDropDownItm: function(e) {

    var t = [{

            id: HSCore.Util.Unit.LengthUnitTypeEnum.meter,
            label: ResourceManager.getString("setting_m")
        },
    {

        id: HSCore.Util.Unit.LengthUnitTypeEnum.centimeter,
        label: ResourceManager.getString("setting_cm")
    },
{

    id: HSCore.Util.Unit.LengthUnitTypeEnum.millimeter,
    label: ResourceManager.getString("setting_mm")
}],
n = HSApp.App.getApp().floorplan.displayLengthUnit;
return [{

        type: PropertyBarControlTypeEnum.dropDownList,
        id: "unitDropdown",
        data: {

            prompt: ResourceManager.getString("setting_measurement_unit"),
            options: t,
            defaultKey: n,
            onchange: function(t) {

                this._updateDisplayUnit(t, e)
            }.bind(this)
    }
}]
},
getUnitDropDownItm: function() {

    var e = this._createUnitMap(),
    t = this._generateUnitDropDownItm(e),
    n = HSApp.App.getApp().floorplan;
    return this._updateDisplayUnit(n.displayLengthUnit, e),
    t
},
getFixedUnitItem: function(e) {

    return [{

            type: PropertyBarControlTypeEnum.dropDownList,
            id: "unitDropdown",
            data: {

                prompt: e,
                options: [{

                        id: HSCore.Util.Unit.LengthUnitTypeEnum.centimeter,
                        label: e
                    }],
            defaultKey: e
        }
}]
},
generateRenderModeDropDownItm: function() {

    var e = [{

            id: "togglefacewireframemode",
            label: ResourceManager.getString("plugin_customized_toolbar_toggleFaceWireframeMode"),
            hotKey: "Alt+2",
            icon: I.default,
            iconHover: M.default,
            iconActive: P.default
        },
    {

        id: "togglefacewireframematerialmode",
        label: ResourceManager.getString("plugin_customized_toolbar_toggleFaceWireframeMaterialMode"),
        hotKey: "Alt+3",
        icon: A.default,
        iconHover: T.default,
        iconActive: k.default
    },
{

    id: "togglewireframemode",
    label: ResourceManager.getString("plugin_customized_toolbar_toggleWireframeMode"),
    hotKey: "Alt+4",
    icon: x.default,
    iconHover: E.default,
    iconActive: H.default
}],
t = HSApp.App.getApp().appSettings.viewRenderingMode  ||  "togglefacewireframemode";
return [{

        type: PropertyBarControlTypeEnum.dropDownList,
        id: "toggleFrameModeDropDown",
        order: 20,
        data: {

            options: e,
            width: 132,
            defaultKey: t,
            onchange: function(e) {

                HSApp.App.getApp().appSettings.viewRenderingMode = e,
                o.UI.postUIMessage("command." + e, "start"),
                HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Customize, "customized_" + e + "_event")
            }
    }
}]
},
_getMoldingMaterialType: function(e) {

    var t = new HSCatalog.ContentType(e.contentType._types),
    n = HSCatalog.DefaultItemTypeEnum.CorniceMaterial;
    return (t.isTypeOf(HSCatalog.ContentTypeEnum.Baseboard)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.Decoline))  &&  (n = HSCatalog.DefaultItemTypeEnum.BaseboardMaterial),
    n
},
_createMoldingMsgData: function(e, t) {

    var n = t[0];
    e  &&  e.userFreeData  &&  e.userFreeData.materialMeta  &&  ((n = e.userFreeData.materialMeta).contentType  &&  n.contentType instanceof HSCatalog.ContentType ? n.contentTypeString = n.contentType.getTypeString() : n.contentTypeString  &&  (n.contentType = new HSCatalog.ContentType(n.contentTypeString)));
    var a = {
    };
a.data = _.cloneDeep(e),
a.data.contentType = e.contentType.getTypeString(),
a.materialData = HSCore.Material.Util.getMaterialDataObjectFromCatalogMeta(n).toJson();
var o = n.textureURI  ||  n.textureUrl;
o  &&  HSApp.Util.Url.isCrossOriginUrl(o)  &&  (o = HSApp.Util.Url.useCORSProxy(o)),
a.textureUrl = o;
var i = e.normalTexture;
return i  &&  HSApp.Util.Url.isCrossOriginUrl(i)  &&  (i = HSApp.Util.Url.useCORSProxy(i)),
a.normalTextureUrl = i,
a
},
_getCeilingDefaultMoldingInfo: function() {

    var e = this,
    t = HSApp.App.getApp();
    return Promise.all([t.catalogManager.getDefaultItem(HSCatalog.DefaultItemTypeEnum.Cornice), t.catalogManager.getDefaultItem(HSCatalog.DefaultItemTypeEnum.CorniceMaterial)]).then((function(t) {

        return e._createMoldingMsgData(t[0], [t[1]])
    }))
},
onCatalogItemClicked: function(e) {

    HSApp.App.getApp();
    var t = this._getMoldingMaterialType(e);
    switch (this.activeCommand) {

        case "command.molding":
        case "command.selection":
        var n = HSApp.App.getApp();
        Promise.all([n.catalogManager.getDefaultItem(t)]).then(function(t) {

            var n = this._createMoldingMsgData(e, t);
            this.showmoldingPropertybar(e), o.UI.postUIMessage("command.molding", "profileInput", n)
        }.bind(this));
    break;
    case "command.addcontent":
    Promise.all([n.catalogManager.getDefaultItem(t)]).then(function(t) {

        var n = this._createMoldingMsgData(e, t);
        this.showContentPropertybar(e), o.UI.postUIMessage("command.addcontent", "profileInput", n), o.UI.hideCatalog()
    }.bind(this));
break;
case "command.generateCeiling":
Promise.all([n.catalogManager.getDefaultItem(t)]).then(function(t) {

    var n = this._createMoldingMsgData(e, t),
    a = !!n.data.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Cornice);
    !0   == =  this.ceilMoldingCatalog  &&  !1   == =  this.lightMoldingCatalog  &&  (y.default.updateMoldingOnCeiling({

        profile: n.data.profileHigh  ||  n.data.profile,
        flip: a
    }), document.getElementsByClassName("plugin_customizedModeling_molding_profile_5")[0].getElementsByTagName("img")[0].src = n.data.thumbnail, this.ceilingMoldingData = n, o.UI.postUIMessage("command.generateCeiling", "updateParameters", this._getGenerateCeilingMsgData())), !1   == =  this.ceilMoldingCatalog  &&  !0   == =  this.lightMoldingCatalog  &&  (y.default.updateMoldingOnLightSlot({

    profile: n.data.profileHigh  ||  n.data.profile,
    flip: a
}), document.getElementsByClassName("plugin_customizedModeling_molding_profile_6")[0].getElementsByTagName("img")[0].src = n.data.thumbnail, this.slotMoldingData = n, o.UI.postUIMessage("command.generateCeiling", "updateParameters", this._getGenerateCeilingMsgData()))
}.bind(this))
}
},
_get2DProjectionItems: function() {

    return [{

            id: "plugin_customizedModeling_planeProjection_complete",
            type: PropertyBarControlTypeEnum.button,
            data: {

                disabled: !1,
                text: ResourceManager.getString("plugin_customizedModeling_return_to_3d"),
                primary: "btn-primary",
                onclick: function() {

                    o.UI.postUIMessage("command.endPlaneProjection", "start", {
                    })
            }
    }
}]
},
_stepOutGroupEdit: function() {

    o.UI.postUIMessage("command.group", "returnLast", {
    }),
this._isGroupEditMode = !1,
this._groupEditLevel = 0,
o.UI._in2DMode  ||  o.UI.enableToolbarItem("plugin_customized_toolbar_exit"),
o.UI.contextualToolPlugin.refresh()
},
_stepOutCurrentGroupItem: function() {

    o.UI.postUIMessage("command.group", "returnLast", {
    }),
0  !=  --this._groupEditLevel  ||  (this._isGroupEditMode = !1, o.UI._in2DMode)  ||  o.UI.enableToolbarItem("plugin_customized_toolbar_exit"),
o.UI.contextualToolPlugin.refresh()
},
_getInGroupEditItem: function() {

    var e = this;
    return [{

            id: "plugin_customizedModeling_groupEdit_complete",
            type: PropertyBarControlTypeEnum.button,
            data: {

                disabled: !1,
                text: ResourceManager.getString("plugin_customizedModeling_groupEdit_complete_button"),
                primary: "btn-primary",
                onclick: function() {

                    e._stepOutCurrentGroupItem()
                }
        }
},
{

    id: "plugin_customizedModeling_groupEdit_returnLast",
    type: PropertyBarControlTypeEnum.button,
    data: {

        disabled: !1,
        text: ResourceManager.getString("plugin_customizedModeling_groupEdit_returnLast_button"),
        primary: "btn-primary",
        onclick: function() {

            e._stepOutCurrentGroupItem()
        }
}
}]
},
_getCurrectToolItem: function() {

    if (""   == =  this._toolIconFileName) return [];
    var e = "plugin/customizedmodeling/res/ImgCustomizedModeling/" + this._toolIconFileName;
    return [{

            type: PropertyBarControlTypeEnum.image,
            id: "plugin_customizedModeling_currect_tool",
            data: {

                src: e,
                name: this._toolName
            }
    }]
},
_refreshContextualTool: function(e, t, n) {

    var a = this._getCurrectToolItem(),
    i = [{

            type: PropertyBarControlTypeEnum.arrowDivider,
            data: {

                className: "plugin_customizedModeling_arrowDivider"
            }
    }];
e.xInsertCollection(0, i),
e.xInsertCollection(0, a),
o.UI._in2DMode  &&  (e = e.concat(this._get2DProjectionItems()));
var r = this.generateRenderModeDropDownItm();
e.xInsertCollection(0, r),
e.forEach((function(e, t) {

    e.order = 50 + t
})),
this._removeItems(e),
this._items = e,
this._rightItemsFunction = this._showCameraSwitchRadioButton,
o.UI.contextualToolPlugin.refresh()
},
_removeItems: function(e) {

    var t = e.length;
    e[t - 1].type   == =  PropertyBarControlTypeEnum.divider  ||  e[t - 1].type   == =  PropertyBarControlTypeEnum.arrowDivider ? e.splice(t - 1, 1) : e[t - 2].type   == =  PropertyBarControlTypeEnum.divider  &&  e[t - 1].type   == =  PropertyBarControlTypeEnum.arrowDivider  &&  e.splice(t - 2, 1)
},
_onEscapeKeyPassed: function() {

    o.UI.postUIMessage("command.onKeyPassed", "escape", {
    })
},
_onUndeStart: function() {

    o.UI.postUIMessage("command.undo", "start")
},
_onUserInput: function(e) {

    this.lastMessage = {

        command: this.activeCommand,
        id: e
    }
},
showDistanceInput: function(e) {

    var t = this;
    e = e  ||  !1;
    var n = [{

            id: "plugin_property_tool_input",
            type: PropertyBarControlTypeEnum.lengthInput,
            data: {

                name: "plugin_property_tool_input",
                label: ResourceManager.getString("plugin_customized_toolbar_distance"),
                options: {

                    readOnly: !e,
                    includeUnit: !this.disableUnit,
                    enableFocus: !0
                },
            numberOnly: !1,
            hasSpinner: !1,
            value: 0,
            onKeyDown: function(e) {

                switch ((e = e  ||  window.event).keyCode) {

                    case 13:
                    var n = t.getInputWidgetById("plugin_property_tool_input"),
                    a = 100 * n.getValue();
                    if (isNaN(a)) return;
                    a = n.isNegative ? -a : a,
                    o.UI.postUIMessage(t.activeCommand, "userInput", a),
                    o.UI.focusEditFrame();
                    break;
                    case 27:
                    t._onEscapeKeyPassed();
                    break;
                    case 90:
                    e.ctrlKey  &&  t._onUndeStart()
                }
        }
}
}];
this._refreshContextualTool(n)
},
getDistaceInputItems: function(e) {

    var t = this;
    return [{

            id: e  ||  "plugin_property_tool_input",
            type: PropertyBarControlTypeEnum.lengthInput,
            label: ResourceManager.getString("plugin_customized_toolbar_distance"),
            data: {

                name: e  ||  "plugin_property_tool_input",
                isFocus: !1,
                options: {

                    rules: {

                        range: {

                            min: .001,
                            max: 1 / 0
                        },
                    positiveOnly: !0
                },
            includeUnit: !this.disableUnit,
            readOnly: !1,
            enableFocus: !0
        },
    value: 0,
    onKeyDown: function(e) {

        switch ((e = e  ||  window.event).keyCode) {

            case 13:
            var n = C.default.findInputInPropertyPlane("plugin_property_tool_input");
            if (!n) return;
            var a = parseFloat(n.value);
            if (a  /=  10, isNaN(a)) return;
            o.UI.postUIMessage(t.activeCommand, "userInput", a),
            o.UI.focusEditFrame();
            break;
            case 27:
            t._onEscapeKeyPassed();
            break;
            case 90:
            e.ctrlKey  &&  t._onUndeStart()
        }
}
}
}]
},
showPolygonProperty: function(e, t) {

    var n = this;
    t  &&  (o.UI.edgeInputReadOnly = !1);
    var a = function(e) {

        var t = this.getInputWidgetById("plugin_customizedModeling_input_polygon_radius"),
        n = this.getInputWidgetById("plugin_customizedModeling_input_edges");
        if (!t  ||  !n) return "";
        var a,
        o = 100 * t.getValue();
        return a = e  &&  "up"  ==  e.key ? n.getValue() + 1 : e  &&  "down"  ==  e.key ? 3  ==  n.getValue() ? 3 : n.getValue() - 1 : n.getValue(),
        o = t.isNegative ? -o : o,
        a = n.isNegative ? -a : a,
        !isNaN(o)  &&  o  ||  (o = 0),
        !isNaN(a)  &&  a  ||  (a = 6),
        o.toString() + ", " + a.toString()
    }.bind(this),
i = function(e) {

    switch ((e = e  ||  window.event).keyCode) {

        case 13:
        var t = a();
        if (!t) return;
        return o.UI.postUIMessage(n.activeCommand, "userInput", t),
        !0;
        case 27:
        return n._onEscapeKeyPassed(),
        !0;
        case 90:
        return e.ctrlKey  &&  n._onUndeStart(),
        !0;
        default:
        return !1
    }
},
r = [{

        id: "plugin_customizedModeling_input_polygon_radius",
        type: PropertyBarControlTypeEnum.lengthInput,
        data: {

            name: "plugin_customizedModeling_input_polygon_radius",
            label: ResourceManager.getString("plugin_customizedModeling_input_polygon_radius"),
            options: (0, u.default)((0, u.default)((0, u.default)({

                readOnly: !0
            }, "readOnly", !0), "includeUnit", !this.disableUnit), "enableFocus", !0),
        numberOnly: !1,
        hasSpinner: !1,
        value: 0,
        onKeyDown: function(e) {

            var t = (e = e  ||  window.event).keyCode  ||  e.which  ||  e.charCode,
            r = e.altKey;
            if (r  &&  187  ==  t) {

                if (!(l = a({

                    key: "up"
                }))) return;
            o.UI.postUIMessage(n.activeCommand, "updateGhostShape", l, !0)
        } else if (r  &&  189  ==  t) {

        if (!(l = a({

            key: "down"
        }))) return;
    o.UI.postUIMessage(n.activeCommand, "updateGhostShape", l, !0)
} else if (!i(e)  &&  9   == =  e.keyCode) {

var l;
if ($(".plugin_customizedModeling_input_polygon_radius input").attr("tabindex", 223), $(".plugin_customizedModeling_input_edges input").attr("tabindex", 224), !(l = a())) return;
o.UI.postUIMessage(n.activeCommand, "updateGhostShape", l, !0)
}
}
}
},
{

    id: "plugin_customizedModeling_input_edges",
    type: PropertyBarControlTypeEnum.lengthInput,
    data: {

        name: "plugin_customizedModeling_input_edges",
        label: ResourceManager.getString("plugin_customizedModeling_input_edges"),
        value: e  &&  !t ? e : 6,
        numberOnly: !0,
        options: {

            fixedUnitType: HSCore.Util.Unit.LengthUnitTypeEnum.meter,
            fixedDisplayDigits: 0,
            rules: {

                range: {

                    min: 3,
                    max: 64
                },
            positiveOnly: !0
        },
    includeUnit: !1,
    readOnly: !0,
    enableFocus: !1
},
hasSpinner: !1,
onKeyDown: function(e) {

    var t = (e = (e = e  ||  window.event)  ||  window.event).keyCode  ||  e.which  ||  e.charCode,
    r = e.altKey;
    if (r  &&  187  ==  t) {

        if (!(l = a({

            key: "up"
        }))) return;
    o.UI.postUIMessage(n.activeCommand, "updateGhostShape", l, !0)
} else if (r  &&  189  ==  t) {

if (!(l = a({

    key: "down"
}))) return;
o.UI.postUIMessage(n.activeCommand, "updateGhostShape", l, !0)
} else if (!i(e)  &&  9   == =  e.keyCode) {

var l;
if ($(".plugin_customizedModeling_input_edges input").attr("tabindex", 223), $(".plugin_customizedModeling_input_polygon_radius input").attr("tabindex", 224), !(l = a())) return;
o.UI.postUIMessage(n.activeCommand, "updateGhostShape", l, !0)
}
}
}
}];
this._refreshContextualTool(r)
},
showRotateInput: function() {

    var e = this,
    t = [{

            id: "plugin_customizedModeling_input_rotate",
            type: PropertyBarControlTypeEnum.lengthInput,
            data: {

                name: "plugin_customizedModeling_input_rotate",
                label: ResourceManager.getString("plugin_customizedModeling_input_rotate"),
                value: 0,
                options: {

                    rules: {

                        range: {

                            min: -1 / 0,
                            max: 1 / 0
                        },
                    regExpress: /^[0-9]*$/
                },
            includeUnit: !1,
            readOnly: !0,
            enableFocus: !0
        },
    onKeyDown: function(t) {

        switch ((t = t  ||  window.event).keyCode) {

            case 13:
            var n = e.getInputWidgetById("plugin_customizedModeling_input_rotate").getValue();
            if (isNaN(n)) return;
            o.UI.postUIMessage(e.activeCommand, "inputAngle", n),
            o.UI.focusEditFrame();
            break;
            case 27:
            e._onEscapeKeyPassed()
        }
}
}
}];
this._refreshContextualTool(t)
},
showLightSlotInput: function() {

    return []
},
_createFrontCeilingFaceItems: function(e, t) {

    var n = this,
    a = this;
    a.currentCeilingOffsetWidth = e,
    a.currentCeilingCornerRadius = t;
    var i = [],
    r = "plugin_customizedModeling_input_ceilingWidthSlider",
    l = "plugin_customizedModeling_input_ceilingWidthInput",
    s = "plugin_customizedModeling_ceiling_radius_label",
    c = "plugin_customizedModeling_input_ceilingRadiusSlider",
    d = "plugin_customizedModeling_input_ceilingRadiusInput",
    u = C.default.createLabel("plugin_customizedModeling_input_ceilingWidthLabel", "plugin_customizedModeling_ceiling_width_label");
    i.push(u);
    var p = C.default.createDivider();
    i.push(p);
    var g = C.default.createSlider(r, {

        range: {

            min: 10 * Math.floor(Math.abs(this.defaultCeilingOffsetWidth)),
            max: 10 * Math.ceil(this.maxOffset)
        },
    options: {

        dimension: {

            show: !0
        },
    showRangeline: !0,
    disabled: !1
}
});
g.data.value = e ? 10 * Math.abs(e) : 10 * Math.abs(a.currentCeilingOffsetWidth),
g.data.onValueChange = function(e) {

    a.currentCeilingOffsetWidth = -parseFloat(e.detail.value) / 10,
    a.getContextualToolItemById(l).setValue(e.detail.value),
    y.default.updateOffsetRadius(a.currentCeilingOffsetWidth, a.currentCeilingCornerRadius)
},
g.data.onValueChangeEnd = function(e) {

    a.currentCeilingOffsetWidth = -parseFloat(e.detail.value) / 10,
    a.getContextualToolItemById(l).setValue(e.detail.value),
    o.UI.postUIMessage(a.activeCommand, "updateParameters", a._getGenerateCeilingMsgData())
},
i.push(g);
var f = C.default.createNumberInput(l, {

    readOnly: !1,
    numberOnly: !0,
    range: {

        min: 10 * Math.floor(Math.abs(this.defaultCeilingOffsetWidth)),
        max: 10 * Math.ceil(Math.abs(this.maxOffset))
    }
});
f.data.value = e ? 10 * Math.abs(e) : 10 * Math.abs(a.currentCeilingOffsetWidth),
f.data.onValueChangeEnd = function(e) {

    a.currentCeilingOffsetWidth = -parseFloat(e) / 10,
    a.currentCeilingOffsetWidth < Math.floor(Math.abs(this.defaultCeilingOffsetWidth))  ||  a.currentCeilingOffsetWidth > Math.ceil(Math.abs(this.maxOffset))  ||  (a.getContextualToolItemById(r).setValue(e), y.default.updateOffsetRadius(a.currentCeilingOffsetWidth, a.currentCeilingCornerRadius), o.UI.postUIMessage(a.activeCommand, "updateParameters", a._getGenerateCeilingMsgData()))
},
i.push(f);
var h = C.default.createCheckBox("plugin_customizedModeling_input_ceilingRadiusLabel", s, s, {

    status: a.ceilingChecked ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked,
    disable: a.ceilingRadiusCheckDisable,
    popover: a.ceilingRadiusCheckDisable ? {

        placement: "top",
        trigger: "hover",
        text: "plugin_customizedModeling_check_autoceiling_radius_popover"
    } : void 0
});
h.data.onclick = function(e) {

    a.currentCeilingCornerRadius = e.target.checked ? 20 : 0,
    a.ceilingChecked = e.target.checked,
    y.default.updateOffsetRadius(a.currentCeilingOffsetWidth, a.currentCeilingCornerRadius),
    o.UI.postUIMessage(a.activeCommand, "updateParameters", a._getGenerateCeilingMsgData());
    var t = a.getContextualToolItemById(c),
    n = a.getContextualToolItemById(d);
    t.setValue(10 * a.currentCeilingCornerRadius),
    t.setDisable(!e.target.checked),
    n.updateMinValue(10 * a.currentCeilingCornerRadius),
    n.setValue(10 * a.currentCeilingCornerRadius),
    n.setDisable(!e.target.checked)
},
i.push(h),
i.push(C.default.createDivider());
var m = C.default.createSlider(c, {

    range: {

        min: 200,
        max: 10 * Math.ceil(a.maxRadius)
    },
options: {

    dimension: {

        show: !0
    },
showRangeline: !0,
disabled: !a.ceilingChecked
}
});
m.data.value = 10 * a.currentCeilingCornerRadius  ||  0,
m.data.onValueChange = function(e) {

    a.ceilingChecked  &&  (a.currentCeilingCornerRadius = parseFloat(e.detail.value) / 10, a.getContextualToolItemById(d).setValue(e.detail.value), y.default.updateOffsetRadius(a.currentCeilingOffsetWidth, a.currentCeilingCornerRadius))
},
m.data.onValueChangeEnd = function(e) {

    a.ceilingChecked  &&  (a.currentCeilingCornerRadius = parseFloat(e.detail.value) / 10, a.getContextualToolItemById(d).setValue(e.detail.value), o.UI.postUIMessage(a.activeCommand, "updateParameters", a._getGenerateCeilingMsgData()))
},
i.push(m);
var _ = C.default.createNumberInput(d, {

    readOnly: !a.ceilingChecked,
    numberOnly: !0,
    range: {

        min: 0,
        max: 10 * Math.ceil(this.maxRadius)
    }
});
_.data.value = 10 * a.currentCeilingCornerRadius  ||  0,
_.data.onValueChangeEnd = function(e) {

    a.ceilingChecked  &&  (a.currentCeilingCornerRadius = parseFloat(e) / 10, a.currentCeilingCornerRadius < 20  ||  a.currentCeilingCornerRadius > Math.ceil(this.maxRadius)  ||  (a.getContextualToolItemById(c).setValue(e), y.default.updateOffsetRadius(a.currentCeilingOffsetWidth, a.currentCeilingCornerRadius), o.UI.postUIMessage(a.activeCommand, "updateParameters", a._getGenerateCeilingMsgData())))
},
i.push(_);
var v = C.default.createButton("plugin_customizedModeling_ceiling_cancel", "cancel", {

    disabled: !1,
    primary: "btn-default"
});
v.data.onclick = function(e) {

    o.UI.postUIMessage(n.activeCommand, "cancel", {
    })
},
i.push(v);
var b = C.default.createButton("plugin_customizedModeling_ceiling_complete", "plugin_customizedModeling_lightslot_complete", {

    disabled: !1,
    primary: "btn-primary"
});
return b.data.onclick = function(e) {

    o.UI.postUIMessage(n.activeCommand, "complete", {
    })
},
i.push(b),
i
},
_createSideCeilingFaceItems: function(e, t) {

    var n = this,
    a = this;
    a.currentCeilingSideLength3 = e,
    a.currentCeilingSideLength4 = t;
    var i = [],
    r = "plugin_customizedModeling_input_ceilingLengthLabel_3",
    l = "plugin_customizedModeling_input_ceilingLengthInput_3",
    s = "plugin_customizedModeling_input_ceilingLengthLabel_4",
    c = "plugin_customizedModeling_input_ceilingLengthInput_4",
    d = "plugin_customizedModeling_molding_profile_5",
    u = C.default.createLabel("plugin_customizedModeling_input_ceilingLengthLabel_3", "plugin_customizedModeling_ceiling_length_label_3");
    i.push(u),
    i.push(C.default.createDivider());
    var p = C.default.createSlider(r, {

        range: {

            min: 10,
            max: 700
        },
    options: {

        dimension: {

            show: !0
        },
    showRangeline: !0,
    disabled: !1
}
});
p.data.value = 10 * a.currentCeilingSideLength3  ||  10,
p.data.onValueChange = function(e) {

    a.currentCeilingSideLength3 = parseFloat(e.detail.value) / 10,
    a.getContextualToolItemById(l).setValue(e.detail.value),
    y.default.updateSideHeight(a.currentCeilingSideLength3, a.currentCeilingSideLength4)
},
p.data.onValueChangeEnd = function(e) {

    a.currentCeilingSideLength3 = parseFloat(e.detail.value) / 10,
    a.getContextualToolItemById(l).setValue(e.detail.value),
    o.UI.postUIMessage(a.activeCommand, "updateParameters", a._getGenerateCeilingMsgData())
},
i.push(p);
var g = C.default.createNumberInput(l, {

    range: {

        min: 10,
        max: 700
    },
readOnly: !1,
numberOnly: !0
});
g.data.value = 10 * a.currentCeilingSideLength3  ||  0,
g.data.onValueChangeEnd = function(e) {

    a.currentCeilingSideLength3 = parseFloat(e) / 10,
    a.getContextualToolItemById(r).setValue(e),
    y.default.updateSideHeight(a.currentCeilingSideLength3, a.currentCeilingSideLength4),
    o.UI.postUIMessage(a.activeCommand, "updateParameters", a._getGenerateCeilingMsgData())
},
i.push(g);
var f = C.default.createLabel("plugin_customizedModeling_input_ceilingLengthLabel_4", "plugin_customizedModeling_ceiling_length_label_4");
i.push(f),
i.push(C.default.createDivider());
var h = C.default.createSlider(s, {

    range: {

        min: 80,
        max: 700
    },
options: {

    dimension: {

        show: !0
    },
showRangeline: !0,
disabled: !1
}
});
h.data.value = 10 * a.currentCeilingSideLength4  ||  0,
h.data.onValueChange = function(e) {

    a.currentCeilingSideLength4 = parseFloat(e.detail.value) / 10,
    a.getContextualToolItemById(c).setValue(e.detail.value),
    y.default.updateSideHeight(a.currentCeilingSideLength3, a.currentCeilingSideLength4)
},
h.data.onValueChangeEnd = function(e) {

    a.currentCeilingSideLength4 = parseFloat(e.detail.value) / 10,
    a.getContextualToolItemById(c).setValue(e.detail.value),
    o.UI.postUIMessage(a.activeCommand, "updateParameters", a._getGenerateCeilingMsgData())
},
i.push(h);
var m = C.default.createNumberInput(c, {

    range: {

        min: 80,
        max: 700
    },
readOnly: !1,
numberOnly: !0
});
m.data.value = 10 * a.currentCeilingSideLength4  ||  0,
m.data.onValueChangeEnd = function(e) {

    a.currentCeilingSideLength4 = parseFloat(e) / 10,
    a.getContextualToolItemById(s).setValue(e),
    y.default.updateSideHeight(a.currentCeilingSideLength3, a.currentCeilingSideLength4),
    o.UI.postUIMessage(a.activeCommand, "updateParameters", a._getGenerateCeilingMsgData())
},
i.push(m);
var _ = C.default.createCheckBox("plugin_customizedModeling_ceiling_contain_molding_5", "plugin_customizedModeling_ceiling_contain_molding_5", "plugin_customizedModeling_ceiling_contain_molding_5", {

    status: a.moldingcheck5 ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked,
    disabled: !1
});
_.data.onclick = function(e) {

    a.moldingcheck5 = e.target.checked,
    y.default.createMoldingOnCeiling(a.moldingcheck5);
    var t = document.getElementsByClassName(d)[0].getElementsByTagName("img")[0];
    if (t.src = e.target.checked  &&  a.ceilingMoldingDefaultData  &&  a.ceilingMoldingDefaultData.data ? a.ceilingMoldingDefaultData.data.thumbnail : b.default, a.moldingSrc5 = t.src, !e.target.checked  &&  a.ceilingMoldingDefaultData) {

        var n = !!a.ceilingMoldingDefaultData.data.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Cornice);
        y.default.updateMoldingOnCeiling({

            profile: a.ceilingMoldingDefaultData.data.profileHigh  ||  a.ceilingMoldingDefaultData.data.profile,
            flip: n
        })
}
o.UI.postUIMessage(a.activeCommand, "updateParameters", a._getGenerateCeilingMsgData(a.ceilingMoldingDefaultData, void 0))
},
i.push(_);
var v = C.default.createImgButton(d, "plugin_customizedModeling_molding_profile_5", "plugin_customizedmodeling_replace_molding", {

    src: a.moldingSrc5  ||  b.default,
    disable: a.moldingcheck5
});
v.data.onclick = function(e) {

    1  ==  a.moldingcheck5  &&  a.showMoldingInCatalog(),
    a.ceilMoldingCatalog = !0,
    a.lightMoldingCatalog = !1
},
i.push(v);
var S = C.default.createCheckBox("plugin_customizedModeling_ceiling_contain_molding_6", "plugin_customizedModeling_ceiling_contain_molding_6", "plugin_customizedModeling_ceiling_contain_molding_6", {

    status: a.moldingcheck6 ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked,
    disabled: !1
});
S.data.onclick = function(e) {

    a.moldingcheck6 = e.target.checked,
    y.default.createMoldingOnLightSlot(a.moldingcheck6);
    var t = document.getElementsByClassName("plugin_customizedModeling_molding_profile_6")[0].getElementsByTagName("img")[0];
    if (t.src = e.target.checked  &&  a.slotMoldingDefaultData  &&  a.slotMoldingDefaultData.data ? a.slotMoldingDefaultData.data.thumbnail : b.default, a.moldingSrc6 = t.src, !e.target.checked  &&  a.slotMoldingDefaultData) {

        var n = !!a.slotMoldingDefaultData.data.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Cornice);
        y.default.updateMoldingOnLightSlot({

            profile: a.slotMoldingDefaultData.data.profileHigh  ||  a.slotMoldingDefaultData.data.profile,
            flip: n
        })
}
o.UI.postUIMessage(a.activeCommand, "updateParameters", a._getGenerateCeilingMsgData(void 0, a.slotMoldingDefaultData))
},
i.push(S);
var w = C.default.createImgButton("plugin_customizedModeling_molding_profile_6", "plugin_customizedModeling_molding_profile_6", "plugin_customizedmodeling_replace_molding", {

    src: a.moldingSrc6  ||  b.default,
    disable: a.moldingcheck6
});
w.data.onclick = function(e) {

    1  ==  a.moldingcheck6  &&  a.showMoldingInCatalog(),
    a.ceilMoldingCatalog = !1,
    a.lightMoldingCatalog = !0
},
i.push(w);
var I = C.default.createCheckBox("plugin_customizedModeling_ceiling_contain_Light_Trough", "plugin_customizedModeling_ceiling_Light_Trough", "plugin_customizedModeling_ceiling_Light_Trough", {

    status: !0   == =  a.lightTroughChecked  ||  void 0   == =  a.lightTroughChecked ? CCheckBox.StatusEnum.checked : CCheckBox.StatusEnum.unchecked,
    disabled: !1
});
this.ceilingHasLightSlot = !0,
I.data.onclick = function(e) {

    a.lightTroughChecked = event.target.checked,
    y.default.createLightSlot(event.target.checked),
    a.ceilingHasLightSlot = event.target.checked,
    o.UI.postUIMessage(a.activeCommand, "updateParameters", a._getGenerateCeilingMsgData())
},
i.push(I),
i.push(C.default.createDivider());
var M = C.default.createButton("plugin_customizedModeling_ceiling_cancel", "cancel", {

    disabled: !1,
    primary: "btn-default"
});
M.data.onclick = function(e) {

    o.UI.postUIMessage(n.activeCommand, "cancel", {
    })
},
i.push(M);
var A = C.default.createButton("plugin_customizedModeling_ceiling_complete", "plugin_customizedModeling_lightslot_complete", {

    disabled: !1,
    primary: "btn-primary"
});
return A.data.onclick = function(e) {

    o.UI.postUIMessage(n.activeCommand, "complete", {
    })
},
i.push(A),
i
},
showAutoCeilingProperty: function(e, t, n) {

    var a;
    a = "frontFace"   == =  e ? this._createFrontCeilingFaceItems(t.offset, t.radius) : this._createSideCeilingFaceItems(t.height1, t.height2),
    this._refreshContextualTool(a, !0, ResourceManager.getString("setting_mm"))
},
showFilletInput: function() {

    var e = this,
    t = [{

            id: "plugin_customizedModeling_input_fillet_start_distance",
            type: PropertyBarControlTypeEnum.lengthInput,
            data: {

                name: "plugin_customizedModeling_input_fillet_start_distance",
                label: ResourceManager.getString("plugin_customizedModeling_input_fillet_start_distance"),
                numberOnly: !1,
                hasSpinner: !1,
                value: 0,
                options: {

                    showTunningButtons: !1,
                    rules: {

                        positiveOnly: !0
                    },
                includeUnit: !this.disableUnit,
                readOnly: !0,
                enableFocus: !0
            },
        onKeyDown: function(t) {

            ! function(t) {

                switch ((t = t  ||  window.event).keyCode) {

                    case 13:
                    var n = 100 * e.getInputWidgetById("plugin_customizedModeling_input_fillet_start_distance").getValue();
                    return !isNaN(n)  &&  (o.UI.postUIMessage(e.activeCommand, "userInput", n), o.UI.focusEditFrame(), !0);
                    case 27:
                    return e._onEscapeKeyPassed(),
                    !0;
                    case 90:
                    t.ctrlKey  &&  e._onUndeStart()
                }
        }(t)
}
}
}];
this._refreshContextualTool(t)
},
showMeasureDistance: function() {

    this._refreshContextualTool([])
},
showOfflinePopup: function() {

    var e = this;
    this._localStorage.get(s)  ||  o.UI.showOfflinePopup((function() {

        e._localStorage.set(s, !0)
    }))
},
_stepIntoGroupEdit: function() {

    o.UI.postUIMessage("command.group", "editGroup"),
    this._isGroupEditMode = !0,
    this._groupEditLevel++,
    o.UI.disableToolbarItem("plugin_customized_toolbar_exit"),
    o.UI.contextualToolPlugin.refresh(),
    this._localStorage.get(i)  ||  o.UI.showLiveHint(ResourceManager.getString("plugin_customizedModeling_livehint_dblClick_enter_group_edit"), 5e3, (function() {

        LiveHint.hide(), this._localStorage.set(i, !0)
    }))
},
_createPopoverTooltip: function(e, t, n) {

    e.popover("destroy").popover({

        container: "body",
        trigger: "hover",
        placement: n,
        delay: {

            show: 1e3
        },
    content: t
})
},
_destroyPopoverTooltip: function(e) {

    e.popover("destroy")
},
_getSnappingPlaneHelp: function() {

    return [{

            id: "plugin_customizedModeling_snapping_plane_help",
            type: PropertyBarControlTypeEnum.imageButton,
            data: {

                src: "plugin/customizedmodeling/res/ImgCustomizedModeling/info.svg",
                onmouseenter: function() {

                    g.default.hoverCreate()
                },
            onmouseleave: function() {

                g.default.destroy()
            }
    }
}]
},
_getInvertFaceNormalItem: function() {

    var e = this;
    return [{

            id: "plugin_customizedModeling_invert_face_normal",
            type: PropertyBarControlTypeEnum.imageButton,
            data: {

                src: "plugin/customizedmodeling/res/ImgCustomizedModeling/face_invert_normal.svg",
                onclick: function(e) {

                    o.UI.postUIMessage("command.invertNormal", "start"),
                    o.UI.focusEditFrame()
                },
            oncreate: function(t, n) {

                var a = ResourceManager.getString("plugin_customizedModeling_molding_flip");
                e._createPopoverTooltip(t, a, "auto top")
            },
        ondestroy: function(t, n) {

            e._destroyPopoverTooltip(t)
        }
}
}]
},
showLineLength: function(e) {

    var t = [{

            id: "plugin_property_LineLength",
            type: PropertyBarControlTypeEnum.lengthInput,
            data: {

                name: "plugin_property_LineLength",
                label: ResourceManager.getString("plugin_customizedModeling_input_length"),
                hasSpinner: !1,
                value: e.length,
                options: {

                    showTunningButtons: !1,
                    includeUnit: !this.disableUnit,
                    readOnly: !0,
                    enableFocus: !0
                }
        }
}],
n = (e.isBackground, []);
n.xInsertCollection(0, []),
n.xInsertCollection(0, t),
this._refreshContextualTool(n)
},
showRectDimension: function(e) {

    var t = [{

            id: "plugin_property_RectLength",
            type: PropertyBarControlTypeEnum.lengthInput,
            data: {

                name: "plugin_property_RectLength",
                label: ResourceManager.getString("plugin_customizedModeling_input_length"),
                hasSpinner: !1,
                value: e.length,
                options: {

                    showTunningButtons: !1,
                    includeUnit: !this.disableUnit,
                    readOnly: !0,
                    enableFocus: !0
                }
        }
},
{

    id: "plugin_property_RectWidth",
    type: PropertyBarControlTypeEnum.lengthInput,
    data: {

        name: "plugin_property_RectWidth",
        label: ResourceManager.getString("plugin_customizedModeling_input_width"),
        hasSpinner: !1,
        value: e.width,
        options: {

            showTunningButtons: !1,
            includeUnit: !this.disableUnit,
            readOnly: !0,
            enableFocus: !1
        }
}
}],
n = [];
e.isBackground  ||  (n = [], e.canGroup  &&  (n.xInsertCollection(0, []), o.UI.enableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_group"), o.UI.disableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_ungroup")), n.xInsertCollection(0, []), e.canSnapPlane  &&  n.xInsertCollection(0, [])),
n.xInsertCollection(3, t),
this._refreshContextualTool(n)
},
_getGroupDimensionItems: function(e) {

    return [{

            id: "plugin_property_GroupLength",
            type: PropertyBarControlTypeEnum.lengthInput,
            data: {

                name: "plugin_property_GroupLength",
                label: ResourceManager.getString("plugin_customizedModeling_input_length"),
                hasSpinner: !1,
                value: e.length,
                options: {

                    showTunningButtons: !1,
                    includeUnit: !this.disableUnit,
                    readOnly: !0,
                    enableFocus: !0
                }
        }
},
{

    id: "plugin_property_GroupWidth",
    type: PropertyBarControlTypeEnum.lengthInput,
    data: {

        name: "plugin_property_GroupWidth",
        label: ResourceManager.getString("plugin_customizedModeling_input_width"),
        hasSpinner: !1,
        value: e.width,
        options: {

            showTunningButtons: !1,
            includeUnit: !this.disableUnit,
            readOnly: !0,
            enableFocus: !1
        }
}
},
{

    id: "plugin_property_GroupHeight",
    type: PropertyBarControlTypeEnum.lengthInput,
    data: {

        name: "plugin_property_GroupHeight",
        label: ResourceManager.getString("plugin_customizedModeling_input_height"),
        hasSpinner: !1,
        value: e.height,
        options: {

            showTunningButtons: !1,
            includeUnit: !this.disableUnit,
            readOnly: !0,
            enableFocus: !1
        }
}
}]
},
_showUngroupItems: function(e) {

    var t = [];
    t.xInsertCollection(0, []),
    o.UI.enableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_ungroup"),
    o.UI.disableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_group"),
    t.xInsertCollection(0, []),
    t.xInsertCollection(0, []),
    t.xInsertCollection(0, this._getGroupDimensionItems(e)),
    this._refreshContextualTool(t)
},
_showMultSelection: function(e) {

    var t = [];
    e.allBackground  ||  (t = [], e.canGroup  &&  (t.xInsertCollection(0, []), o.UI.enableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_group"), o.UI.disableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_ungroup")), t.xInsertCollection(0, []), e.haveCanSnappingPlane  &&  (e.haveSnappingPlane  &&  !e.haveNoSnappingPlane  ||  e.haveSnappingPlane  &&  e.haveNoSnappingPlane, t.xInsertCollection(0, []))),
    t.xInsertCollection(0, []),
    this._refreshContextualTool(t)
},
_userInputInWebcad: function(e, t) {

    var n = void 0;
    if (void 0  ! ==   (n = this.getInputWidgetById(t))) {

        var a = !1;
        "plugin_customizedModeling_lineraid_distance"  !=  t  &&  "plugin_customizedModeling_radioraid_rotate"  !=  t  &&  "plugin_customizedModeling_radioraid_heightDelta"  !=  t  ||  (a = !0),
        $("." + t + " input").focus(),
        n.setText(e, a),
        this.lastMessage = void 0
    }
},
_getLightSlotMsgData: function() {

    var e = 15,
    t = [{

            x: 0,
            y: 0
        },
    {

        x: e,
        y: 0
    },
{

    x: e,
    y: 8
},
{

    x: 13,
    y: 8
},
{

    x: 13,
    y: 4
},
{

    x: 0,
    y: 4
}],
n = 4;
return {

    profile: t,
    width: 15,
    height: 8,
    lightBandPosIndex: n,
    flip: !1,
    showLightBand: !0
}
},
_getGenerateCeilingMsgData: function(e, t) {

    return {

        parameters: {

            profile: [{

                    x: 0,
                    y: 0
                },
            {

                x: 15,
                y: 0
            },
        {

            x: 15,
            y: 8
        },
    {

        x: 13,
        y: 8
    },
{

    x: 13,
    y: 4
},
{

    x: 0,
    y: 4
}],
extrudeHeight: this.currentCeilingSideLength3,
innerExtrudeHeight: this.currentCeilingSideLength4,
lightBandPosIndex: 4,
offsetValue: this.currentCeilingOffsetWidth,
filletValue: this.currentCeilingCornerRadius,
hasLightSlot: this.lightTroughChecked,
hasCeilingMolding: this.moldingcheck5,
hasSlotMolding: this.moldingcheck6,
ceilingMoldingData: e  ||  this.ceilingMoldingData,
slotMoldingData: t  ||  this.slotMoldingData
}
}
},
setLineRaidDistance: function(e) {

    if (void 0  ! ==   this.lastMessage  &&  this.lastMessage.command   == =  this.activeCommand) this._userInputInWebcad(e, this.lastMessage.id);
    else {

        var t = void 0;
        if (void 0   == =  (t = this.getInputWidgetById("plugin_customizedModeling_lineraid_distance"))) return;
        t.isNegative = e < 0,
        t.setValue(Math.abs(.01 * e))
    }
},
setDistanceValue: function(e) {

    if (void 0  ! ==   this.lastMessage  &&  this.lastMessage.command   == =  this.activeCommand) this._userInputInWebcad(e, this.lastMessage.id);
    else {

        var t = void 0;
        if (void 0   == =  (t = this.getInputWidgetById("plugin_property_tool_input"))) return;
        t.isNegative = e < 0,
        t.setValue(Math.abs(.01 * e))
    }
},
setRadiusValue: function(e, t) {

    var n,
    a,
    o = e.indexOf(", ");
    if (-1   == =  o ? (n = e, a = e) : (n = parseFloat(e.slice(0, o)), a = parseFloat(e.slice(o + 1))), void 0  ! ==   this.lastMessage  &&  this.lastMessage.command   == =  this.activeCommand) this._userInputInWebcad(e, this.lastMessage.id);
    else {

        var i = void 0,
        r = t ? "plugin_customizedModeling_input_ellipselength" : "plugin_customizedModeling_input_radius";
        if (void 0   == =  (i = this.getInputWidgetById(r))) return;
        i.setValue(.01 * n);
        var l = this.getInputWidgetById("plugin_customizedModeling_input_ellipsewidth");
        if (void 0   == =  l) return;
        l.setValue(.01 * a)
    }
},
setPolygonRadiusValue: function(e) {

    var t = e.indexOf(", "),
    n = 0,
    a = 6;
    if (-1  !=  t  &&  (n = parseFloat(e.slice(0, t)), a = parseInt(e.slice(t + 1))), void 0  ! ==   this.lastMessage  &&  this.lastMessage.command   == =  this.activeCommand) this._userInputInWebcad(n, this.lastMessage.id);
    else {

        var o = void 0,
        i = void 0;
        o = this.getInputWidgetById("plugin_customizedModeling_input_polygon_radius"),
        i = this.getInputWidgetById("plugin_customizedModeling_input_edges"),
        o  &&  o.setValue(.01 * n),
        i  &&  i.setValue(a)
    }
},
setRotateAngleValue: function(e) {

    void 0  ! ==   this.lastMessage  &&  this.lastMessage.command   == =  this.activeCommand  &&  this._userInputInWebcad(e, this.lastMessage.id)
},
setFilletValue: function(e) {

    if (void 0  ! ==   this.lastMessage  &&  this.lastMessage.command   == =  this.activeCommand) this._userInputInWebcad(e, this.lastMessage.id);
    else {

        var t = void 0;
        if (void 0   == =  (t = this.getInputWidgetById("plugin_customizedModeling_input_fillet_start_distance"))) return;
        t.setValue(.01 * e)
    }
},
setRectValue: function(e) {

    if (void 0  ! ==   this.lastMessage  &&  this.lastMessage.command   == =  this.activeCommand) this._userInputInWebcad(e, this.lastMessage.id);
    else if ((e = e.replace(/[ \s]/g, "")).match(/(-?\d+(\.\d?)?)[, \s]+(-?\d+(\.\d?)?)/gi)) {

        var t = e.split(", "),
        n = .01 * parseFloat(t[0]),
        a = .01 * parseFloat(t[1]),
        o = this.getInputWidgetById("customizedmodeling_rect_input_x");
        o.isNegative = n < 0,
        o.setValue(Math.abs(n));
        var i = this.getInputWidgetById("customizedmodeling_rect_input_y");
        i.isNegative = a < 0,
        i.setValue(Math.abs(a))
    }
},
showRadiusInput: function(e, t) {

    var n = this,
    a = e ? "plugin_customizedModeling_input_ellipselength" : "plugin_customizedModeling_input_radius",
    i = function() {

        var e,
        t,
        o = n.getInputWidgetById(a),
        i = n.getInputWidgetById("plugin_customizedModeling_input_ellipsewidth");
        return o  &&  (e = 100 * o.getValue(), e = o.isNegative ? -e : e),
        i  &&  (t = 100 * i.getValue(), t = i.isNegative ? -t : t),
        isNaN(e)  ||  0   == =  o ? "" : e.toString() + ", " + (t ? t.toString() : void 0)
    },
r = function(e) {

    switch ((e = e  ||  window.event).keyCode) {

        case 13:
        var t = i();
        if (!t) return;
        return o.UI.postUIMessage(n.activeCommand, "userInput", t),
        o.UI.focusEditFrame(),
        !0;
        case 27:
        return n._onEscapeKeyPassed(),
        !0;
        case 90:
        return e.ctrlKey  &&  n._onUndeStart(),
        !0;
        default:
        return !1
    }
},
l = [{

        id: a,
        type: PropertyBarControlTypeEnum.lengthInput,
        data: {

            name: a,
            label: ResourceManager.getString(a),
            options: {

                readOnly: !0,
                includeUnit: !this.disableUnit,
                enableFocus: !0
            },
        numberOnly: !1,
        hasSpinner: !1,
        value: t  &&  null  !=  t.length ? t.length / 2 : 0,
        onKeyDown: function(t) {

            if (t = t  ||  window.event, !r(t)  &&  9   == =  t.keyCode  &&  e) {

                $(".plugin_customizedModeling_input_ellipselength input").attr("tabindex", 223),
                $(".plugin_customizedModeling_input_ellipsewidth input").attr("tabindex", 224);
                var a = i();
                if (!a) return;
                o.UI.postUIMessage(n.activeCommand, "updateGhostShape", a, !0)
            }
    }
}
}],
s = {

    id: "plugin_customizedModeling_input_ellipsewidth",
    type: PropertyBarControlTypeEnum.lengthInput,
    data: {

        name: "plugin_customizedModeling_input_ellipsewidth",
        label: ResourceManager.getString("plugin_customizedModeling_input_ellipsewidth"),
        options: {

            readOnly: !0,
            includeUnit: !this.disableUnit,
            enableFocus: !1
        },
    numberOnly: !1,
    hasSpinner: !1,
    value: t  &&  null  !=  t.width ? t.width / 2 : 0,
    onKeyDown: function(e) {

        if (e = e  ||  window.event, !r(e)  &&  9   == =  e.keyCode) {

            $(".plugin_customizedModeling_input_ellipsewidth input").attr("tabindex", 223),
            $(".plugin_customizedModeling_input_ellipselength input").attr("tabindex", 224);
            var t = i();
            if (!t) return;
            o.UI.postUIMessage(n.activeCommand, "updateGhostShape", t, !0)
        }
}
}
};
e  &&  l.push(s),
this._refreshContextualTool(l)
},
showRectInput: function() {

    var e = this,
    t = function() {

        var e = this.getInputWidgetById("customizedmodeling_rect_input_x"),
        t = this.getInputWidgetById("customizedmodeling_rect_input_y"),
        n = 100 * e.getValue(),
        a = 100 * t.getValue();
        return n = e.isNegative ? -n : n,
        a = t.isNegative ? -a : a,
        isNaN(n)  ||  0   == =  e  ||  isNaN(a)  ||  0   == =  t ? "" : n.toString() + ", " + a.toString()
    }.bind(this),
n = function(n) {

    switch ((n = n  ||  window.event).keyCode) {

        case 13:
        var a = t();
        if (!a) return;
        return o.UI.postUIMessage(e.activeCommand, "userInput", a),
        o.UI.focusEditFrame(),
        !0;
        case 27:
        return e._onEscapeKeyPassed(),
        !0;
        case 90:
        return n.ctrlKey  &&  e._onUndeStart(),
        !0;
        default:
        return !1
    }
},
a = [{

        id: "customizedmodeling_rect_input_x",
        type: PropertyBarControlTypeEnum.lengthInput,
        data: {

            name: "customizedmodeling_rect_input_x",
            label: ResourceManager.getString("plugin_customizedModeling_input_length"),
            options: {

                readOnly: !0,
                includeUnit: !this.disableUnit,
                enableFocus: !0
            },
        numberOnly: !1,
        hasSpinner: !1,
        value: 0,
        onKeyDown: function(a) {

            if (!n(a)  &&  9   == =  (a = a  ||  window.event).keyCode) {

                $(".customizedmodeling_rect_input_x input").attr("tabindex", 223),
                $(".customizedmodeling_rect_input_y input").attr("tabindex", 224);
                var i = t();
                if (!i) return;
                o.UI.postUIMessage(e.activeCommand, "updateGhostShape", i, !0)
            }
    },
onBlur: function() {

    e.getInputWidgetById("customizedmodeling_rect_input_x").inputElement.onfocus = void 0
}
}
},
{

    id: "customizedmodeling_rect_input_y",
    type: PropertyBarControlTypeEnum.lengthInput,
    data: {

        name: "customizedmodeling_rect_input_y",
        label: ResourceManager.getString("plugin_customizedModeling_input_width"),
        options: {

            readOnly: !0,
            includeUnit: !this.disableUnit,
            enableFocus: !1
        },
    numberOnly: !1,
    hasSpinner: !1,
    value: 0,
    onKeyDown: function(a) {

        if (!n(a)  &&  9   == =  (a = a  ||  window.event).keyCode) {

            $(".customizedmodeling_rect_input_x input").attr("tabindex", 224),
            $(".customizedmodeling_rect_input_y input").attr("tabindex", 223);
            var i = t();
            if (!i) return;
            o.UI.postUIMessage(e.activeCommand, "updateGhostShape", i, !0)
        }
},
onFocus: function() {

    e.getInputWidgetById("customizedmodeling_rect_input_y").inputElement.select()
}
}
}];
this._refreshContextualTool(a)
},
getRectPropertyItems: function() {

    var e = this,
    t = function() {

        var e = C.default.findInputInPropertyPlane("customizedmodeling_rect_input_x"),
        t = C.default.findInputInPropertyPlane("customizedmodeling_rect_input_y");
        if (!e  ||  !t) return "";
        var n = parseFloat(e.value) / 10,
        a = parseFloat(t.value) / 10;
        return isNaN(n)  ||  isNaN(a) ? "" : n.toString() + ", " + a.toString()
    },
n = function(n) {

    switch ((n = n  ||  window.event).keyCode) {

        case 13:
        var a = t();
        if (!a) return;
        return o.UI.postUIMessage(e.activeCommand, "userInput", a),
        o.UI.focusEditFrame(),
        !0;
        case 27:
        return e._onEscapeKeyPassed(),
        !0;
        case 90:
        return n.ctrlKey  &&  e._onUndeStart(),
        !0;
        default:
        return !1
    }
};
return [{

        id: "customizedmodeling_rect_input_x",
        type: PropertyBarControlTypeEnum.lengthInput,
        label: ResourceManager.getString("plugin_customizedModeling_input_length"),
        data: {

            name: "customizedmodeling_rect_input_x",
            options: {

                readOnly: !1,
                includeUnit: !this.disableUnit,
                rules: {

                    positiveOnly: !0
                },
            enableFocus: !0
        },
    numberOnly: !1,
    hasSpinner: !1,
    value: 0,
    onKeyDown: function(a) {

        if (!n(a)  &&  9   == =  (a = a  ||  window.event).keyCode) {

            $(".customizedmodeling_rect_input_x input").attr("tabindex", 223),
            $(".customizedmodeling_rect_input_y input").attr("tabindex", 224);
            var i = t();
            if (!i) return;
            o.UI.postUIMessage(e.activeCommand, "updateGhostShape", i, !0)
        }
},
onBlur: function() {
}
}
},
{

    id: "customizedmodeling_rect_input_y",
    type: PropertyBarControlTypeEnum.lengthInput,
    label: ResourceManager.getString("plugin_customizedModeling_input_width"),
    data: {

        name: "customizedmodeling_rect_input_y",
        options: {

            readOnly: !1,
            includeUnit: !this.disableUnit,
            enableFocus: !1,
            rules: {

                positiveOnly: !0
            }
    },
numberOnly: !1,
hasSpinner: !1,
value: 0,
onKeyDown: function(a) {

    if (!n(a)  &&  9   == =  (a = a  ||  window.event).keyCode) {

        $(".customizedmodeling_rect_input_x input").attr("tabindex", 224),
        $(".customizedmodeling_rect_input_y input").attr("tabindex", 223);
        var i = t();
        if (!i) return;
        o.UI.postUIMessage(e.activeCommand, "updateGhostShape", i, !0)
    }
},
onFocus: function() {
}
}
}]
},
getContextualToolItemById: function(e) {

    var t = o.UI.contextualToolPlugin.getStatusBarControlById(e);
    if (t) return t.control
},
getInputWidgetById: function(e) {

    var t = this.getContextualToolItemById(e);
    if (void 0  ! ==   t) return t.inputWidget
},
getInputItemById: function(e) {

    var t = this.getContextualToolItemById(e);
    if (void 0  ! ==   t) return t
},
showDefaultSelectionPropertybar: function() {

    this._refreshContextualTool([])
},
showdefaultPropertybar: function() {

    o.UI.disableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_ungroup"),
    this._refreshContextualTool([])
},
showLineRaidPropertybar: function(e) {

    var t = 0;
    e  &&  e.distance  &&  (t = Math.abs(.01 * parseFloat(e.distance)));
    var n = this,
    a = [{

            id: "plugin_customizedModeling_lineraid_distance",
            type: PropertyBarControlTypeEnum.lengthInput,
            data: {

                name: "plugin_customizedModeling_lineraid_distance",
                label: ResourceManager.getString("plugin_customized_toolbar_distance"),
                readOnly: !0,
                options: {

                    readOnly: !e  ||  null  ==  e.distance,
                    includeUnit: !this.disableUnit,
                    enableFocus: !0
                },
            numberOnly: !1,
            hasSpinner: !1,
            value: t,
            onKeyDown: function(e) {

                var t = (e = e  ||  window.event).keyCode  ||  e.which  ||  e.charCode,
                a = e.altKey;
                if (a  &&  187  ==  t) {

                    var i = n.getInputWidgetById("plugin_customizedModeling_lineraid_raidCount"),
                    r = Math.round(i.getValue()) + 1;
                    i  &&  i.setValue(Math.abs(r)),
                    o.UI.postUIMessage(n.activeCommand, "raidCount", {

                        count: r
                    })
            } else if (a  &&  189  ==  t) {

            var l = n.getInputWidgetById("plugin_customizedModeling_lineraid_raidCount"),
            s = 1  ==  l.getValue() ? 1 : Math.round(l.getValue()) - 1;
            l  &&  l.setValue(Math.abs(s)),
            o.UI.postUIMessage(n.activeCommand, "raidCount", {

                count: s
            })
    } else {

    var c = n.getInputWidgetById("plugin_customizedModeling_lineraid_distance"),
    d = 100 * c.getValue();
    switch (e.keyCode) {

        case 9:
        if (isNaN(d)) return;
        d = c.isNegative ? -d : d,
        o.UI.postUIMessage(n.activeCommand, "userInput", d, !0),
        $(".plugin_customizedModeling_lineraid_distance input").attr("tabindex", 223),
        $(".plugin_customizedModeling_lineraid_raidCount input").attr("tabindex", 224);
        break;
        case 13:
        if (isNaN(d)) return;
        d = c.isNegative ? -d : d,
        o.UI.postUIMessage(n.activeCommand, "userInput", d),
        o.UI.postUIMessage(n.activeCommand, "complete", {
        });
    break;
    case 27:
    n._onEscapeKeyPassed()
}
}
}
}
},
{

    id: "plugin_customizedModeling_lineraid_raidCount",
    type: PropertyBarControlTypeEnum.lengthInput,
    data: {

        name: "plugin_customizedModeling_lineraid_raidCount",
        label: ResourceManager.getString("plugin_customizedModeling_lineraid_raidCount"),
        value: e  &&  null  !=  e.count ? e.count : 5,
        numberOnly: !0,
        options: {

            readOnly: !0,
            fixedUnitType: HSCore.Util.Unit.LengthUnitTypeEnum.meter,
            fixedDisplayDigits: 0,
            rules: {

                range: {

                    min: 1,
                    max: 100
                },
            positiveOnly: !0
        }
},
hasSpinner: !1,
onKeyDown: function(e) {

    var t = (e = e  ||  window.event).keyCode  ||  e.which  ||  e.charCode,
    a = e.altKey;
    if (a  &&  187  ==  t) {

        var i = n.getInputWidgetById("plugin_customizedModeling_lineraid_raidCount"),
        r = Math.round(i.getValue()) + 1;
        i  &&  i.setValue(Math.abs(r)),
        o.UI.postUIMessage(n.activeCommand, "raidCount", {

            count: r
        })
} else if (a  &&  189  ==  t) {

var l = n.getInputWidgetById("plugin_customizedModeling_lineraid_raidCount"),
s = 1  ==  l.getValue() ? 1 : Math.round(l.getValue()) - 1;
l  &&  l.setValue(Math.abs(s)),
o.UI.postUIMessage(n.activeCommand, "raidCount", {

    count: s
})
} else {

var c = n.getInputWidgetById("plugin_customizedModeling_lineraid_raidCount"),
d = Math.round(c.getValue());
switch (e.keyCode) {

    case 9:
    if (isNaN(d)) return;
    d = c.isNegative ? -d : d,
    o.UI.postUIMessage(n.activeCommand, "raidCount", {

        count: d
    }, !0),
$(".plugin_customizedModeling_lineraid_distance input").attr("tabindex", 224),
$(".plugin_customizedModeling_lineraid_raidCount input").attr("tabindex", 223);
break;
case 13:
if (isNaN(d)) return;
d = c.isNegative ? -d : d,
o.UI.postUIMessage(n.activeCommand, "raidCount", {

    count: d
}),
o.UI.postUIMessage(n.activeCommand, "complete", {
});
break;
case 27:
n._onEscapeKeyPassed()
}
}
}
}
}];
this._refreshContextualTool(a, !1)
},
showRadioRaidPropertybar: function(e) {

    var t = this,
    n = 0;
    e  &&  e.distance  &&  (n = Math.abs(.01 * parseFloat(e.distance)));
    var a = [{

            id: "plugin_customizedModeling_radioraid_rotate",
            type: PropertyBarControlTypeEnum.lengthInput,
            data: {

                name: "plugin_customizedModeling_radioraid_rotate",
                label: ResourceManager.getString("plugin_customizedModeling_input_rotate"),
                value: n,
                options: {

                    rules: {

                        range: {

                            min: 0,
                            max: 180
                        },
                    regExpress: /^[0-9]*$/
                },
            includeUnit: !1,
            readOnly: !0,
            enableFocus: !0
        },
    onKeyDown: function(e) {

        var n = (e = e  ||  window.event).keyCode  ||  e.which  ||  e.charCode,
        a = e.altKey;
        if (a  &&  187  ==  n) {

            var i = t.getInputWidgetById("plugin_customizedModeling_radioraid_raidCount"),
            r = Math.round(i.getValue()) + 1;
            i  &&  i.setValue(Math.abs(r)),
            o.UI.postUIMessage(t.activeCommand, "raidCount", {

                count: r
            })
    } else if (a  &&  189  ==  n) {

    var l = t.getInputWidgetById("plugin_customizedModeling_radioraid_raidCount"),
    s = 1  ==  l.getValue() ? 1 : Math.round(l.getValue()) - 1;
    l  &&  l.setValue(Math.abs(s)),
    o.UI.postUIMessage(t.activeCommand, "raidCount", {

        count: s
    })
} else {

var c = t.getInputWidgetById("plugin_customizedModeling_radioraid_rotate").getValue(),
d = 100 * t.getInputWidgetById("plugin_customizedModeling_radioraid_heightDelta").getValue();
switch (e.keyCode) {

    case 9:
    if (isNaN(c)) return;
    o.UI.postUIMessage(t.activeCommand, "inputAngle", c, !0),
    $(".plugin_customizedModeling_radioraid_rotate input").attr("tabindex", 223),
    $(".plugin_customizedModeling_radioraid_heightDelta input").attr("tabindex", 224),
    $(".plugin_customizedModeling_radioraid_raidCount input").attr("tabindex", 225);
    break;
    case 13:
    if (isNaN(c)) return;
    o.UI.postUIMessage(t.activeCommand, "inputAngle", c),
    o.UI.postUIMessage(t.activeCommand, "raidHeightDelta", {

        heightDelta: d
    }),
o.UI.postUIMessage(t.activeCommand, "complete", {
});
break;
case 27:
t._onEscapeKeyPassed()
}
}
}
}
},
{

    id: "plugin_customizedModeling_radioraid_heightDelta",
    type: PropertyBarControlTypeEnum.lengthInput,
    data: {

        name: "plugin_customizedModeling_radioraid_heightDelta",
        label: ResourceManager.getString("plugin_customizedModeling_radioraid_heightDelta"),
        value: 0,
        options: {

            rules: {

                regExpress: /^[0-9]*$/
            },
        includeUnit: !1,
        readOnly: !0,
        enableFocus: !1
    },
onKeyDown: function(e) {

    var n = (e = e  ||  window.event).keyCode  ||  e.which  ||  e.charCode,
    a = e.altKey;
    if (a  &&  187  ==  n) {

        var i = t.getInputWidgetById("plugin_customizedModeling_radioraid_raidCount"),
        r = Math.round(i.getValue()) + 1;
        i  &&  i.setValue(Math.abs(r)),
        o.UI.postUIMessage(t.activeCommand, "raidCount", {

            count: r
        })
} else if (a  &&  189  ==  n) {

var l = t.getInputWidgetById("plugin_customizedModeling_radioraid_raidCount"),
s = 1  ==  l.getValue() ? 1 : Math.round(l.getValue()) - 1;
l  &&  l.setValue(Math.abs(s)),
o.UI.postUIMessage(t.activeCommand, "raidCount", {

    count: s
})
} else {

var c = 100 * t.getInputWidgetById("plugin_customizedModeling_radioraid_heightDelta").getValue();
switch (e.keyCode) {

    case 9:
    if (isNaN(c)) return;
    o.UI.postUIMessage(t.activeCommand, "raidHeightDelta", {

        heightDelta: c
    }, !0),
$(".plugin_customizedModeling_radioraid_rotate input").attr("tabindex", 225),
$(".plugin_customizedModeling_radioraid_heightDelta input").attr("tabindex", 223),
$(".plugin_customizedModeling_radioraid_raidCount input").attr("tabindex", 224);
break;
case 13:
if (isNaN(c)) return;
o.UI.postUIMessage(t.activeCommand, "raidHeightDelta", {

    heightDelta: c
}),
o.UI.postUIMessage(t.activeCommand, "complete", {
});
break;
case 27:
t._onEscapeKeyPassed()
}
}
}
}
},
{

    id: "plugin_customizedModeling_radioraid_raidCount",
    type: PropertyBarControlTypeEnum.lengthInput,
    data: {

        name: "plugin_customizedModeling_radioraid_raidCount",
        label: ResourceManager.getString("plugin_customizedModeling_lineraid_raidCount"),
        value: 5,
        numberOnly: !0,
        options: {

            readOnly: !0,
            fixedUnitType: HSCore.Util.Unit.LengthUnitTypeEnum.meter,
            fixedDisplayDigits: 0,
            rules: {

                range: {

                    min: 1,
                    max: 100
                },
            positiveOnly: !0
        }
},
hasSpinner: !1,
onKeyDown: function(e) {

    var n = (e = e  ||  window.event).keyCode  ||  e.which  ||  e.charCode,
    a = e.altKey;
    if (a  &&  187  ==  n) {

        var i = t.getInputWidgetById("plugin_customizedModeling_radioraid_raidCount"),
        r = Math.round(i.getValue()) + 1;
        i  &&  i.setValue(Math.abs(r)),
        o.UI.postUIMessage(t.activeCommand, "raidCount", {

            count: r
        })
} else if (a  &&  189  ==  n) {

var l = t.getInputWidgetById("plugin_customizedModeling_radioraid_raidCount"),
s = Math.round(l.getValue());
s = 1  ==  s ? 1 : s - 1,
l  &&  l.setValue(Math.abs(s)),
o.UI.postUIMessage(t.activeCommand, "raidCount", {

    count: s
})
} else {

var c = t.getInputWidgetById("plugin_customizedModeling_radioraid_raidCount"),
d = Math.round(c.getValue());
switch (e.keyCode) {

    case 9:
    if (isNaN(d)) return;
    d = c.isNegative ? -d : d,
    o.UI.postUIMessage(t.activeCommand, "raidCount", {

        count: d
    }, !0),
$(".plugin_customizedModeling_radioraid_rotate input").attr("tabindex", 224),
$(".plugin_customizedModeling_radioraid_heightDelta input").attr("tabindex", 225),
$(".plugin_customizedModeling_radioraid_raidCount input").attr("tabindex", 223);
break;
case 13:
if (isNaN(d)) return;
d = c.isNegative ? -d : d,
o.UI.postUIMessage(t.activeCommand, "raidCount", {

    count: d
}),
o.UI.postUIMessage(t.activeCommand, "complete", {
});
break;
case 27:
t._onEscapeKeyPassed()
}
}
}
}
}];
this._refreshContextualTool(a, !1)
},
setNotShowViewOptionsPopUp: function() {

    this._localStorage.set(l, !0)
},
showMirrorPropertybar: function(e) {

    var t,
    n,
    a = this,
    i = PropertyBarControlTypeEnum.imageButton,
    r = "plugin_customizedModeling_property_mirror",
    l = function(e, l, s) {

        return {

            id: r + e,
            type: i,
            data: {

                src: "plugin/customizedmodeling/res/ImgCustomizedModeling/" + l,
                onclick: function() {

                    o.UI.postUIMessage("command.mirror", s),
                    o.UI.focusEditFrame();
                    var a = document.getElementsByClassName(r + e)[0],
                    i = document.getElementsByClassName("plugin_customizedModeling_property_mirror_z")[0];
                    n  ||  (n = o.UI._mirrorBtn  ||  i.getElementsByClassName("imagebutton")[0]),
                    (t = a.getElementsByClassName("imagebutton")[0])  ! ==   n  &&  (n  &&  (n.style.border = "0px", n.style.backgroundColor = "transparent"), t.style.border = "1px solid #3085c4", t.style.backgroundColor = "rgba(77, 155, 214, 0.15)", n = t)
                },
            oncreate: function(t, n) {

                var o = ResourceManager.getString("plugin_customizedModeling_mirror" + e);
                a._createPopoverTooltip(t, o, "auto top")
            },
        ondestroy: function(e, t) {

            a._destroyPopoverTooltip(e)
        }
}
}
},
s = [l("_x", "flipx.svg", "xMirror"),
    l("_y", "flipy.svg", "yMirror"),
    l("_z", "flipz.svg", "zMirror"),
    {

        id: "plugin_customizedModeling_property_mirror_complete",
        type: PropertyBarControlTypeEnum.button,
        data: {

            disabled: !1,
            text: ResourceManager.getString("plugin_curtain_cloth_complete"),
            primary: "btn-primary",
            onclick: function() {

                o.UI.postUIMessage(a.activeCommand, "complete", {
                }),
            o.UI._inMirrorMode = !1,
            o.UI._mirrorBtn = void 0
        }
}
},
{

    id: "plugin_customizedModeling_property_mirror_cancle",
    type: PropertyBarControlTypeEnum.button,
    data: {

        disabled: !1,
        text: ResourceManager.getString("cancel"),
        primary: "btn-default",
        onclick: function() {

            o.UI.postUIMessage(a.activeCommand, "cancle", {
            }),
        o.UI._inMirrorMode = !1,
        o.UI._mirrorBtn = void 0
    }
}
}];
this._refreshContextualTool(s, !1)
},
showmoldingPropertybar: function(e) {

    e  &&  (e.profileWidth, e.profileHeight, e.thumbnail);
    var t = [];
    t.xInsertCollection(0, []),
    this._refreshContextualTool(t, !1)
},
showContentPropertybar: function(e) {

    var t = [];
    t.xInsertCollection(0, []),
    t.xInsertCollection(0, []),
    this._refreshContextualTool(t, !1)
},
showGuideLinePropertybar: function() {

    var e = [];
    e.xInsertCollection(0, []),
    e.xInsertCollection(0, []),
    this._refreshContextualTool(e, !1)
},
showLightSlotPropertybar: function() {

    var e = [];
    e.xInsertCollection(0, []),
    e.xInsertCollection(0, []),
    this._refreshContextualTool(e, !1)
},
showLightBandPropertybar: function() {

    var e = this,
    t = [{

            id: "plugin_customizedModeling_lightband_flip_label",
            type: PropertyBarControlTypeEnum.label,
            data: {

                text: ResourceManager.getString("plugin_customizedModeling_lightband_flip")
            }
    },
{

    id: "plugin_customizedModeling_property_lightband_radiobutton",
    type: PropertyBarControlTypeEnum.radioButton,
    data: {

        btns: [{

                img: "plugin/customizedmodeling/res/ImgCustomizedModeling/statusbar/left.svg",
                className: "plugin_customizedModeling_lightband_flip"
            },
        {

            img: "plugin/customizedmodeling/res/ImgCustomizedModeling/statusbar/right.svg",
            className: "plugin_customizedModeling_lightband_flip"
        }],
selectedIndex: this._lightBandFlipIndex,
onchange: function(t) {

    o.UI.postUIMessage("hs.lightband", "flip"),
    o.UI.focusEditFrame(),
    e._lightBandFlipIndex = t
}
}
}],
n = [];
n.xInsertCollection(0, []),
n.xInsertCollection(0, t),
this._refreshContextualTool(n, !0)
},
_onCatalogHidden: function() {

    o.UI.contextualToolPlugin.showStatusBar(),
    HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).signalIndependentHidden.listen(this._onCatalogHidden)
},
showMoldingInCatalog: function() {

    var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
    e.signalIndependentHidden.listen(this._onCatalogHidden);
    var t = {

        types: [HSCatalog.CategoryTypeEnum.SC_Cornice,
            HSCatalog.CategoryTypeEnum.SC_Baseboard,
            HSCatalog.CategoryTypeEnum.SC_Top_Rail],
        customerCategories: [],
        query: {

            categoryId: "e8892a3a-a2d6-3b2e-a6ea-f5bece99a74e"
        },
    popOptions: {

        style: {

            top: "90px"
        }
}
};
e.openIndependentPanel(t),
o.UI.contextualToolPlugin.hideStatusBar(),
o.UI.focusEditFrame()
},
showContentInCatalog: function() {

    var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
    e.signalIndependentHidden.listen(this._onCatalogHidden);
    var t = {

        types: HSCatalog.CategoryTypeEnum.ext_diy_content
    };
t.optionFilters = [{

        categoryType: HSCatalog.CategoryTypeEnum.SC_DIY_ENV,
        filters: {
        }
}],
t.optionFilters[0].filters.brandsIds = ["brand-generic"],
t.query = {

    seekId: "",
    categoryId: "92381488-79dd-4ffb-b7a8-b281ca4f4ef3"
},
e.openIndependentPanel(t),
o.UI.focusEditFrame(),
o.UI.contextualToolPlugin.hideStatusBar()
},
clearPropertybar: function() {

    this._items = [{

            type: PropertyBarControlTypeEnum.space
        }],
this._rightItemsFunction = void 0,
o.UI.contextualToolPlugin.refresh()
},
findShortLength: function(e) {

    for (var t = 1 / 0, n = 0; n + 1 < e.length; n++) {

        var a = Math.sqrt((e[n].x - e[n + 1].x) * (e[n].x - e[n + 1].x) + (e[n].y - e[n + 1].y) * (e[n].y - e[n + 1].y));
        a < t  &&  (t = a)
    }
return t
},
findMaxOffsetValue: function(e) {

    if (e  &&  e.length) {

        for (var t = [], n = e.length, a = 0; a + 1 < n; a++) t.push([a, a + 1]);
        var o = t.length;
        t[o - 1][1] = 0;
        for (var i = [], r = 0; r + 1 < n; r++)
        for (var l = new THREE.Vector2(e[r].x, e[r].y), s = 0; s < o; s++)
        if (!t[s].includes(r)) {

            var c = new THREE.Vector2(e[t[s][0]].x, e[t[s][0]].y),
            d = new THREE.Vector2(e[t[s][1]].x, e[t[s][1]].y),
            u = new THREE.Vector2(l.x - c.x, l.y - c.y),
            p = new THREE.Vector2(d.x - c.x, d.y - c.y),
            g = u.clone().normalize().dot(p.clone().normalize()),
            f = u.clone().length(),
            h = f * Math.abs(g),
            m = Math.sqrt(f * f - h * h);
            i.push(m / 2 - 20)
        }
    for (var y = 1 / 0, _ = 0; _ < i.length; _++) i[_] > 15  &&  i[_] < y  &&  (y = i[_]);
    return y  ! ==   1 / 0 ? y : void 0
}
},
startCommand: function(e) {

    var t = function(e) {

        switch (e) {

            case "command.selection":
            return "selection";
            case "command.save":
            return "save";
            case "command.rect":
            return "rect";
            case "command.line":
            return "line";
            case "command.arch":
            return "arch";
            case "command.circle":
            return "circle";
            case "command.ellipse":
            return "ellipse";
            case "command.fillet":
            return "fillet";
            case "command.cad":
            return "cadimport";
            case "command.polygon":
            return "polygon";
            case "command.extrusion":
            return "extrusion";
            case "command.molding":
            return "molding";
            case "command.addcontent":
            return "addcontent";
            case "command.lightband":
            case "command.lightslot":
            return "lightslot";
            case "command.offset":
            return "offset";
            case "command.move":
            return "move";
            case "command.rotate":
            return "rotate";
            case "command.sweep":
            return "sweep";
            case "command.measure":
            case "command.mirror":
            return "assistant";
            case "command.lineraid":
            case "command.radioraid":
            return "raid";
            case "command.guideline":
            case "command.rotateGuideline":
            return "assistantline";
            case "command.generateCeiling":
            return "ceiling";
            case "command.text":
            return "text";
            default:
            return ""
        }
},
n = o.UI.toolbarPlugin,
a = n.getItem("plugin_customized_toolbar_" + t(this.activeCommand), o.UI.getActiveToolbarName());
a  &&  a.setPressed(!1),
this.activeCommand = e,
(a = n.getItem("plugin_customized_toolbar_" + t(e), o.UI.getActiveToolbarName()))  &&  a.setPressed(!0),
this.hideUserGuideCommand(e),
this.disableUnit = "fp"   == =  HSApp.Config.TENANT  &&  HSApp.App.getApp().floorplan.displayLengthUnit   == =  HSCore.Util.Unit.LengthUnitTypeEnum.inch
},
hideUserGuideCommand: function(e) {

    var t = document.getElementsByClassName("cardviewer")[0];
    null  !=  t  &&  (["command.move", "command.lineraid", "command.radioraid", "command.sweep"].includes(e)  ||  (ReactDOM.unmountComponentAtNode(t), t.parentNode.removeChild(t)))
},
_updatePageHeader: function() {

    var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.PageHeader).getHelpItem("toolBar_help");
    e.hideItem("toolBar_quickguide"),
    e.hideItem("plugin_customized_toolbar_help_ceiling_tutorial"),
    e.showItem("toolbar_help_hotkeys"),
    e.showItem("toolBar_help_divider1")
},
_resetPageHeader: function() {

    var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.PageHeader).getHelpItem("toolBar_help");
    e.getChild("plugin_customized_toolbar_help_ceiling_tutorial") ? (e.showItem("plugin_customized_toolbar_help_ceiling_tutorial"), e.hideItem("toolbar_help_hotkeys"), e.hideItem("toolBar_help_divider1")) : e.showItem("toolBar_quickguide"),
    e.remove("plugin_customized_toolbar_help_diy_tutorial")
},
init: function() {

    var e = this;
    Object.values(p.ModelingMessageName).forEach((function(t) {

        var n = e[t];
        n  &&  Object.values(p.ModelingMessageAction).forEach((function(t) {

            var a = n[t];
            a  &&  (a.handler = a.handler.bind(e))
        }))
}))
},
modeling: {

    start: {

        handler: function() {

            if (this.startModelingTime = Date.now(), o.UI.isModelingCeiling() ? this._currectCamera = this.ceilingCameraMode._3D : this._currectCamera = this.featureWallCameraMode._3D, !o.UI.postModelingMessage()) return o.UI.hideLoadingIcon(),
            HSApp.Util.EventTrack.instance().api("/action/EnterDIYEnv", {

                success: !1,
                time: Date.now() - this.startModelingTime,
                code: "CollectRoomInfoError",
                unique: !0
            }),
        void(this.startModelingTime = void 0);
        o.UI.show(),
        this.showdefaultPropertybar(),
        HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools).onCustomizedModelingEnvironmentChanged(!0),
        this._updatePageHeader(),
        o.UI.setRightmenuStatus(!0),
        this.showOfflinePopup()
    }
},
startLoadingContents: {

    handler: function() {

        var e = ResourceManager.getString("load_product_start");
        LiveHint.show(e, void 0, void 0, {

            status: LiveHint.statusEnum.loading
        })
}
},
endLoadingContents: {

    handler: function(e) {

        if (e  &&  e.succeed) {

            var t = ResourceManager.getString("load_product_complete");
            LiveHint.show(t, 3e3, void 0, {

                status: LiveHint.statusEnum.completed
            })
    } else {

    var n = ResourceManager.getString("load_contents_error");
    LiveHint.show(n, void 0, (function() {

        LiveHint.hide()
    }), {

    canclose: !0
})
}
}
},
ternimateLoadingContents: {

    handler: function() {

        LiveHint.hide()
    }
},
importFail: {

    handler: function(e) {

        o.UI.hideLoadingIcon(),
        this.startModelingTime  &&  (HSApp.Util.EventTrack.instance().api("/action/EnterDIYEnv", {

            success: !1,
            time: Date.now() - this.startModelingTime,
            code: "ImportError",
            message: e,
            unique: !0
        }), this.startModelingTime = void 0)
}
},
importFinish: {

    handler: function(e) {

        o.UI.hideLoadingIcon(),
        this.startModelingTime  &&  (HSApp.Util.EventTrack.instance().api("/action/EnterDIYEnv", {

            success: !0,
            time: Date.now() - this.startModelingTime,
            code: "ImportSucceed"
        }), this.startModelingTime = void 0);
    var t = o.UI.getViewOptionsPopUpInst();
    t  &&  !this._localStorage.get(l)  &&  setTimeout((function() {

        t.open()
    }), 600)
}
},
end: {

    handler: function(e) {

        var t = Date.now(),
        n = HSApp.Util.EventTrack.instance();
        this.activeCommand = void 0;
        var a = HSApp.App.getApp().floorplan.displayLengthUnit;
        this._updateDisplayUnit(a, this._createUnitMap()),
        this.clearPropertybar();
        try {

            o.Handler.cmdMgr.receive("modeling.end", e),
            n.api("/action/ExitDIYEnv", {

                success: !0,
                time: Date.now() - t,
                code: "SUCCESS"
            })
    } catch (e) {

    throw n.api("/action/ExitDIYEnv", {

        success: !1,
        time: Date.now() - t,
        code: "ERROR",
        message: e
    }),
e
}
o.UI.hide(),
o.UI.hideLoadingIcon(),
HSApp.Util.AppTip.setTip(""),
HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools).onCustomizedModelingEnvironmentChanged(!1),
this._resetPageHeader();
var i = o.UI.getViewOptionsPopUpInst();
i  &&  i.close(),
o.UI.setRightmenuStatus(!1)
}
}
},
"command.selection": {

    start: {

        handler: function(e) {

            this._toolIconFileName = "selection.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_selection"),
            this.startCommand("command.selection"),
            this.showdefaultPropertybar(),
            e.toHideTooltip  &&  HSApp.Util.AppTip.setTip("")
        }
},
"selection.null": {

    handler: function(e) {

        this._toolIconFileName = "",
        this.selectionType = c.Null,
        this.selectionData = null,
        this.showdefaultPropertybar(),
        S.default.destroy(),
        w.default.destroy(),
        h.default.destroy(),
        o.UI.userguidePlugin.close(),
        e.toHideTooltip ? HSApp.Util.AppTip.setTip("") : (this.mirrorEnable = !1, o.UI.disableToolbarItem("plugin_customized_toolbar_assistant/plugin_customized_toolbar_flip"))
    }
},
"selection.mult": {

    handler: function(e) {

        this._toolIconFileName = "",
        this.selectionType = c.Mult,
        this.selectionData = e,
        this._showMultSelection(e),
        S.default.destroy(),
        h.default.destroy(),
        w.default.destroy(),
        o.UI.userguidePlugin.close(),
        HSApp.Util.AppTip.setTip("")
    }
},
"selection.line": {

    handler: function(e) {

        this._toolIconFileName = "line_normal.svg",
        this._toolName = ResourceManager.getString("plugin_customized_toolbar_line").split("(")[0],
        this.selectionType = c.Line,
        this.selectionData = e,
        this.showLineLength(e),
        S.default.destroy(),
        h.default.destroy(),
        w.default.destroy(),
        o.UI.userguidePlugin.close(),
        HSApp.Util.AppTip.setTip("")
    }
},
"selection.rect": {

    handler: function(e) {

        this._toolIconFileName = "rectangle_normal.svg",
        this.selectionType = c.Rect,
        this.selectionData = e,
        this._toolName = ResourceManager.getString("plugin_customized_toolbar_rect").split("(")[0],
        e.isCircle ? (this._toolName = ResourceManager.getString("plugin_customized_toolbar_circle").split("(")[0], this.showRadiusInput(!1, e)) : e.isEllipse ? (this._toolName = ResourceManager.getString("plugin_customized_toolbar_ellipse").split("(")[0], this.showRadiusInput(!0, e)) : e.segments ? (this._toolName = ResourceManager.getString("plugin_customized_toolbar_polygon").split("(")[0], this.showRectDimension(e)) : this.showRectDimension(e),
        S.default.destroy(),
        h.default.destroy(),
        w.default.destroy(),
        o.UI.userguidePlugin.close(),
        HSApp.Util.AppTip.setTip("")
    }
},
"selection.group": {

    handler: function(e) {

        this._toolIconFileName = "group.svg",
        this._toolName = ResourceManager.getString("plugin_customizedModeling_select_group").split("(")[0],
        this.selectionType = c.Group,
        this.selectionData = e,
        this._showUngroupItems(e),
        S.default.destroy(),
        h.default.destroy(),
        w.default.destroy(),
        o.UI.userguidePlugin.close(),
        HSApp.Util.AppTip.setTip("")
    }
},
"selection.lightband": {

    handler: function() {

        this._toolIconFileName = "light_strip_normal.svg",
        this._toolName = ResourceManager.getString("plugin_customized_toolbar_lightband").split("(")[0],
        this.selectionType = c.Lightband,
        this.showLightBandPropertybar(),
        S.default.destroy(),
        h.default.destroy(),
        w.default.destroy(),
        HSApp.Util.AppTip.setTip(ResourceManager.getString(""))
    }
},
"selection.molding": {

    handler: function(e) {

        S.default.show(e),
        S.default.updateState(e),
        this._toolIconFileName = "molding_normal.svg",
        this._toolName = ResourceManager.getString("plugin_customized_toolbar_molding").split("(")[0],
        this.selectionType = c.Molding,
        this._profileData = e.profileData,
        this.showmoldingPropertybar(this._profileData),
        w.default.destroy(),
        h.default.destroy(),
        HSApp.Util.AppTip.setTip("")
    }
},
"selection.lightslot": {

    handler: function(e) {

        h.default.create(e),
        h.default.updateState(e),
        this._toolIconFileName = "lightslot.svg",
        this._toolName = ResourceManager.getString("plugin_customized_toolbar_lightslot_automatic").split("(")[0],
        this.selectionType = c.LightSlot,
        this.showLightSlotPropertybar(),
        HSApp.Util.AppTip.setTip(""),
        S.default.destroy(),
        w.default.destroy()
    }
},
"selection.text": {

    handler: function(e) {

        this._toolIconFileName = "text_normal.svg",
        this._toolName = ResourceManager.getString("plugin_customized_toolbar_text").split("(")[0],
        this.selectionType = c.Text,
        w.default.create(e.text, e.thickness / 100, e.font, e.isDefault),
        HSApp.Util.AppTip.setTip(""),
        this.showdefaultPropertybar(),
        h.default.destroy(),
        S.default.destroy()
    }
},
"selection.content": {

    handler: function(e) {

        this._toolIconFileName = "content.svg",
        this._toolName = ResourceManager.getString("plugin_customized_toolbar_addcontent").split("(")[0],
        this.selectionType = c.Content,
        this.selectionData = e,
        S.default.destroy(),
        h.default.destroy(),
        w.default.destroy(),
        o.UI.userguidePlugin.close(),
        this.showContentPropertybar(e.profileData),
        HSApp.Util.AppTip.setTip("")
    }
},
"selection.guideLine": {

    handler: function(e) {

        this._toolIconFileName = "guideline.svg",
        this._toolName = ResourceManager.getString("plugin_customized_toolbar_guideline").split("(")[0],
        this.selectionType = c.GuideLine,
        this.selectionData = e,
        this.showGuideLinePropertybar(),
        S.default.destroy(),
        h.default.destroy(),
        w.default.destroy(),
        HSApp.Util.AppTip.setTip("")
    }
},
editGroup: {

    handler: function(e) {

        this._stepIntoGroupEdit()
    }
},
stepOutEditGroup: {

    handler: function(e) {

        this._stepOutCurrentGroupItem()
    }
},
moldingToolCloseCatalog: {

    handler: function(e) {

        o.UI.hideCatalog(),
        o.UI.postUIMessage("hs.molding", "noticeMoldingToolMsg", {
        })
}
}
},
"command.rect": {

    start: {

        handler: function() {

            this.startCommand("command.rect"),
            this._toolIconFileName = "rectangle_normal.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_rect").split("(")[0],
            S.default.destroy(),
            h.default.destroy(),
            w.default.destroy(),
            this.showRectInput(),
            HSApp.Util.AppTip.setTip("")
        }
},
userInput: {

    handler: function() {

        this._isSnapFromMode ? this._onUserInput("plugin_property_tool_input") : this._onUserInput("customizedmodeling_rect_input_x")
    }
},
updateLength: {

    handler: function(e) {

        if (this._isSnapFromMode) this.setDistanceValue(e);
        else {

            var t = "readonly"  ==  e.toString().toLowerCase(),
            n = this.getInputWidgetById("customizedmodeling_rect_input_x");
            n  &&  (this.disableUnit  &&  n.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.inch, 0), n.updateOptions({

                readOnly: t
            }));
        var a = this.getInputWidgetById("customizedmodeling_rect_input_y");
        a  &&  (this.disableUnit  &&  a.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.inch, 0), a.updateOptions({

            readOnly: t
        })),
    t ? o.UI.focusEditFrame() : this.setRectValue(e)
}
}
},
focusWidthInput: {

    handler: function() {

        $(".customizedmodeling_rect_input_y input").focus()
    }
}
},
"command.circle": {

    start: {

        handler: function() {

            var e = this;
            this.startCommand("command.circle"),
            this._toolIconFileName = "circle_normal.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_circle").split("(")[0],
            S.default.destroy(),
            h.default.destroy(),
            w.default.destroy(),
            this.showRadiusInput(!1),
            this._localStorage.get(r)  ||  o.UI.showLiveHint(ResourceManager.getString("plugin_customizedModeling_livehint_drawing_press_ctrl"), 5e3, (function() {

                LiveHint.hide(), e._localStorage.set(r, !0)
            })),
        HSApp.Util.AppTip.setTip("")
    }
},
refreshPropertyBar: {

    handler: function(e) {

        this.showRadiusInput(!1),
        e.initial
    }
},
userInput: {

    handler: function() {

        this._isSnapFromMode ? this._onUserInput("plugin_property_tool_input") : this._onUserInput("plugin_customizedModeling_input_radius")
    }
},
updateLength: {

    handler: function(e) {

        if (this._isSnapFromMode) this.setDistanceValue(e);
        else {

            var t = "readonly"  ==  e.toString().toLowerCase(),
            n = this.getInputWidgetById("plugin_customizedModeling_input_radius");
            n  &&  (n.updateOptions({

                readOnly: t
            }), this.disableUnit  &&  n.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.inch, 0)),
        t ? o.UI.focusEditFrame() : this.setRadiusValue(e, !1)
    }
}
}
},
"command.ellipse": {

    start: {

        handler: function() {

            var e = this;
            this.startCommand("command.ellipse"),
            this._toolIconFileName = "oval_normal.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_ellipse").split("(")[0],
            S.default.destroy(),
            h.default.destroy(),
            w.default.destroy(),
            this.showRadiusInput(!0),
            this._localStorage.get(r)  ||  o.UI.showLiveHint(ResourceManager.getString("plugin_customizedModeling_livehint_drawing_press_ctrl"), 5e3, (function() {

                LiveHint.hide(), e._localStorage.set(r, !0)
            })),
        HSApp.Util.AppTip.setTip("")
    }
},
refreshPropertyBar: {

    handler: function(e) {

        this.showRadiusInput(!0),
        e.initial
    }
},
userInput: {

    handler: function() {

        this._isSnapFromMode ? this._onUserInput("plugin_property_tool_input") : this._onUserInput("plugin_customizedModeling_input_ellipselength")
    }
},
updateLength: {

    handler: function(e) {

        if (this._isSnapFromMode) this.setDistanceValue(e);
        else {

            var t = "readonly"  ==  e.toString().toLowerCase(),
            n = this.getInputWidgetById("plugin_customizedModeling_input_ellipselength"),
            a = this.getInputWidgetById("plugin_customizedModeling_input_ellipsewidth");
            n  &&  (n.updateOptions({

                readOnly: t
            }), this.disableUnit  &&  n.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.inch, 0)),
        a  &&  (a.updateOptions({

            readOnly: t
        }), this.disableUnit  &&  a.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.inch, 0)),
    t ? o.UI.focusEditFrame() : this.setRadiusValue(e, !0)
}
}
},
focusWidthInput: {

    handler: function() {

        $(".plugin_customizedModeling_input_ellipsewidth input").focus()
    }
}
},
"command.polygon": {

    start: {

        handler: function() {

            var e = this;
            this.startCommand("command.polygon"),
            this._toolIconFileName = "polygon_normal.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_polygon").split("(")[0],
            S.default.destroy(),
            h.default.destroy(),
            w.default.destroy(),
            this.showPolygonProperty(void 0, !0),
            this._localStorage.get(r)  ||  o.UI.showLiveHint(ResourceManager.getString("plugin_customizedModeling_livehint_drawing_press_ctrl"), 5e3, (function() {

                LiveHint.hide(), e._localStorage.set(r, !0)
            })),
        HSApp.Util.AppTip.setTip("")
    }
},
userInput: {

    handler: function() {

        this._isSnapFromMode ? this._onUserInput("plugin_property_tool_input") : this._onUserInput("plugin_customizedModeling_input_polygon_radius")
    }
},
refreshPropertyBar: {

    handler: function(e) {

        this.showPolygonProperty(e.segments, e.initial)
    }
},
updateLength: {

    handler: function(e) {

        if (this._isSnapFromMode) this.setDistanceValue(e);
        else {

            var t = "readonly"  ==  e.toString().toLowerCase(),
            n = this.getInputWidgetById("plugin_customizedModeling_input_polygon_radius"),
            a = this.getInputWidgetById("plugin_customizedModeling_input_edges");
            n  &&  (n.updateOptions({

                readOnly: t
            }), this.disableUnit  &&  n.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.inch, 0)),
        a  &&  a.updateOptions({

            readOnly: t
        }),
    t ? o.UI.focusEditFrame() : this.setPolygonRadiusValue(e)
}
}
},
focusEdgeNumberInput: {

    handler: function() {

        $(".plugin_customizedModeling_input_edges input").focus()
    }
}
},
"command.text": {

    start: {

        handler: function() {

            this  &&  this.startCommand("command.text"),
            HSApp.Util.AppTip.setTip(""),
            this._toolIconFileName = "text_normal.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_text").split("(")[0],
            this.showdefaultPropertybar(),
            h.default.destroy(),
            S.default.destroy()
        }
},
startEditText: {

    handler: function() {

        w.default.create(),
        w.default.postTextChangeMessage(),
        w.default.focusTextInput(!0)
    }
},
endEditText: {

    handler: function() {

        w.default.destroy()
    }
},
focusTextInput: {

    handler: function(e) {

        w.default.focusTextInput(e.needSelect)
    }
},
updateTextPanel: {

    handler: function(e) {

        w.default.updateState({

            textHeight: e.thickness / 100
        })
}
}
},
"command.cad": {

    start: {

        handler: function() {

            this  &&  this.startCommand("command.cad"),
            S.default.destroy(),
            h.default.destroy(),
            w.default.destroy(),
            o.UI.hideCadUploadPopup(),
            HSApp.Util.AppTip.setTip("")
        }
},
enable: {

    handler: function() {

        o.UI.hideLiveHint(),
        this  &&  (this.isShowCadImportLiveHint = !1, this.isCadImportClick  &&  (this.isCadImportClick = !1, o.UI.showCadUploadPopup()))
    }
},
disable: {

    handler: function() {

        this  &&  (this.isShowCadImportLiveHint = !0)
    }
}
},
"command.line": {

    start: {

        handler: function() {

            var e = this;
            this.startCommand("command.line"),
            this._toolIconFileName = "line_normal.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_line").split("(")[0],
            S.default.destroy(),
            h.default.destroy(),
            w.default.destroy(),
            this.showDistanceInput();
            var t = navigator.platform.includes("Mac") ? "plugin_customizedModeling_tip_line_start_mac" : "plugin_customizedModeling_tip_line_start_win";
            HSApp.Util.AppTip.setTip(ResourceManager.getString(t)),
            this._localStorage.get(r)  ||  o.UI.showLiveHint(ResourceManager.getString("plugin_customizedModeling_livehint_drawing_press_ctrl"), 5e3, (function() {

                LiveHint.hide(), e._localStorage.set(r, !0)
            }))
    }
},
userInput: {

    handler: function() {

        this._onUserInput("plugin_property_tool_input")
    }
},
updateLength: {

    handler: function(e) {

        var t = "readonly"  ==  e.toString().toLowerCase(),
        n = this.getInputWidgetById("plugin_property_tool_input");
        n  &&  (n.updateOptions({

            readOnly: t
        }), this.disableUnit  &&  n.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.inch, 0)),
    t ? o.UI.focusEditFrame() : this.setDistanceValue(e)
}
}
},
"command.extrusion": {

    start: {

        handler: function() {

            this.startCommand("command.extrusion"),
            this._toolIconFileName = "extrusion_normal.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_extrusion").split("(")[0],
            S.default.destroy(),
            h.default.destroy(),
            w.default.destroy(),
            this.showDistanceInput(),
            HSApp.Util.AppTip.setTip("")
        }
},
userInput: {

    handler: function() {

        this._onUserInput("plugin_property_tool_input")
    }
},
updateLength: {

    handler: function(e) {

        var t = "readonly"  ==  e.toString().toLowerCase(),
        n = this.getInputWidgetById("plugin_property_tool_input");
        n  &&  (n.updateOptions({

            readOnly: t
        }), this.disableUnit  &&  n.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.inch, 0)),
    t ? o.UI.focusEditFrame() : this.setDistanceValue(e)
}
}
},
"command.fillet": {

    start: {

        handler: function() {

            this.startCommand("command.fillet"),
            this._toolIconFileName = "fillet_normal.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_fillet").split("(")[0],
            S.default.destroy(),
            h.default.destroy(),
            w.default.destroy(),
            this.showFilletInput(),
            HSApp.Util.AppTip.setTip(ResourceManager.getString("plugin_customizedModeling_tip_fillet_start"))
        }
},
userInput: {

    handler: function() {

        this._onUserInput("plugin_customizedModeling_input_fillet_start_distance")
    }
},
hint: {

    handler: function(e) {

        var t;
        if (e.arcCreateFailed  &&  (t = "plugin_customizedModeling_livehint_arc_create_failed"), t) {

            var n = ResourceManager.getString(t);
            o.UI.showLiveHint(n)
        }
}
},
updateLength: {

    handler: function(e) {

        var t = "readonly"  ==  e.toString().toLowerCase(),
        n = this.getInputWidgetById("plugin_customizedModeling_input_fillet_start_distance");
        n  &&  (n.updateOptions({

            readOnly: t
        }), this.disableUnit  &&  n.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.inch, 0)),
    t ? o.UI.focusEditFrame() : this.setFilletValue(e)
}
}
},
"command.molding": {

    start: {

        handler: function() {

            this.startCommand("command.molding"),
            this._toolIconFileName = "molding_normal.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_molding").split("(")[0],
            this._refreshContextualTool([]);
            var e = navigator.platform.includes("Mac") ? "plugin_customizedModeling_tip_lightband_start_mac" : "plugin_customizedModeling_tip_lightband_start_win";
            HSApp.Util.AppTip.setTip(ResourceManager.getString(e)),
            h.default.destroy(),
            w.default.destroy()
        }
},
showCatalog: {

    handler: function() {

        this.showMoldingInCatalog()
    }
},
complete: {

    handler: function() {

        S.default.destroy(),
        h.default.destroy()
    }
}
},
"command.lightband": {

    start: {

        handler: function() {

            this.startCommand("command.lightband"),
            this._toolIconFileName = "light_strip_normal.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_lightband").split("(")[0],
            S.default.destroy(),
            h.default.destroy(),
            w.default.destroy();
            var e = navigator.platform.includes("Mac") ? "plugin_customizedModeling_tip_lightband_start_mac" : "plugin_customizedModeling_tip_lightband_start_win";
            HSApp.Util.AppTip.setTip(ResourceManager.getString(e)),
            this._refreshContextualTool([])
        }
}
},
"command.lightbandsettings": {

    start: {

        handler: function() {

            this.startCommand("command.lightbandsettings"),
            this._toolIconFileName = "lightbandsettings.svg",
            this._toolName = ResourceManager.getString("plugin_manuallighting_tab_lightband").split("(")[0],
            S.default.destroy(),
            h.default.destroy(),
            w.default.destroy(),
            this.showdefaultPropertybar(),
            HSApp.Util.AppTip.setTip("")
        }
},
show: {

    handler: function(e) {

        var t = this,
        n = e.temperature,
        a = e.intensity;
        m.default.create(n, a, (function(e) {

            null  !=  e.temperature  &&  (n = e.temperature), null  !=  e.intensity  &&  (a = e.intensity)
        }), (function() {

        m.default.destroy(), o.UI.postUIMessage(t.activeCommand, "cancel", {
        })
}), (function() {

n = 4e3, a = HSCore.Model.MeshLight.defaultIntensity, m.default.reset(n, a)
}), (function() {

m.default.destroy(), o.UI.postUIMessage(t.activeCommand, "complete", {

    temperature: n,
    intensity: a
})
}))
}
},
complete: {

    handler: function() {

        m.default.destroy()
    }
}
},
"command.lightslot": {

    start: {

        handler: function() {

            this.startCommand("command.lightslot"),
            this._toolIconFileName = "lightslot.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_lightslot_automatic").split("(")[0],
            S.default.destroy(),
            w.default.destroy(),
            this._refreshContextualTool([]);
            var e = navigator.platform.includes("Mac") ? "plugin_customizedModeling_tip_lightband_start_mac" : "plugin_customizedModeling_tip_lightband_start_win";
            HSApp.Util.AppTip.setTip(ResourceManager.getString(e))
        }
},
showEditBox: {

    handler: function(e) {

        h.default.create({

            commandName: e.commandName,
            width: e.width,
            height: e.height,
            flip: e.flip,
            hasLightBand: e.hasLightBand
        })
}
},
complete: {

    handler: function() {

        h.default.destroy()
    }
}
},
"command.offset": {

    start: {

        handler: function() {

            this.startCommand("command.offset"),
            this._toolIconFileName = "offset_normal.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_offset").split("(")[0],
            S.default.destroy(),
            h.default.destroy(),
            w.default.destroy(),
            this.showDistanceInput(),
            HSApp.Util.AppTip.setTip("")
        }
},
userInput: {

    handler: function() {

        this._onUserInput("plugin_property_tool_input")
    }
},
updateLength: {

    handler: function(e) {

        var t = "readonly"  ==  e.toString().toLowerCase(),
        n = this.getInputWidgetById("plugin_property_tool_input");
        n  &&  (n.updateOptions({

            readOnly: t
        }), this.disableUnit  &&  n.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.inch, 0)),
    t ? o.UI.focusEditFrame() : this.setDistanceValue(e)
}
}
},
"command.move": {

    start: {

        handler: function(e) {

            o.UI.userguidePlugin.showCardViewer({

                key: "CustomizedModelingMove"
            }),
        this.startCommand("command.move"),
        this._toolIconFileName = "move_normal.svg",
        this._toolName = ResourceManager.getString("plugin_customized_toolbar_move").split("(")[0],
        S.default.destroy(),
        h.default.destroy(),
        w.default.destroy(),
        this.showDistanceInput(),
        HSApp.Util.AppTip.setTip("")
    }
},
userInput: {

    handler: function() {

        this._onUserInput("plugin_property_tool_input")
    }
},
updateLength: {

    handler: function(e) {

        var t = "readonly"  ==  e.toString().toLowerCase(),
        n = this.getInputWidgetById("plugin_property_tool_input");
        n  &&  (n.updateOptions({

            readOnly: t
        }), this.disableUnit  &&  n.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.inch, 0)),
    t ? o.UI.focusEditFrame() : this.setDistanceValue(e)
}
}
},
"command.guideline": {

    start: {

        handler: function(e) {

            this.startCommand("command.guideline"),
            this._toolIconFileName = "guideline.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_guideline").split("(")[0],
            this.showDistanceInput(),
            HSApp.Util.AppTip.setTip(""),
            w.default.destroy(),
            h.default.destroy(),
            S.default.destroy()
        }
},
userInput: {

    handler: function() {

        this._onUserInput("plugin_property_tool_input")
    }
},
updateLength: {

    handler: function(e) {

        var t = "readonly"  ==  e.toString().toLowerCase(),
        n = this.getInputWidgetById("plugin_property_tool_input");
        n  &&  (n.updateOptions({

            readOnly: t
        }), this.disableUnit  &&  n.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.inch, 0)),
    t  ||  this.setDistanceValue(e)
}
}
},
"command.rotateGuideline": {

    start: {

        handler: function(e) {

            this.startCommand("command.rotateGuideline"),
            this._toolIconFileName = "rotated_guideline.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_rotateguideline").split("(")[0],
            this.showRotateInput(),
            HSApp.Util.AppTip.setTip(ResourceManager.getString("plugin_customizedModeling_tip_guideline_rotate_initial")),
            w.default.destroy(),
            h.default.destroy(),
            S.default.destroy()
        }
},
userInput: {

    handler: function() {

        this._onUserInput("plugin_customizedModeling_input_rotate")
    }
},
updateLength: {

    handler: function(e) {

        var t = this.getInputWidgetById("plugin_customizedModeling_input_rotate");
        t  &&  t.updateOptions({

            readOnly: !1
        }),
    this.setRotateAngleValue(e)
}
},
updateRotateAngle: {

    handler: function(e) {

        var t = "readonly"  ==  e.toString().toLowerCase(),
        n = this.getInputWidgetById("plugin_customizedModeling_input_rotate");
        n  &&  (n.updateOptions({

            readOnly: t
        }), n.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.meter, 2)),
    t ? o.UI.focusEditFrame() : n.setValue(e)
}
}
},
"command.rotate": {

    start: {

        handler: function() {

            this.startCommand("command.rotate"),
            this._toolIconFileName = "rotate_normal.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_rotate").split("(")[0],
            S.default.destroy(),
            h.default.destroy(),
            w.default.destroy(),
            this.showRotateInput(),
            HSApp.Util.AppTip.setTip("")
        }
},
userInput: {

    handler: function() {

        this._onUserInput("plugin_customizedModeling_input_rotate")
    }
},
updateLength: {

    handler: function(e) {

        var t = this.getInputWidgetById("plugin_customizedModeling_input_rotate");
        t  &&  t.updateOptions({

            readOnly: !1
        }),
    this.setRotateAngleValue(e)
}
},
updateRotateAngle: {

    handler: function(e) {

        var t = "readonly"  ==  e.toString().toLowerCase(),
        n = this.getInputWidgetById("plugin_customizedModeling_input_rotate");
        n  &&  (n.updateOptions({

            readOnly: t
        }), n.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.meter, 0)),
    t ? o.UI.focusEditFrame() : n.setValue(e)
}
},
disableByHotkeys: {

    handler: function() {

        var e;
        clearTimeout(e);
        var t = new v.default;
        t.create(),
        e = setTimeout((function() {

            t.destroy()
        }), 5e3)
}
}
},
"command.lineraid": {

    start: {

        handler: function(e) {

            o.UI.userguidePlugin.showCardViewer({

                key: "CustomizedModelingLineRaid"
            }),
        this.startCommand("command.lineraid"),
        this._toolIconFileName = "raid_normal.svg",
        this._toolName = ResourceManager.getString("plugin_customized_toolbar_lineraid").split("(")[0],
        S.default.destroy(),
        h.default.destroy(),
        w.default.destroy(),
        this.showLineRaidPropertybar(e),
        HSApp.Util.AppTip.setTip(ResourceManager.getString(""))
    }
},
statusBarToolTip: {

    handler: function(e) {

        var t = ResourceManager.getString("plugin_customizedModeling_tip_" + e.tip);
        t  &&  e.tip  ||  (t = ""),
        HSApp.Util.AppTip.setTip(t)
    }
},
userInput: {

    handler: function() {

        var e = this.getInputWidgetById("plugin_customizedModeling_lineraid_distance"),
        t = this.getInputWidgetById("plugin_customizedModeling_lineraid_raidCount");
        e ? (this._onUserInput("plugin_customizedModeling_lineraid_distance"), this.disableUnit  &&  e.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.inch, 0)) : t ? this._onUserInput("plugin_customizedModeling_lineraid_raidCount") : this._onUserInput("plugin_property_tool_input")
    }
},
updateLength: {

    handler: function(e) {

        var t = "readonly"  ==  e.toString().toLowerCase(),
        n = this.getInputWidgetById("plugin_customizedModeling_lineraid_distance");
        n  &&  (n.updateOptions({

            readOnly: t
        }), this.disableUnit  &&  n.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.inch, 0));
    var a = this.getInputWidgetById("plugin_customizedModeling_lineraid_raidCount");
    a  &&  a.updateOptions({

        readOnly: t
    }),
this.setLineRaidDistance(e)
}
}
},
"command.radioraid": {

    start: {

        handler: function(e) {

            o.UI.userguidePlugin.showCardViewer({

                key: "CustomizedModelingRadioRaid"
            }),
        this.startCommand("command.radioraid"),
        this._toolIconFileName = "radioraid.svg",
        this._toolName = ResourceManager.getString("plugin_customized_toolbar_radioraid").split("(")[0],
        S.default.destroy(),
        h.default.destroy(),
        w.default.destroy(),
        this.showRadioRaidPropertybar(e),
        $(".propertyBarHint span").text()  ==  ResourceManager.getString("plugin_customizedModeling_tip_radioraid_plane_select")  ||  HSApp.Util.AppTip.setTip(ResourceManager.getString(""))
    }
},
updateLength: {

    handler: function(e) {

        var t = "readonly"  ==  e.toString().toLowerCase(),
        n = this.getInputWidgetById("plugin_customizedModeling_radioraid_rotate");
        n  &&  n.updateOptions({

            readOnly: t
        }),
    this.setRotateAngleValue(e)
}
},
updateHeightDelta: {

    handler: function(e) {

        var t = "readonly"  ==  e.toString().toLowerCase(),
        n = this.getInputWidgetById("plugin_customizedModeling_radioraid_heightDelta");
        n  &&  (n.updateOptions({

            readOnly: t
        }), this.disableUnit  &&  n.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.inch, 0)),
    !t  &&  n  &&  n.setValue(e)
}
},
userInput: {

    handler: function() {

        this._onUserInput("plugin_customizedModeling_radioraid_rotate")
    }
},
focusHeightDeltaInput: {

    handler: function() {

        $(".plugin_customizedModeling_radioraid_heightDelta input").focus()
    }
},
updateRotateAngle: {

    handler: function(e) {

        var t = "readonly"  ==  e.toString().toLowerCase(),
        n = this.getInputWidgetById("plugin_customizedModeling_radioraid_rotate");
        n  &&  (n.updateOptions({

            readOnly: t
        }), n.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.meter, 2)),
    !t  &&  n  &&  n.setValue(e),
    (n = this.getInputWidgetById("plugin_customizedModeling_radioraid_raidCount"))  &&  n.updateOptions({

        readOnly: t
    })
}
}
},
"command.mirror": {

    start: {

        handler: function(e) {

            this.startCommand("command.mirror"),
            this._toolIconFileName = "selection.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_flip").split("(")[0],
            S.default.destroy(),
            h.default.destroy(),
            w.default.destroy()
        }
},
enable: {

    handler: function(e) {

        var t = "plugin_customized_toolbar_assistant/plugin_customized_toolbar_flip";
        this.mirrorEnable = !0,
        o.UI.enableToolbarItem(t),
        o.UI._in2DMode  &&  o.UI.disableToolbarItem(t)
    }
},
disable: {

    handler: function(e) {

        this.mirrorEnable = !1,
        o.UI.disableToolbarItem("plugin_customized_toolbar_assistant/plugin_customized_toolbar_flip")
    }
}
},
"command.paste": {

    start: {

        handler: function() {

            this.startCommand("command.paste"),
            this.showDistanceInput()
        }
},
hint: {

    handler: function(e) {

        var t;
        if (e.moldingFilterOut ? t = "plugin_customizedModeling_livehint_orphan_molding_copy" : e.segmentFilterOut  &&  (t = "plugin_customizedModeling_livehint_orphan_segment_copy"), t) {

            var n = ResourceManager.getString(t);
            o.UI.showLiveHint(n)
        }
}
},
userInput: {

    handler: function() {

        this._onUserInput("plugin_property_tool_input")
    }
},
updateLength: {

    handler: function(e) {

        var t = "readonly"  ==  e.toString().toLowerCase(),
        n = this.getInputWidgetById("plugin_property_tool_input");
        n  &&  (n.updateOptions({

            readOnly: t
        }), this.disableUnit  &&  n.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.inch, 0)),
    t  ||  this.setDistanceValue(e)
}
}
},
"command.save": {

    start: {

        handler: function(e) {

            this.startCommand("command.save");
            var t = {

                name: "command.save",
                action: "doSave",
                data: {
                }
        };
    o.UI.postMessageToModeling(t)
}
},
requestSave: {

    handler: function(e) {

        e.triggeredByDIYSave = !0;
        var t = HSApp.Util.EventTrack.instance(),
        n = !!e.isDocumentValid;
        t.api("/action/saveDIYDocumentCheck", {

            success: n,
            time: e.consumedTime  ||  0,
            code: n ? "SUCCESS" : "ERROR"
        }),
    o.Handler.cmdMgr.receive("modeling.end", e)
}
},
requestAutoSave: {

    handler: function(e) {

        if (HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.CustomizedModeling) {

            e.triggeredByDIYAutoSave = !0;
            var t = HSApp.Util.EventTrack.instance(),
            n = !!e.isDocumentValid;
            t.api("/action/saveDIYDocumentCheck", {

                success: n,
                time: e.consumedTime  ||  0,
                code: n ? "SUCCESS" : "ERROR"
            }),
        o.Handler.cmdMgr.receive("modeling.end", e)
    }
}
},
enable: {

    handler: function(e) {

        o.UI.enableToolbarItem("plugin_customized_toolbar_save")
    }
},
disable: {

    handler: function(e) {

        o.UI.disableToolbarItem("plugin_customized_toolbar_save")
    }
}
},
"command.copy": {

    start: {

        handler: function() {
        }
},
enable: {

    handler: function() {

        o.UI.enableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_copy"),
        o.UI.enableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_duplicate"),
        S.default.destroy(),
        h.default.destroy()
    }
},
disable: {

    handler: function() {

        o.UI.disableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_copy"),
        o.UI.disableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_duplicate")
    }
}
},
"command.arch": {

    start: {

        handler: function() {

            var e = this;
            this.startCommand("command.arch"),
            this._toolIconFileName = "arc_normal.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_arch").split("(")[0],
            S.default.destroy(),
            h.default.destroy(),
            w.default.destroy(),
            this.showDistanceInput(),
            this._localStorage.get(r)  ||  o.UI.showLiveHint(ResourceManager.getString("plugin_customizedModeling_livehint_drawing_press_ctrl"), 5e3, (function() {

                LiveHint.hide(), e._localStorage.set(r, !0)
            })),
        HSApp.Util.AppTip.setTip("")
    }
},
userInput: {

    handler: function() {

        this._onUserInput("plugin_property_tool_input")
    }
},
updateLength: {

    handler: function(e) {

        var t = "readonly"  ==  e.toString().toLowerCase(),
        n = this.getInputWidgetById("plugin_property_tool_input");
        n  &&  (n.updateOptions({

            readOnly: t
        }), this.disableUnit  &&  n.setFixedUnitTypeAndDigits(HSCore.Util.Unit.LengthUnitTypeEnum.inch, 0)),
    t ? o.UI.focusEditFrame() : this.setDistanceValue(e)
}
}
},
"command.sweep": {

    start: {

        handler: function() {

            o.UI.userguidePlugin.showCardViewer({

                key: "CustomizedModelingSweep"
            }),
        this.startCommand("command.sweep"),
        this._toolIconFileName = "sweep_normal.svg",
        this._toolName = ResourceManager.getString("plugin_customized_toolbar_sweep").split("(")[0],
        S.default.destroy(),
        h.default.destroy(),
        w.default.destroy(),
        this.showdefaultPropertybar(),
        HSApp.Util.AppTip.setTip(ResourceManager.getString("plugin_customizedModeling_tip_sweep_start"))
    }
}
},
"command.measure": {

    start: {

        handler: function() {

            this._toolIconFileName = "measure.svg",
            this._toolName = ResourceManager.getString("plugin_customized_toolbar_measure").split("(")[0],
            this.startCommand("command.measure"),
            this.showMeasureDistance(),
            S.default.destroy(),
            h.default.destroy(),
            w.default.destroy(),
            HSApp.Util.AppTip.setTip("")
        }
}
},
"command.use2Dcamera": {

    start: {

        handler: function() {

            o.UI.disableToolbarItem("plugin_customized_toolbar_extrusion"),
            o.UI.disableToolbarItem("plugin_customized_toolbar_sweep")
        }
}
},
"command.use3Dcamera": {

    start: {

        handler: function() {

            o.UI.enableToolbarItem("plugin_customized_toolbar_extrusion"),
            o.UI.enableToolbarItem("plugin_customized_toolbar_sweep")
        }
}
},
"command.planeProjection": {

    start: {

        handler: function() {

            this._toolIconFileName = "selection.svg",
            this._toolName = ResourceManager.getString("plugin_customizedModeling_plane_projection").split("(")[0],
            this.startCommand("command.planeProjection"),
            this.showdefaultPropertybar(),
            HSApp.Util.AppTip.setTip(ResourceManager.getString("plugin_customizedModeling_tip_plane_projection_choose_xray")),
            o.UI._in2DMode = !0,
            ["plugin_customized_toolbar_exit",
                "plugin_customized_toolbar_move",
                "plugin_customized_toolbar_cadimport",
                "plugin_customized_toolbar_extrusion",
                "plugin_customized_toolbar_sweep",
                "plugin_customized_toolbar_lightslot/plugin_customized_toolbar_lightslot_automatic",
                "plugin_customized_toolbar_addcontent",
                "plugin_customized_toolbar_ceiling",
                "plugin_customized_toolbar_viewOptions/plugin_customized_toolbar_hideBackground",
                "plugin_customized_toolBar_edit/plugin_customized_toolbar_toggleShowAll"].forEach((function(e) {

                o.UI.disableToolbarItem(e)
            })),
        o.UI.showLiveHint(ResourceManager.getString("plugin_customizedModeling_livehint_enter_plane_projection"), 5e3, (function() {

            LiveHint.hide()
        }))
}
}
},
"command.useOrthoCamera": {

    start: {

        handler: function() {

            o.UI.enableToolbarItem("plugin_customized_toolbar_extrusion"),
            o.UI.enableToolbarItem("plugin_customized_toolbar_sweep")
        }
}
},
"command.endPlaneProjection": {

    start: {

        handler: function() {

            o.UI._in2DMode = !1,
            ["plugin_customized_toolbar_move",
                "plugin_customized_toolbar_cadimport",
                "plugin_customized_toolbar_extrusion",
                "plugin_customized_toolbar_sweep",
                "plugin_customized_toolbar_lightslot/plugin_customized_toolbar_lightslot_automatic",
                "plugin_customized_toolbar_addcontent",
                "plugin_customized_toolbar_ceiling",
                "plugin_customized_toolbar_viewOptions/plugin_customized_toolbar_hideBackground",
                "plugin_customized_toolBar_edit/plugin_customized_toolbar_toggleShowAll"].forEach((function(e) {

                o.UI.enableToolbarItem(e)
            })),
        0   == =  this._groupEditLevel  &&  o.UI.enableToolbarItem("plugin_customized_toolbar_exit")
    }
}
},
"command.snapFrom": {

    start: {

        handler: function() {

            this._isSnapFromMode = !0,
            this.activeCommand,
            this._toolIconFileName = "measure.svg",
            this._toolName = "",
            this.showDistanceInput(!0),
            HSApp.Util.AppTip.setTip(ResourceManager.getString("plugin_customizedModeling_tip_snapping"))
        }
},
end: {

    handler: function(e) {

        this._isSnapFromMode = !1;
        var t = this[this.activeCommand];
        if (t) {

            var n = t.start.handler;
            n  &&  n(e)
        }
}
}
},
"webcad.log": {

    onError: {

        handler: function(e) {

            for (var t in e) o.Handler.logger.error(e[t])
        }
}
},
"shortcut.onPassed": {

    tab: {

        handler: function(e) {

            "2D"   == =  e.type ? (this._currectCamera = this.ceilingCameraMode._2D, $(".customizedmodeling3DBtn").removeClass("active"), $(".customizedmodelingOrthoBtn").removeClass("active"), $(".customizedmodeling2DBtn").addClass("active")) : (this._currectCamera = this.ceilingCameraMode._3D, $(".customizedmodeling3DBtn").addClass("active"), $(".customizedmodeling2DBtn").removeClass("active"))
        }
},
C_p: {

    handler: function(e) {

        var t = o.UI.isModelingCeiling();
        "Ortho"   == =  e.type ? (this._currectCamera = t ? this.ceilingCameraMode._Ortho : this.featureWallCameraMode._Ortho, $(".customizedmodeling3DBtn").removeClass("active"), $(".customizedmodeling2DBtn").removeClass("active"), $(".customizedmodelingOrthoBtn").addClass("active")) : (this._currectCamera = t ? this.ceilingCameraMode._3D : this.featureWallCameraMode._3D, $(".customizedmodeling3DBtn").addClass("active"), $(".customizedmodelingOrthoBtn").removeClass("active"), $(".customizedmodeling2DBtn").removeClass("active"))
    }
},
C_h: {

    handler: function() {

        var e = o.UI.customizedModelingToolbar.getItem("plugin_customized_toolbar_viewOptions/plugin_customized_toolbar_hideBackground"),
        t = !e.isChecked;
        e.setChecked(t),
        e.isChecked = t
    }
},
Alt_2: {

    handler: function(e) {

        HSApp.App.getApp().appSettings.viewRenderingMode = "togglefacewireframemode",
        o.UI.postUIMessage("command.togglefacewireframemode", "start"),
        this._items[0] = this.generateRenderModeDropDownItm()[0],
        o.UI.contextualToolPlugin.refresh(),
        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Customize, "customized_togglefacewireframemode_event")
    }
},
Alt_3: {

    handler: function(e) {

        HSApp.App.getApp().appSettings.viewRenderingMode = "togglefacewireframematerialmode",
        o.UI.postUIMessage("command.togglefacewireframematerialmode", "start"),
        this._items[0] = this.generateRenderModeDropDownItm()[0],
        o.UI.contextualToolPlugin.refresh(),
        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Customize, "customized_togglefacewireframematerialmode_event")
    }
},
Alt_4: {

    handler: function(e) {

        HSApp.App.getApp().appSettings.viewRenderingMode = "togglewireframemode",
        o.UI.postUIMessage("command.togglewireframemode", "start"),
        this._items[0] = this.generateRenderModeDropDownItm()[0],
        o.UI.contextualToolPlugin.refresh(),
        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Customize, "customized_togglewireframemode_event")
    }
}
},
"tooltip.show": {

    statusBarToolTip: {

        handler: function(e) {

            var t = ResourceManager.getString("plugin_customizedModeling_tip_" + e.tip);
            t  &&  e.tip  ||  (t = ""),
            HSApp.Util.AppTip.setTip(t)
        }
}
},
"livehint.show": {

    liveHint: {

        handler: function(e) {

            var t = ResourceManager.getString("plugin_customizedModeling_livehint_" + e.hint);
            o.UI.showLiveHint(t)
        }
}
},
updatePointerTooltip: {

    start: {

        handler: function(e) {

            f.default.create({

                mouseX: e.x,
                mouseY: e.y,
                content: e.title
            })
    }
},
end: {

    handler: function(e) {

        f.default.destroy()
    }
}
},
"command.hide": {

    start: {

        handler: function() {
        }
},
enable: {

    handler: function() {

        o.UI.enableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_hide"),
        o.UI.enableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_delete")
    }
},
disable: {

    handler: function() {

        o.UI.disableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_hide"),
        o.UI.disableToolbarItem("plugin_customized_toolBar_edit/plugin_customized_toolBar_edit_delete")
    }
}
},
"mouse.rightclick": {

    onrightclick: {

        handler: function(e) {

            o.UI.showMenu(e.evt._data)
        }
}
},
"mouse.leftclick": {

    onleftclick: {

        handler: function(e) {

            o.UI.menuPlugin.hideRightMenu(),
            o.UI.closeIndependent()
        }
}
},
"command.escape": {

    onescape: {

        handler: function(e) {

            o.UI.menuPlugin.hideRightMenu(),
            e  &&  e.stepOutCurrentGroupEdit  &&  this._stepOutCurrentGroupItem()
        }
}
}
},
o.ModelingMsgHandler.SelectionType = c
}
