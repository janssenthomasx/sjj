/**
 * Module: PropertyTreeParseUtil
 * Original ID: 104699
 * Exports: PropertyTreeParseUtil
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PropertyTreeParseUtil = void 0;
var o = a(n(420799)),
i = a(n(684190)),
r = a(n(999944)),
l = n(635589),
s = n(288824),
c = a(n(866939)),
u = n(777717),
p = n(555330),
d = n(969029),
g = n(853024);

function f(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return m(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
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

function m(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
t.PropertyTreeParseUtil = function() {

    function e(t) {

        (0, i.default)(this, e),
        this.entity = t,
        this.cmdMgr = void 0,
        this.catalogPlugin = void 0,
        this.options = void 0,
        this.cmdMgr = HSApp.App.getApp().cmdManager,
        this.catalogPlugin = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog)
    }
return (0, r.default)(e, [{

        key: "hookPropertyItem",
        value: function(e) {

            var t = this;
            this.options = e;
            var n = [],
            a = this.entity.parameters.propertytree,
            i = {

                type: HSFPConstants.PropertyBarType.PropertyBar,
                label: a  &&  a.title  &&  "root"  ! ==   a.title ? a.title : this.options.title
            };
        if (n.push(i), !a) return n.push.apply(n, [{

                id: "parametric-model-first-level-tab-1",
                label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
                type: HSFPConstants.PropertyBarType.FirstLevelNode,
                uiMode: [HSFPConstants.UIMode.layoutDesignMode],
                items: [{

                        id: "parametric-model-basic-property",
                        label: ResourceManager.getString("plugin_propertybar_basic_setting"),
                        type: HSFPConstants.PropertyBarType.SecondLevelNode,
                        resetItem: {

                            onResetClick: this.options.onBasicPropertyResetClick
                        },
                    items: this.options.basicPropertyItems,
                    uiMode: [HSFPConstants.UIMode.layoutDesignMode]
                }]
    }]), n;
var r, l = [],
s = f(a.children);
try {

    for (s.s(); !(r = s.n()).done;) {

        var c = r.value;
        2   == =  c.level  &&  l.push(c)
    }
} catch (e) {

s.e(e)
} finally {

s.f()
}
return HSApp.App.getApp().appSettings.layoutDesignMode  &&  (l = [l[0]]), l.length > 1 ? n.push.apply(n, (0, o.default)(a.children.map((function(e) {

    return t.hookPropertyChildItem(e, a)
})))) : n.push.apply(n, [{

    id: "parametric-model-first-level-tab-1",
    label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
    type: HSFPConstants.PropertyBarType.FirstLevelNode,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    items: [{

            id: "parametric-model-basic-property",
            label: ResourceManager.getString("plugin_propertybar_basic_setting"),
            type: HSFPConstants.PropertyBarType.SecondLevelNode,
            resetItem: {

                onResetClick: this.options.onBasicPropertyResetClick
            },
        items: this.options.basicPropertyItems,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode]
    }]
}, {

id: "parametric-model-first-level-tab-2",
label: ResourceManager.getString("plugin_propertybar_style_setting"),
type: HSFPConstants.PropertyBarType.FirstLevelNode,
items: a.children[0].children.map((function(e) {

    return t.hookPropertyChildItem(e, a)
}))
}]), n
}
}, {

key: "hookPropertyChildItem",
value: function(e, t) {

    if (e) switch (e.type) {

        case p.IPropertyTreeNodeType.FLOAT:
        return this._hookPropertyFLOAT(e);
        case p.IPropertyTreeNodeType.INTEGER:
        return this._hookPropertyINTEGER(e);
        case p.IPropertyTreeNodeType.BOOLEAN:
        return this._hookPropertyBOOLEAN(e);
        case p.IPropertyTreeNodeType.STRING:
        return this._hookPropertySTRING(e);
        case p.IPropertyTreeNodeType.LABEL:
        return this._hookPropertyLabel(e);
        case p.IPropertyTreeNodeType.MATERIAL:
        return this._hookPropertyMATERIIAL(e);
        case d.EN_PROPERTY_PANEL_WIN_SUB_PART_TYPE:
        case d.EN_PROPERTY_PANEL_CONTENT_TYPE:
        return this._hookPropertySubpart(e);
        case p.IPropertyTreeNodeType.PROFILE:
        return this._hookPropertyPROFILE(e);
        case p.IPropertyTreeNodeType.MOLDING:
        if (this.entity instanceof l.HSCore.Model.NCPBackgroundWallUnit) return this.options.hookPropertyMolding(e);
        break;
        default:
        var n = this._hookPropertyLevel(e, t);
        if (n) return n
    }
}
}, {

key: "_hookPropertyLevel",
value: function(e, t) {

    var n = this;
    if (e.children) {

        if (2   == =  e.level) {

            var a = t.children.findIndex((function(t) {

                return t.reactKey   == =  e.reactKey
            }));
        return 0   == =  a  &&  0  ! ==   t.children.length ? {

            id: "parametric-model-first-level-tab-".concat(e.reactKey),
            label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
            type: HSFPConstants.PropertyBarType.FirstLevelNode,
            items: [{

                    id: "parametric-model-basic-property",
                    label: ResourceManager.getString("plugin_propertybar_basic_setting"),
                    type: HSFPConstants.PropertyBarType.SecondLevelNode,
                    resetItem: {

                        onResetClick: this.options.onBasicPropertyResetClick
                    },
                items: this.options.basicPropertyItems
            }].concat((0, o.default)(e.children.map((function(e) {

        return n.hookPropertyChildItem(e, t)
    }))))
} : {

id: "parametric-model-first-level-tab-".concat(e.reactKey),
label: 1   == =  a ? ResourceManager.getString("plugin_propertybar_style_setting") : e.title,
type: HSFPConstants.PropertyBarType.FirstLevelNode,
items: e.children.map((function(e) {

    return n.hookPropertyChildItem(e, t)
}))
}
}
if (3   == =  e.level) return e.boolInputData ? {

    id: e.reactKey,
    label: e.title,
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    status: e.boolInputData.value,
    onStatusChange: function(t) {

        n.options.onBoolInputDataChange(e, t)
    },
resetItem: e.onRightTitleClick  &&  {

    onResetClick: function() {

        n.options.onResetClick(e)
    }
},
items: e.children.map((function(e) {

    return n.hookPropertyChildItem(e, t)
}))
} : {

id: e.reactKey,
label: e.title,
type: HSFPConstants.PropertyBarType.SecondLevelNode,
disableShow: 0   == =  e.children.length,
resetItem: e.onRightTitleClick  &&  {

    onResetClick: function() {

        n.options.onResetClick(e)
    }
},
items: e.children.map((function(e) {

    return n.hookPropertyChildItem(e, t)
}))
}
}
}
}, {

key: "_setDropdownList",
value: function(e) {

    var t, n = [],
    a = f(e);
    try {

        for (a.s(); !(t = a.n()).done;) {

            var o = t.value;
            n.push({

                id: o,
                title: o
            })
    }
} catch (e) {

a.e(e)
} finally {

a.f()
}
return n
}
}, {

key: "_hookPropertyFLOAT",
value: function(e) {

    var t = this,
    n = g.ParametricModelPropertyBarUtil.getSizeRangeByNode(e),
    a = n.minSize,
    o = n.maxSize;
    switch (e.limitType) {

        case "INTERVAL":
        case "NONE":
        return {

            id: e.reactKey,
            type: PropertyBarControlTypeEnum.sliderInput,
            uniqueKey: !0,
            data: {

                label: e.friendlyName,
                name: e.friendlyName,
                options: {

                    rules: {

                        range: {

                            min: a,
                            max: o
                        }
                },
            includeUnit: !0,
            readOnly: e.readonly,
            unitType: g.ParametricModelPropertyBarUtil.getUnitByUnitType(e.unit),
            displayDigits: g.ParametricModelPropertyBarUtil.getDisplayDigits(e.unit)
        },
    disabled: e.readonly,
    value: g.ParametricModelPropertyBarUtil.getInputValueByUnitType(e.unit, e.value),
    onValueChangeEnd: function(n) {

        var a = g.ParametricModelPropertyBarUtil.getOutputValueByUnitType(e.unit, n.detail.value);
        t.options.onValueChange(e, a)
    }
}
};
case "OPTIONS":
return {

    id: e.reactKey,
    type: HSFPConstants.PropertyBarType.DropdownInput,
    data: {

        title: e.friendlyName,
        defaultValue: g.ParametricModelPropertyBarUtil.getOptionsDropdownValue(e.value, e.unit),
        editable: !1,
        disabled: e.readonly,
        options: g.ParametricModelPropertyBarUtil.getOptionsDropdownList(e.options, e.unit),
        suffix: g.ParametricModelPropertyBarUtil.getOptionsDropdownSuffix(e.unit),
        onChange: function(n) {

            var a = g.ParametricModelPropertyBarUtil.getOptionsDropdownOutputValue(n, e.unit);
            t.options.onValueChange(e, a)
        }
}
};
case "INCREMENT":
return {

    id: e.reactKey,
    type: HSFPConstants.PropertyBarType.LengthInput,
    data: {

        name: e.friendlyName,
        label: e.friendlyName,
        value: g.ParametricModelPropertyBarUtil.getInputValueByUnitType(e.unit, e.value),
        disabled: e.readonly,
        lengthStep: e.step ? e.step : 1,
        options: {

            rules: {

                range: {

                    min: a,
                    max: o
                }
        },
    includeUnit: !0,
    unitType: g.ParametricModelPropertyBarUtil.getUnitByUnitType(e.unit),
    displayDigits: g.ParametricModelPropertyBarUtil.getDisplayDigits(e.unit),
    readOnly: e.readonly
},
onValueChange: function(n) {

    var a = g.ParametricModelPropertyBarUtil.getOutputValueByUnitType(e.unit, n.detail.value);
    t.options.onValueChange(e, a)
}
}
};
case "FIXED":
return {

    id: e.reactKey,
    type: PropertyBarControlTypeEnum.sliderInput,
    uniqueKey: !0,
    data: {

        label: e.friendlyName,
        name: e.friendlyName,
        options: {

            rules: {

                range: {

                    min: a,
                    max: o
                }
        },
    includeUnit: !0,
    readOnly: !0,
    unitType: g.ParametricModelPropertyBarUtil.getUnitByUnitType(e.unit),
    displayDigits: g.ParametricModelPropertyBarUtil.getDisplayDigits(e.unit)
},
disabled: !0,
value: g.ParametricModelPropertyBarUtil.getInputValueByUnitType(e.unit, e.value),
onValueChangeEnd: function(n) {

    var a = g.ParametricModelPropertyBarUtil.getOutputValueByUnitType(e.unit, n.detail.value);
    t.options.onValueChange(e, a)
}
}
};
default:
return {
}
}
}
}, {

key: "_hookPropertyINTEGER",
value: function(e) {

    var t = this,
    n = g.ParametricModelPropertyBarUtil.getSizeRangeByNode(e),
    a = n.minSize,
    o = n.maxSize;
    switch (e.limitType) {

        case "OPTIONS":
        return {

            id: e.reactKey,
            type: HSFPConstants.PropertyBarType.DropdownInput,
            data: {

                title: e.friendlyName,
                defaultValue: g.ParametricModelPropertyBarUtil.getOptionsDropdownValue(e.value, e.unit),
                editable: !1,
                disabled: e.readonly,
                options: g.ParametricModelPropertyBarUtil.getOptionsDropdownList(e.options, e.unit),
                suffix: g.ParametricModelPropertyBarUtil.getOptionsDropdownSuffix(e.unit),
                onChange: function(n) {

                    var a = g.ParametricModelPropertyBarUtil.getOptionsDropdownOutputValue(n, e.unit);
                    t.options.onValueChange(e, a)
                }
        }
};
case "INTERVAL":
case "NONE":
return {

    id: e.reactKey,
    type: HSFPConstants.PropertyBarType.LengthInput,
    data: {

        name: e.friendlyName,
        label: e.friendlyName,
        value: g.ParametricModelPropertyBarUtil.getInputValueByUnitType(e.unit, e.value),
        disabled: e.readonly,
        options: {

            rules: {

                range: {

                    min: a,
                    max: o
                }
        },
    includeUnit: !0,
    readOnly: e.readonly,
    unitType: g.ParametricModelPropertyBarUtil.getUnitByUnitType(e.unit),
    displayDigits: g.ParametricModelPropertyBarUtil.getDisplayDigits(e.unit)
},
onValueChange: function(n) {

    var a = g.ParametricModelPropertyBarUtil.getOutputValueByUnitType(e.unit, n.detail.value);
    t.options.onValueChange(e, a)
}
}
};
case "INCREMENT":
return {

    id: e.reactKey,
    type: HSFPConstants.PropertyBarType.LengthInput,
    data: {

        name: e.friendlyName,
        label: e.friendlyName,
        value: g.ParametricModelPropertyBarUtil.getInputValueByUnitType(e.unit, e.value),
        disabled: e.readonly,
        lengthStep: e.step ? e.step : 1,
        options: {

            rules: {

                range: {

                    min: a,
                    max: o
                }
        },
    includeUnit: !0,
    unitType: g.ParametricModelPropertyBarUtil.getUnitByUnitType(e.unit),
    displayDigits: g.ParametricModelPropertyBarUtil.getDisplayDigits(e.unit),
    readOnly: e.readonly
},
onValueChange: function(n) {

    var a = g.ParametricModelPropertyBarUtil.getOutputValueByUnitType(e.unit, n.detail.value);
    t.options.onValueChange(e, a)
}
}
};
case "FIXED":
return {

    id: e.reactKey,
    type: HSFPConstants.PropertyBarType.LengthInput,
    data: {

        name: e.friendlyName,
        label: e.friendlyName,
        value: g.ParametricModelPropertyBarUtil.getInputValueByUnitType(e.unit, e.value),
        disabled: !0,
        options: {

            rules: {

                range: {

                    min: a,
                    max: o
                }
        },
    includeUnit: !0,
    unitType: g.ParametricModelPropertyBarUtil.getUnitByUnitType(e.unit),
    displayDigits: g.ParametricModelPropertyBarUtil.getDisplayDigits(e.unit),
    readOnly: !0
},
onValueChange: function(n) {

    var a = g.ParametricModelPropertyBarUtil.getOutputValueByUnitType(e.unit, n.detail.value);
    t.options.onValueChange(e, a)
}
}
};
default:
return {
}
}
}
}, {

key: "_hookPropertyPROFILE",
value: function(e) {

    var t = this,
    n = e.readonly,
    a = null  ==  e ? void 0 : e.limitType;
    return {

        id: "style-setting-profile-imageButton-".concat(e.reactKey),
        type: HSFPConstants.PropertyBarType.ImageButton,
        data: {

            seekId: e.value,
            disabled: n  ||  a  &&  "FIXED"   == =  a,
            onClick: function() {

                t.options.onProfileReplaceClick(e)
            }
    }
}
}
}, {

key: "_hookPropertyBOOLEAN",
value: function(e) {

    var t = this;
    switch (e.limitType) {

        case "NONE":
        return {

            id: e.reactKey,
            type: HSFPConstants.PropertyBarType.Switch,
            data: {

                label: e.friendlyName,
                name: e.friendlyName,
                checked: e.value,
                disabled: e.readonly,
                onChange: function(n) {

                    var a = n;
                    t.options.onValueChange(e, a)
                }
        }
};
case "FIXED":
return {

    id: e.reactKey,
    type: HSFPConstants.PropertyBarType.Switch,
    data: {

        label: e.friendlyName,
        name: e.friendlyName,
        checked: e.value,
        disabled: !0,
        onChange: function(n) {

            var a = n;
            t.options.onValueChange(e, a)
        }
}
};
default:
return {
}
}
}
}, {

key: "_hookPropertySTRING",
value: function(e) {

    var t = this;
    switch (e.limitType) {

        case "OPTIONS":
        return {

            id: e.reactKey,
            type: HSFPConstants.PropertyBarType.DropdownInput,
            data: {

                title: e.friendlyName,
                defaultValue: e.value,
                editable: !1,
                disabled: e.readonly,
                options: this._setDropdownList(e.options),
                onChange: function(n) {

                    t.options.onValueChange(e, n)
                }
        }
};
case "FIXED":
return {

    id: "property-string-disabled-".concat(e.reactKey),
    getRenderItem: function() {

        return (0, s.getLabelInputDisabledCom)({

            label: e.friendlyName,
            value: e.value
        })
}
};
default:
return {
}
}
}
}, {

key: "_hookPropertyLabel",
value: function(e) {

    return {

        id: "property-text-".concat(e.reactKey),
        getRenderItem: function() {

            return (0, c.default)(e.value)
        }
}
}
}, {

key: "_hookPropertyMATERIIAL",
value: function(t) {

    var n = this,
    a = t.readonly,
    o = null  ==  t ? void 0 : t.limitType,
    i = t.name,
    r = e.getMaterialInfoByVariableName(this.entity, i);
    return [{

            id: "style-setting-material-imageButton-".concat(t.reactKey),
            type: HSFPConstants.PropertyBarType.ImageButton,
            data: {

                seekId: t.value,
                disabled: a  ||  o  &&  "FIXED"   == =  o,
                disableIcon: !r,
                icon: "hs_shuxingmianban_xuanzhuan45",
                onIconClick: function() {

                    n.options.getMaterialEditCardProps(n.entity, t).onRotateIconClick()
                },
            materialEditIcon: r,
            materialEditClick: function() {

                (0, u.ShowMaterialEditComponent)(n.options.getMaterialEditCardProps(n.entity, t))
            },
        onClick: function() {

            n.options.getMaterialEditCardProps(n.entity, t).onReplaceBtnClick()
        }
}
}]
}
}, {

key: "_hookPropertySubpart",
value: function(e) {

    var t = this,
    n = e.readonly,
    a = null  ==  e ? void 0 : e.limitType;
    return [{

            id: "style-setting-subpart-imageButton-".concat(e.reactKey),
            type: HSFPConstants.PropertyBarType.ImageButton,
            data: {

                seekId: e.value,
                disabled: !adskUser.benefits.HardDecoBgEnt  ||  n  ||  a  &&  "FIXED"   == =  a,
                onClick: function() {

                    var n, a;
                    null   == =  (n = (a = t.options).onReplaceSubpartClick)  ||  void 0   == =  n  ||  n.call(a, t.entity, e)
                }
        }
}]
}
}], [{

key: "getMaterialInfoByVariableName",
value: function(e, t) {

    if (t  &&  e) {

        var n = new l.HSCore.Model.ParametricModelDecorator(e).getFacesInfoByVariableName(t);
        if (n.length > 0)
        if (!n.find((function(e) {

            return !0   == =  e.isFaceSupportPaintMaterial
        }))) {

        var a = n[0],
        o = a.entity.defaultmaterialmap.get(a.faceTag).material,
        i = l.HSCore.Util.NCParametricModelMaterial.getMaterialInfo(o);
        return l.HSCore.Util.NCParametricModelMaterial.isOldVersionByFaceTag(a.entity, a.faceTag)  &&  (i.offsetX = -i.offsetX), {

            seekId: i.seekId,
            rotation: i.rotation,
            sliderOffsetX: i.offsetX,
            sliderOffsetY: i.offsetY,
            maxSliderX: i.maxSliderX,
            maxSliderY: i.maxSliderY,
            scaleX: i.scaleX,
            scaleY: i.scaleY
        }
}
}
}
}])
}()
}
