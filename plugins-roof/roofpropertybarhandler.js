/**
 * Module: RoofPropertyBarHandler
 * Original ID: 756170
 * Exports: RoofPropertyBarHandler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoofPropertyBarHandler = void 0;
var r = a(n(420799)),
o = a(n(684190)),
i = a(n(999944)),
s = n(635589),
l = a(n(503951)),
u = a(n(207215)),
c = n(185445);
n(945793);
var d = n(888711),
p = n(873185),
f = a(n(966036)),
g = n(748092),
h = function(e) {

    return e.FLOAT = "FLOAT",
    e.INTEGER = "INTEGER",
    e.BOOLEAN = "BOOLEAN",
    e.STRING = "STRING",
    e
}(h  ||  {
});
t.RoofPropertyBarHandler = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this._faceMaterialHanler = new d.RoofFacePropertyBarHandler, this._roofFacesMaterialHandler = new g.RoofFacesPropertyBarHandler
    }), [{

        key: "generateProperty",
        value: function(e) {

            var t = e.data,
            n = f.default.getRoof();
            if (n) {

                var a = HSApp.App.getApp().getActive3DView().displayList[n.id],
                o = (0, p.isFunction)(null  ==  a ? void 0 : a.getChoiceFaceName)  &&  a.getChoiceFaceName();
                o ? t.push.apply(t, (0, r.default)(this._faceMaterialHanler.getPropertyItems(n, o))) : t.push.apply(t, (0, r.default)(this._generateByRoof(n)))
            } else this.clearData()
    }
}, {

key: "generatePropertyByRoof",
value: function(e) {

    return this._generateByRoof(e)
}
}, {

key: "generatePropertyByRoofRegion",
value: function(e) {

    return this._generateByRoofRegion(e)
}
}, {

key: "clearData",
value: function() {

    this._roofFacesMaterialHandler.clearData()
}
}, {

key: "_generateByRoofRegion",
value: function(e) {

    var t = [];
    return t.push({

        id: "propertybar-".concat(e.id),
        type: HSFPConstants.PropertyBarType.PropertyBar,
        label: ResourceManager.getString("plugin_right_propertybar_roof_setting"),
        enableDetailsInfo: !1
    }), t.push(this._getRoofTypeSettingPropertyBarItems(e.roof, e)), e.roof  &&  t.push(this._roofFacesMaterialHandler.getStylePropertyBarItems(e.roof)), t
}
}, {

key: "_generateByRoof",
value: function(e) {

    var t = [];
    return t.push({

        id: "propertybar-".concat(e.id),
        type: HSFPConstants.PropertyBarType.PropertyBar,
        label: ResourceManager.getString("plugin_right_propertybar_roof_setting"),
        enableDetailsInfo: !1
    }), t.push(this._getRoofTypeSettingPropertyBarItems(e)), t.push(this._roofFacesMaterialHandler.getStylePropertyBarItems(e)), t
}
}, {

key: "_getRoofTypeSettingPropertyBarItems",
value: function(e, t) {

    var n = {

        id: "parameter-setting-first-level",
        label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
        type: HSFPConstants.PropertyBarType.FirstLevelNode,
        items: [],
        order: 1,
        className: "parameter-setting-first-level"
    },
a = {

    id: "parameter-setting-second-level-types",
    label: ResourceManager.getString("plugin_right_propertybar_roof_type"),
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    parentId: n.id,
    items: []
};
if (a.items.push(this._getRoofTypes(a.id, e, t)), e) {

    var o, i = {

        id: "parameter-setting-second-level-params",
        label: ResourceManager.getString("plugin_right_propertybar_roof_parameters"),
        type: HSFPConstants.PropertyBarType.ThirdLevelNode,
        parentId: a.id,
        items: []
    };
if (a.items.push(i), e.parameters.propertytree)(o = i.items).push.apply(o, (0, r.default)(this._parseTree(e, i.id)))
}
return n.items.push(a), n
}
}, {

key: "_getRoofTypes",
value: function(e, t, n) {

    var a = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ParametricRoof).handler.getResource().roofMetaList;
    return {

        id: "roof-type-list",
        parentId: e,
        getRenderItem: function() {

            return React.createElement(l.default, {

                data: a,
                roofRegion: n,
                roof: t
            })
    }
}
}
}, {

key: "_createComplexAngleItem",
value: function(e, t, n) {

    var a = this;
    if (e.length > 0) {

        var r = e[0],
        o = "parameter-setting-item-".concat(r.reactKey),
        i = {

            value: e.every((function(e) {

                return e.value   == =  r.value
            })) ? r.value : "-",
        minMax: r.minMax
    },
s = i.value;
return {

    id: o,
    parentId: n,
    getRenderItem: function() {

        return React.createElement(u.default, {

            data: {

                node: i,
                onValueChange: function(n) {

                    if ((0, p.isNumber)(n))(0, p.isNaN)(n)  ||  n   == =  s  ||  a.onValueChange(t, e.map((function(e) {

                        return {

                            name: e.name,
                            value: n,
                            oldValue: e.value
                        }
                })));
            else if ((0, p.isString)(n)) {

                var r = parseFloat(n);
                (0, p.isNaN)(r)  ||  n   == =  s  ||  a.onValueChange(t, e.map((function(e) {

                    return {

                        name: e.name,
                        value: r,
                        oldValue: e.value
                    }
            })))
    }
}
}
})
}
}
}
}
}, {

key: "_parseTree",
value: function(e, t) {

    var n = this,
    a = s.HSCore.Util.Roof.getRoofParamNodes(e),
    r = [],
    o = a.filter((function(e) {

        return e.name.startsWith("angle")
    }));
if (o.length > 1  &&  !o.some((function(e) {

    return "angle"   == =  e.name
}))) {

var i = this._createComplexAngleItem(o, e, t);
i  &&  r.push(i)
}
return a.forEach((function(a) {

    var o = n._createItem(a, e, t);
    o  &&  r.push(o)
})), r
}
}, {

key: "_createItem",
value: function(e, t, n) {

    var a = this,
    r = "parameter-setting-item-".concat(e.reactKey);
    if (e.name.startsWith("angle")) {

        if ("angle"   == =  e.name) {

            var o = e.value;
            return {

                id: r,
                parentId: n,
                getRenderItem: function() {

                    return React.createElement(u.default, {

                        data: {

                            node: e,
                            onValueChange: function(n) {

                                n  ! ==   o  &&  a.onValueChange(t, [{

                                        name: e.name,
                                        value: n,
                                        oldValue: o
                                    }])
                        }
                }
        })
}
}
}
} else {

if ("thickness"   == =  e.name) {

    var i, s = (0, c.getUnitParam)(),
    l = parseFloat((.001 * e.value * s).toFixed(2)),
    d = (null   == =  (i = e.minMax)  ||  void 0   == =  i ? void 0 : i.map((function(e) {

        return (.001 * e * s).toFixed(2)
    })))  ||  [],
g = parseFloat(d[0]),
v = parseFloat(d[1]);
return {

    id: r,
    parentId: n,
    type: HSFPConstants.PropertyBarType.DropdownInput,
    data: {

        className: "property-bar-roof-thickness-input",
        title: f.default.getShowNameByNode(e),
        defaultValue: l,
        editable: !0,
        suffix: HSApp.App.getApp().floorplan.displayLengthUnit,
        options: f.default.getThicknessOptions(s),
        validOptions: {

            checkValid: function(e) {

                var t = parseFloat(e);
                return !(0, p.isNaN)(t)  &&  (t  >=  g  &&  t  <=  v)
            },
        errorTip: "".concat(g, " ~ ").concat(v)
    },
onChange: function(n) {

    var r = parseFloat(n);
    if (!(0, p.isNaN)(r)  &&  r  ! ==   l) {

        var o = l / s * 1e3,
        i = r / s * 1e3;
        HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Roof, "propertybar_thickness_adjust_event", {

            IF_env: HSApp.App.getApp().activeEnvironmentId,
            value: i
        }), a.onValueChange(t, [{

            name: e.name,
            value: i,
            oldValue: o
        }])
}
}
}
}
}
if (e.type   == =  h.FLOAT) {

    var m, y = HSApp.App.getApp(),
    S = (null   == =  (m = e.minMax)  ||  void 0   == =  m ? void 0 : m.map((function(e) {

        return .001 * e
    })))  ||  [],
b = .001 * e.value;
return {

    id: r,
    type: HSFPConstants.PropertyBarType.LengthInput,
    parentId: n,
    data: {

        className: "property-bar-roof-normal-input",
        label: f.default.getShowNameByNode(e),
        value: b,
        options: {

            displayDigits: y.floorplan.displayLengthPrecisionDigits,
            rules: {

                range: {

                    min: S[0],
                    max: S[1]
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
onValueChange: function(n) {

    n.detail.value  ! ==   b  &&  (HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Roof, "propertybar_offset_adjust_event", {

        IF_env: HSApp.App.getApp().activeEnvironmentId,
        value: 1e3 * n.detail.value
    }), a.onValueChange(t, [{

        name: e.name,
        value: 1e3 * n.detail.value,
        oldValue: 1e3 * b
    }]))
}
}
}
}
}
}
}, {

key: "onValueChange",
value: function(e, t) {

    var n = HSApp.App.getApp().cmdManager;
    if (e) {

        var a = n.createCommand(HSFPConstants.CommandType.ChangeRoofParam, [e, t]);
        n.execute(a)
    }
}
}])
}()
}
