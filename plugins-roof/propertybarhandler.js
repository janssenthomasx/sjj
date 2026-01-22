/**
 * Module: PropertyBarHandler
 * Original ID: 186005
 * Exports: PropertyBarHandler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PropertyBarHandler = void 0;
var r = a(n(420799)),
o = a(n(684190)),
i = a(n(999944)),
s = n(635589),
l = a(n(398957)),
u = a(n(220363)),
c = n(731930);

function d(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return p(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
r = function() {
};
return {

    s: r,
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
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return i = e.done,
    e
},
e: function(e) {

    s = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw o
}
}
}
}

function p(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
t.PropertyBarHandler = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.app = void 0, this.handrailEnabled = void 0, this.cmdMgr = void 0, this.catalogplugin = void 0, this._mixPaintPluginHelper = void 0, this._imageRoot = "", this.app = HSApp.App.getApp(), this.catalogplugin = this.app.pluginManager.getPlugin("hsw.plugin.catalog.Plugin"), this.cmdMgr = this.app.cmdManager, this._mixPaintPluginHelper = HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper, this.handrailEnabled = !1, this._imageRoot = "".concat(HSApp.Config.RES_BASEPATH, "v2/image/general/").concat(this.app.appParams.locale, "/")
    }), [{

        key: "getProperty",
        value: function(e) {

            LiveHint.hide();
            var t = null  ==  e ? void 0 : e.data,
            n = this.app.selectionManager.selected()[0];
            if (n instanceof s.HSCore.Model.NCustomizedParametricStairs) {

                t.push({

                    type: HSFPConstants.PropertyBarType.PropertyBar,
                    label: n.displayName
                });
            var a = "parameter-setting-first-level",
            r = this.getParameterSettingItems(n, a),
            o = this.getStyleSettingItems(n);
            t.push.apply(t, [{

                    id: a,
                    label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
                    type: HSFPConstants.PropertyBarType.FirstLevelNode,
                    items: r,
                    order: 10,
                    className: "parameter-setting-first-level"
                }, {

                id: "customized-content-style-setting",
                label: ResourceManager.getString("plugin_propertybar_style_setting"),
                type: HSFPConstants.PropertyBarType.FirstLevelNode,
                items: o,
                order: 20
            }])
}
}
}, {

key: "getParameterSettingItems",
value: function(e, t) {

    var n = this,
    a = s.HSCore.Model.ParametricStairPropertyTypeEnum,
    o = [],
    i = this.getStairsType(e);
    o.push(i);
    var l = {

        id: "stair-second-property",
        parentId: t,
        label: ResourceManager.getString("category_step"),
        type: HSFPConstants.PropertyBarType.SecondLevelNode,
        resetItem: {

            text: ResourceManager.getString("plugin_scalecontent_recover"),
            onResetClick: function() {

                var t = [a.STEP_NUMBER, a.STEP_WIDTH, a.STEP_HEIGHT, a.SIDE_STEP, a.EDGE_OFFSET, a.EDGE_THICKNESS, a.LIGHT_BAND, a.HAS_EDGE],
                o = [];
                switch (e.parameters.stairsType) {

                    case s.HSCore.Model.ParametricStairTypeEnum.DOUBLE_RUN_STRAIGHT_STAIRS:
                    o = [a.HANDRAIL_HEIGHT, a.HANDRAIL_SIDE, a.SHOW_HANDRAIL, a.PLATFORM_DEPTH, a.PLATFORM_HEIGHT];
                    break;
                    case s.HSCore.Model.ParametricStairTypeEnum.DOUBLE_RUN_HALF_TURN_STAIRS:
                    o = [a.HANDRAIL_HEIGHT, a.HANDRAIL_SIDE, a.SHOW_HANDRAIL, a.PLATFORM_DEPTH, a.PLATFORM_HEIGHT, a.FLIP, a.RUN_SPACING];
                    break;
                    case s.HSCore.Model.ParametricStairTypeEnum.DOUBLE_RUN_QUARTER_TURN_STAIRS:
                    o = [a.HANDRAIL_HEIGHT, a.HANDRAIL_SIDE, a.SHOW_HANDRAIL, a.PLATFORM_DEPTH, a.PLATFORM_HEIGHT, a.FLIP];
                    break;
                    case s.HSCore.Model.ParametricStairTypeEnum.SPIRAL_STAIRS:
                    o = [a.HANDRAIL_HEIGHT, a.HANDRAIL_SIDE, a.SHOW_HANDRAIL, a.ROTATION_DIRECTION]
                }
            t.push.apply(t, (0, r.default)(o)), n.resetParams(t)
        }
},
order: 20
};
o.push(l);
var u = this._getSchematicDiagram(e, l.id, 30);
u  &&  o.push(u);
var c = this._getStairsMainSettingItems(e, l.id, 30);
c  &&  o.push(c);
var d = this._getStepSettingItems(e, l.id, 30);
d  &&  o.push(d);
var p = this._getEdgeAndLightBandItems(e, l.id, 30);
p  &&  o.push(p);
var f = this._getHandrailItems(e, t, 30);
return f  &&  o.push(f), o
}
}, {

key: "_getSchematicDiagram",
value: function(e, t, n) {

    var a = this._getPropertyValue(e, s.HSCore.Model.ParametricStairPropertyTypeEnum.LIGHT_BAND),
    r = this._getPropertyValue(e, s.HSCore.Model.ParametricStairPropertyTypeEnum.HAS_EDGE);
    if (void 0  ! ==   a  ||  void 0  ! ==   r) return {

        id: "step-schematic-diagram",
        parentId: t,
        label: "",
        type: HSFPConstants.PropertyBarType.ThirdLevelNode,
        order: n,
        items: [{

                id: "step-schematic-diagram",
                type: HSFPConstants.PropertyBarType.SchematicDiagram,
                order: ++n,
                data: {

                    imgUrl: "".concat(this._imageRoot, a  &&  r ? "step_edge_lightband.jpg" : r ? "step_edge.jpg" : "step_empty.jpg")
                }
        }]
}
}
}, {

key: "_getStairsMainSettingItems",
value: function(e, t, n) {

    var a = this,
    r = s.HSCore.Model.ParametricStairPropertyTypeEnum,
    o = this._getPropertyValue(e, r.PLATFORM_DEPTH),
    i = this._getPropertyValue(e, r.PLATFORM_HEIGHT),
    l = this._getPropertyValue(e, r.FLIP),
    u = this._getPropertyValue(e, r.RUN_SPACING),
    c = this._getPropertyValue(e, r.ROTATION_DIRECTION),
    d = n,
    p = [];
    if (null  !=  l  &&  p.push({

        id: "lightband-switch",
        type: HSFPConstants.PropertyBarType.Switch,
        order: ++d,
        data: {

            label: ResourceManager.getString("stair_flip"),
            checked: l,
            onChange: function(t) {

                a.executeCmd(HSFPConstants.CommandType.ChangeParametricStairProperty, e, r.FLIP, t)
            }
    }
}), null  !=  u) {

var f = this._getPropertyValue(e, r.RUN_SPACING, "minMax");
p.push({

    id: "run-spacing",
    type: HSFPConstants.PropertyBarType.LengthInput,
    order: ++d,
    data: {

        label: ResourceManager.getString("stair_run_spacing"),
        value: (u  ||  200) / 1e3,
        options: {

            displayDigits: this.app.floorplan.displayLengthPrecisionDigits,
            rules: {

                range: {

                    min: ((null  ==  f ? void 0 : f[0])  ||  100) / 1e3,
                    max: ((null  ==  f ? void 0 : f[1])  ||  500) / 1e3
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
onValueChange: function(t) {

    var n, o = 1e3 * (null  ==  t  ||  null   == =  (n = t.detail)  ||  void 0   == =  n ? void 0 : n.value);
    a.executeCmd(HSFPConstants.CommandType.ChangeParametricStairProperty, e, r.RUN_SPACING, o)
}
}
})
}
if (null  !=  i) {

    var g = this._getPropertyValue(e, r.PLATFORM_HEIGHT, "minMax");
    p.push({

        id: "platform-height",
        type: HSFPConstants.PropertyBarType.LengthInput,
        order: ++d,
        data: {

            label: ResourceManager.getString("stair_platform_parameter_height"),
            value: (i  ||  145) / 1e3,
            options: {

                displayDigits: this.app.floorplan.displayLengthPrecisionDigits,
                rules: {

                    range: {

                        min: ((null  ==  g ? void 0 : g[0])  ||  100) / 1e3,
                        max: ((null  ==  g ? void 0 : g[1])  ||  1e3) / 1e3
                    },
                positiveOnly: !0
            },
        includeUnit: !0,
        readOnly: !1
    },
onValueChange: function(t) {

    var n, o = 1e3 * (null  ==  t  ||  null   == =  (n = t.detail)  ||  void 0   == =  n ? void 0 : n.value);
    a.executeCmd(HSFPConstants.CommandType.ChangeParametricStairProperty, e, r.PLATFORM_HEIGHT, o)
}
}
})
}
if (null  !=  o) {

    var h = this._getPropertyValue(e, r.PLATFORM_DEPTH, "minMax");
    p.push({

        id: "platform-depth",
        type: HSFPConstants.PropertyBarType.LengthInput,
        order: ++d,
        data: {

            label: ResourceManager.getString("stair_platform_parameter_depth"),
            value: (o  ||  1e3) / 1e3,
            options: {

                displayDigits: this.app.floorplan.displayLengthPrecisionDigits,
                rules: {

                    range: {

                        min: ((null  ==  h ? void 0 : h[0])  ||  800) / 1e3,
                        max: ((null  ==  h ? void 0 : h[1])  ||  2500) / 1e3
                    },
                positiveOnly: !0
            },
        includeUnit: !0,
        readOnly: !1
    },
onValueChange: function(t) {

    var n, o = 1e3 * (null  ==  t  ||  null   == =  (n = t.detail)  ||  void 0   == =  n ? void 0 : n.value);
    a.executeCmd(HSFPConstants.CommandType.ChangeParametricStairProperty, e, r.PLATFORM_DEPTH, o)
}
}
})
}
if (null  !=  c) {

    var v, m = "stair_rotation_dir",
    y = (null   == =  (v = this._getPropertyValue(e, r.ROTATION_DIRECTION, "options"))  ||  void 0   == =  v ? void 0 : v.map((function(e) {

        return {

            id: e,
            label: ResourceManager.getString("".concat(m, "_").concat(e))
        }
})))  ||  [{

    id: s.HSCore.Model.ParametricStairRotationDirectionEnum.CLOCKWISE,
    label: ResourceManager.getString("".concat(m, "_").concat(s.HSCore.Model.ParametricStairRotationDirectionEnum.CLOCKWISE))
}, {

id: s.HSCore.Model.ParametricStairRotationDirectionEnum.ANTICLOCKWISE,
label: ResourceManager.getString("".concat(m, "_").concat(s.HSCore.Model.ParametricStairRotationDirectionEnum.ANTICLOCKWISE))
}];
p.push({

    id: "rotation-direction-setting",
    type: HSFPConstants.PropertyBarType.DropdownList,
    order: ++d,
    data: {

        title: ResourceManager.getString("".concat(m)),
        defaultKey: c  ||  s.HSCore.Model.ParametricStairRotationDirectionEnum.CLOCKWISE,
        options: y,
        onChange: function(t) {

            a.executeCmd(HSFPConstants.CommandType.ChangeParametricStairProperty, e, r.ROTATION_DIRECTION, t)
        }
}
})
}
if (p.length > 0) return {

    id: "stair-third-main-part-property",
    parentId: t,
    label: ResourceManager.getString("stair_main_part_parameters"),
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    items: p,
    order: n
}
}
}, {

key: "_getStepSettingItems",
value: function(e, t, n) {

    var a = this,
    r = s.HSCore.Model.ParametricStairPropertyTypeEnum,
    o = this._getPropertyValue(e, r.SIDE_STEP),
    i = this._getPropertyValue(e, r.STEP_NUMBER),
    l = this._getPropertyValue(e, r.STEP_WIDTH),
    u = this._getPropertyValue(e, r.STEP_HEIGHT),
    c = this._getPropertyValue(e, r.STEP_LENGTH),
    d = n,
    p = [];
    if (o) {

        var f = this._getPropertyValue(e, r.SIDE_STEP, "options").map((function(e) {

            return {

                id: e,
                label: ResourceManager.getString("step_parameter_".concat(e.replace(" ", "_")))
            }
    })),
g = {

    id: "set-side-step",
    type: HSFPConstants.PropertyBarType.DropdownList,
    order: ++d,
    data: {

        title: ResourceManager.getString("step_parameter_side"),
        defaultKey: o,
        options: f,
        onChange: function(t) {

            a.executeCmd(HSFPConstants.CommandType.ChangeParametricStairProperty, e, r.SIDE_STEP, t)
        }
}
};
p.unshift(g)
}
if (null  !=  i) {

    var h = this._getPropertyValue(e, r.STEP_NUMBER, "minMax");
    p.push({

        id: "step-number",
        type: HSFPConstants.PropertyBarType.LengthInput,
        order: ++d,
        data: {

            label: ResourceManager.getString("step_parameter_number"),
            value: i,
            options: {

                displayDigits: 0,
                rules: {

                    range: {

                        min: h[0],
                        max: h[1]
                    },
                positiveOnly: !0
            },
        includeUnit: !1,
        readOnly: !1,
        unitType: " "
    },
onValueChange: function(t) {

    var n, o = null  ==  t  ||  null   == =  (n = t.detail)  ||  void 0   == =  n ? void 0 : n.value;
    a.executeCmd(HSFPConstants.CommandType.ChangeParametricStairProperty, e, r.STEP_NUMBER, o)
}
}
})
}
if (null  !=  l) {

    var v = this._getPropertyValue(e, r.STEP_WIDTH, "minMax");
    p.push({

        id: "step-width",
        type: HSFPConstants.PropertyBarType.LengthInput,
        order: ++d,
        data: {

            label: ResourceManager.getString("step_parameter_width"),
            value: l / 1e3,
            options: {

                displayDigits: this.app.floorplan.displayLengthPrecisionDigits,
                rules: {

                    range: {

                        min: v[0] / 1e3,
                        max: v[1] / 1e3
                    },
                positiveOnly: !0
            },
        includeUnit: !0,
        readOnly: !1
    },
onValueChange: function(t) {

    var n, o = 1e3 * (null  ==  t  ||  null   == =  (n = t.detail)  ||  void 0   == =  n ? void 0 : n.value);
    a.executeCmd(HSFPConstants.CommandType.ChangeParametricStairProperty, e, r.STEP_WIDTH, o)
}
}
})
}
if (null  !=  u) {

    var m = this._getPropertyValue(e, r.STEP_HEIGHT, "minMax");
    p.push({

        id: "step-height",
        type: HSFPConstants.PropertyBarType.LengthInput,
        order: ++d,
        data: {

            label: ResourceManager.getString("step_parameter_height"),
            value: u / 1e3,
            options: {

                displayDigits: this.app.floorplan.displayLengthPrecisionDigits,
                rules: {

                    range: {

                        min: m[0] / 1e3,
                        max: m[1] / 1e3
                    },
                positiveOnly: !0
            },
        includeUnit: !0,
        readOnly: !1
    },
onValueChange: function(t) {

    var n, o = 1e3 * (null  ==  t  ||  null   == =  (n = t.detail)  ||  void 0   == =  n ? void 0 : n.value);
    a.executeCmd(HSFPConstants.CommandType.ChangeParametricStairProperty, e, r.STEP_HEIGHT, o)
}
}
})
}
if (null  !=  c) {

    var y = this._getPropertyValue(e, r.STEP_LENGTH, "minMax");
    p.push({

        id: "step-length",
        type: HSFPConstants.PropertyBarType.LengthInput,
        order: ++d,
        data: {

            label: ResourceManager.getString("step_parameter_length"),
            value: c / 1e3,
            options: {

                displayDigits: this.app.floorplan.displayLengthPrecisionDigits,
                rules: {

                    range: {

                        min: y[0] / 1e3,
                        max: y[1] / 1e3
                    },
                positiveOnly: !0
            },
        includeUnit: !0,
        readOnly: !1
    },
onValueChange: function(t) {

    var n, o = 1e3 * (null  ==  t  ||  null   == =  (n = t.detail)  ||  void 0   == =  n ? void 0 : n.value);
    a.executeCmd(HSFPConstants.CommandType.ChangeParametricStairProperty, e, r.STEP_LENGTH, o)
}
}
})
}
if (p.length > 0) return {

    id: "stair-third-step-property",
    parentId: t,
    label: ResourceManager.getString("step_parameter"),
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    items: p,
    order: n
}
}
}, {

key: "_getEdgeAndLightBandItems",
value: function(e, t, n) {

    var a = this,
    r = s.HSCore.Model.ParametricStairPropertyTypeEnum,
    o = this._getPropertyValue(e, s.HSCore.Model.ParametricStairPropertyTypeEnum.HAS_EDGE),
    i = this._getPropertyValue(e, s.HSCore.Model.ParametricStairPropertyTypeEnum.LIGHT_BAND);
    if (void 0  ! ==   o  &&  void 0  ! ==   i) {

        var u = (0, c.isVip)(),
        d = n,
        p = {

            id: "stair-third-light-band-property",
            parentId: t,
            label: ResourceManager.getString("step_parameter_lightband"),
            type: HSFPConstants.PropertyBarType.ThirdLevelNode,
            status: !1,
            rightStatus: u  &&  o,
            items: [],
            order: n,
            onRightStatusChange: function(t) {

                u  &&  a.executeCmd(HSFPConstants.CommandType.ChangeParametricStairProperty, e, r.HAS_EDGE, t)
            },
        icon: {

            type: "hs_shuxingmianban_xiangqing",
            popover: {

                imgUrl: "".concat(this._imageRoot, "step_edge_lightband.jpg"),
                className: "step-edge-light-band-popover",
                placement: "top",
                trigger: "hover"
            }
    },
disableStatusClick: function() {

    (0, c.popVip)(), (0, c.stairLogger)("lightband_switch", "楼梯灯带属性修改")
}
},
f = this._getPropertyValue(e, r.EDGE_OFFSET);
if (void 0  ! ==   f) {

    var g = this._getPropertyValue(e, r.EDGE_OFFSET, "minMax");
    p.items.push({

        id: "lightband-offset",
        type: HSFPConstants.PropertyBarType.LengthInput,
        order: ++d,
        data: {

            label: ResourceManager.getString("step_parameter_lightband_offset"),
            value: f / 1e3,
            options: {

                displayDigits: this.app.floorplan.displayLengthPrecisionDigits,
                rules: {

                    range: {

                        min: g[0] / 1e3,
                        max: g[1] / 1e3
                    },
                positiveOnly: !0
            },
        includeUnit: !0,
        readOnly: !1
    },
onValueChange: function(t) {

    var n, o = 1e3 * (null  ==  t  ||  null   == =  (n = t.detail)  ||  void 0   == =  n ? void 0 : n.value);
    a.executeCmd(HSFPConstants.CommandType.ChangeParametricStairProperty, e, r.EDGE_OFFSET, o)
}
}
})
}
var h = this._getPropertyValue(e, r.EDGE_THICKNESS);
if (void 0  ! ==   h) {

    var v = this._getPropertyValue(e, r.EDGE_THICKNESS, "minMax");
    p.items.push({

        id: "lightband-thickness",
        type: HSFPConstants.PropertyBarType.LengthInput,
        order: ++d,
        data: {

            label: ResourceManager.getString("step_parameter_lightband_thickness"),
            value: h / 1e3,
            options: {

                displayDigits: this.app.floorplan.displayLengthPrecisionDigits,
                rules: {

                    range: {

                        min: v[0] / 1e3,
                        max: v[1] / 1e3
                    },
                positiveOnly: !0
            },
        includeUnit: !0,
        readOnly: !1
    },
onValueChange: function(t) {

    var n, o = 1e3 * (null  ==  t  ||  null   == =  (n = t.detail)  ||  void 0   == =  n ? void 0 : n.value);
    a.executeCmd(HSFPConstants.CommandType.ChangeParametricStairProperty, e, r.EDGE_THICKNESS, o)
}
}
})
}
return p.items.push({

    id: "lightband-switch",
    type: HSFPConstants.PropertyBarType.Switch,
    order: ++d,
    data: {

        label: ResourceManager.getString("step_parameter_lightband_offonline"),
        checked: i,
        onChange: function(t) {

            a.executeCmd(HSFPConstants.CommandType.ChangeParametricStairProperty, e, r.LIGHT_BAND, t)
        }
}
}), (0, c.isVip)()  ||  Object.assign(p, {

customIcon: {

    imgUrl: "fp"   == =  HSApp.Config.TENANT ? l.default : "https://img.alicdn.com/imgextra/i3/O1CN01De3U8e1csV3S1PwWe_!!6000000003656-55-tps-20-16.svg",
    onClick: function() {

        (0, c.popVip)(), (0, c.stairLogger)("lightband_switch", "楼梯灯带属性修改")
    }
}
}), p
}
}
}, {

key: "_getHandrailItems",
value: function(e, t, n) {

    var a = this,
    r = s.HSCore.Model.ParametricStairPropertyTypeEnum,
    o = this._getPropertyValue(e, r.SHOW_HANDRAIL);
    if (void 0  ! ==   o) {

        var i = n,
        l = {

            id: "handrail-second-property",
            parentId: t,
            label: ResourceManager.getString("property_handrail"),
            type: HSFPConstants.PropertyBarType.SecondLevelNode,
            status: o,
            resetItem: {

                text: ResourceManager.getString("plugin_scalecontent_recover"),
                onResetClick: function() {

                    var e = [r.HANDRAIL_HEIGHT, r.HANDRAIL_SIDE, r.SHOW_HANDRAIL];
                    a.resetParams(e)
                }
        },
    onStatusChange: function(t) {

        a.setHandrailParamEnable(t), a.executeCmd(HSFPConstants.CommandType.ChangeParametricStairProperty, e, r.SHOW_HANDRAIL, t)
    },
order: n,
items: []
},
u = this._getPropertyValue(e, r.HANDRAIL_SIDE);
if (u) {

    var c, d = "handrail_parameter_side",
    p = (null   == =  (c = this._getPropertyValue(e, r.HANDRAIL_SIDE, "options"))  ||  void 0   == =  c ? void 0 : c.map((function(e) {

        return {

            id: e,
            label: ResourceManager.getString("".concat(d, "_").concat(e))
        }
})))  ||  [{

    id: s.HSCore.Model.ParametricStairHandrailSideEnum.INNER,
    label: ResourceManager.getString("".concat(d, "_").concat(s.HSCore.Model.ParametricStairHandrailSideEnum.INNER))
}, {

id: s.HSCore.Model.ParametricStairHandrailSideEnum.OUTER,
label: ResourceManager.getString("".concat(d, "_").concat(s.HSCore.Model.ParametricStairHandrailSideEnum.OUTER))
}, {

id: s.HSCore.Model.ParametricStairHandrailSideEnum.BOTH,
label: ResourceManager.getString("".concat(d, "_").concat(s.HSCore.Model.ParametricStairHandrailSideEnum.BOTH))
}, {

id: s.HSCore.Model.ParametricStairHandrailSideEnum.NONE,
label: ResourceManager.getString("".concat(d, "_").concat(s.HSCore.Model.ParametricStairHandrailSideEnum.NONE))
}];
l.items.push({

    id: "handrail-side-setting",
    type: HSFPConstants.PropertyBarType.DropdownList,
    order: ++i,
    data: {

        title: ResourceManager.getString("".concat(d)),
        defaultKey: u  ||  s.HSCore.Model.ParametricStairHandrailSideEnum.BOTH,
        options: p,
        onChange: function(t) {

            a.executeCmd(HSFPConstants.CommandType.ChangeParametricStairProperty, e, r.HANDRAIL_SIDE, t)
        }
}
})
}
var f = this._getPropertyValue(e, r.HANDRAIL_HEIGHT);
if (void 0  ! ==   f) {

    var g = this._getPropertyValue(e, r.HANDRAIL_HEIGHT, "minMax");
    l.items.push({

        id: "handrail-height",
        type: HSFPConstants.PropertyBarType.LengthInput,
        order: ++i,
        data: {

            label: ResourceManager.getString("handrail_parameter_height"),
            value: (f  ||  1e3) / 1e3,
            options: {

                displayDigits: this.app.floorplan.displayLengthPrecisionDigits,
                rules: {

                    range: {

                        min: ((null  ==  g ? void 0 : g[0])  ||  100) / 1e3,
                        max: ((null  ==  g ? void 0 : g[1])  ||  1e6) / 1e3
                    },
                positiveOnly: !0
            },
        includeUnit: !0,
        readOnly: !1
    },
onValueChange: function(t) {

    var n, o = 1e3 * (null  ==  t  ||  null   == =  (n = t.detail)  ||  void 0   == =  n ? void 0 : n.value);
    a.executeCmd(HSFPConstants.CommandType.ChangeParametricStairProperty, e, r.HANDRAIL_HEIGHT, o)
}
}
})
}
return l
}
}
}, {

key: "replaceMaterial",
value: function(e, t) {

    this.cmdMgr.cancel(), this.catalogplugin.closeIndependent();
    var n = this.cmdMgr.createCommand(HSFPConstants.CommandType.ReplaceParametricStairMaterial, [e, t]);
    this.cmdMgr.execute(n), LiveHint.hide()
}
}, {

key: "getStyleSettingItems",
value: function(e) {

    var t = this,
    n = this,
    a = e.getPartMaterialMap(),
    r = [],
    o = 1;
    return a.forEach((function(a, i) {

        var s = "parametricstair-material-setting_".concat(o),
        l = "parametricstair-part_".concat(i, "-material-setting"),
        u = t._mixPaintPluginHelper.getRealMaterialSeekId(a),
        c = t.app.materialManager.getMetaData(u);
        c  &&  r.push({

            id: s,
            parentId: "customized-content-style-setting",
            type: HSFPConstants.PropertyBarType.ThirdLevelNode,
            order: o,
            label: ResourceManager.getString("stair_section_material_".concat(i)),
            items: [{

                    id: l,
                    parentId: s,
                    type: HSFPConstants.PropertyBarType.ImageButton,
                    order: o,
                    data: {

                        src: c.iconSmallURI ? HSApp.Util.Url.getCNameURL(c.iconSmallURI) : "",
                        color: c.color,
                        meta: c,
                        seekId: u,
                        onClick: function() {

                            n.replaceMaterial(e, {

                                part: i
                            })
                    }
            }
    }]
}), o++
})), r
}
}, {

key: "setHandrailParamEnable",
value: function(e) {

    this.handrailEnabled = e
}
}, {

key: "_getPropertyValue",
value: function(e, t, n) {

    var a = e.getPropertyMap();
    if (a) {

        var r = a.get(t);
        return r ? r[n  ||  "value"] : void 0
    }
}
}, {

key: "executeCmd",
value: function(e, t, n, a) {

    var r = this,
    o = null;
    if (!(arguments.length > 4  &&  void 0  ! ==   arguments[4]  &&  arguments[4])) {

        var i = this.app.transManager;
        o = i.startSession()
    }
LiveHint.show(ResourceManager.getString("carousel_panel_viewer_pick_all_loading"), void 0, null, {

    status: LiveHint.statusEnum.loading
}), setTimeout((function() {

var i = r.app.cmdManager,
s = i.createCommand(e, [t, n, a]);
i.execute(s);
var l = t.getNeedUpdateFaceInfos();
(null  ==  l ? void 0 : l.length) > 0  &&  l.forEach((function(e) {

    var n = HSApp.PaintPluginHelper.Pave.MixPaintPluginHelper.getRealMaterialSeekId(null  ==  e ? void 0 : e.material),
    a = r.app.materialManager.getMetaData(n);
    (0, c.replaceMaterial)(t, null  ==  e ? void 0 : e.faceIds, a, !0)
})), o  &&  o.commit(), r.app.signalPropertyBarRefresh.dispatch(), LiveHint.hide()
}), 200)
}
}, {

key: "resetParams",
value: function(e) {

    var t = this.app.selectionManager.selected()[0],
    n = null  ==  t ? void 0 : t.getDefaultPropertyValueMap();
    if (n) {

        var a, r = this.app.transManager.startSession(),
        o = d(e);
        try {

            for (o.s(); !(a = o.n()).done;) {

                var i = a.value,
                s = n.get(i);
                void 0  ! ==   s  &&  this.executeCmd(HSFPConstants.CommandType.ChangeParametricStairProperty, t, i, s, !0)
            }
    } catch (e) {

    o.e(e)
} finally {

o.f()
}
r.commit()
}
}
}, {

key: "getStairsType",
value: function(e) {

    var t = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.ParametricStair).handler.getStairTypes();
    if ((null  ==  t ? void 0 : t.length) > 0) {

        var n, a = null  ==  e  ||  null   == =  (n = e.contentType)  ||  void 0   == =  n ? void 0 : n.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedPMStep),
        r = a ? HSCatalog.ContentTypeEnum.SmartCustomizedPMStep : HSCatalog.ContentTypeEnum.SmartCustomizedPMStairs,
        o = a ? "34385fe4-624f-42a7-bea0-52e37fc03f2b" : "df751900-ae20-4ca0-8284-6b73b49cafa0",
        i = function(e) {

            var t, n = null   == =  (t = e.attributes)  ||  void 0   == =  t ? void 0 : t.find((function(e) {

                return "attr-vip-model"   == =  e.id
            }));
        if (n) {

            var a = n.values;
            if (a  &&  a.length > 0) {

                var r = a.find((function(e) {

                    return "attr-vip-model-true"   == =  e.id
                }));
            if (r  &&  "true"   == =  r.value) return !0
        }
}
return !1
},
s = t.filter((function(e) {

    var t;
    return null  ==  e  ||  null   == =  (t = e.contentType)  ||  void 0   == =  t ? void 0 : t.includes(r)
})).map((function(e) {

return {

    seekId: e.id,
    name: e.name,
    image: e.image,
    vipModel: i(e)
}
})),
l = s.findIndex((function(e) {

    return e.seekId   == =  o
}));
return l > -1  &&  s.unshift(s.splice(l, 1)[0]), {

    id: "stairs-type-list",
    parentId: "parameter-setting-first-level",
    getRenderItem: function() {

        return React.createElement(u.default, {

            data: s,
            entity: e
        })
}
}
}
return {
}
}
}])
}()
}
