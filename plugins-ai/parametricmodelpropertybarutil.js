/**
 * Module: ParametricModelPropertyBarUtil
 * Original ID: 853024
 * Exports: ParametricModelPropertyBarUtil
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParametricModelPropertyBarUtil = void 0;
var o = a(n(420799)),
i = a(n(684190)),
r = a(n(999944)),
l = n(635589),
s = n(555330),
c = n(969029);

function u(e, t) {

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

function p(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
t.ParametricModelPropertyBarUtil = function() {

    return (0, r.default)((function e() {

        (0, i.default)(this, e)
    }), null, [{

        key: "convertAngle",
        value: function(e) {

            return (e %= 360) > 180 ? e  -=  360 : e < -180  &&  (e  +=  360), e
        }
}, {

key: "_getUnitParam",
value: function() {

    switch (HSApp.App.getApp().floorplan.displayLengthUnit) {

        case l.HSCore.Util.Unit.LengthUnitTypeEnum.meter:
        return 1;
        case l.HSCore.Util.Unit.LengthUnitTypeEnum.centimeter:
        return 100;
        case l.HSCore.Util.Unit.LengthUnitTypeEnum.millimeter:
        return 1e3
    }
return 1
}
}, {

key: "_getSizeOptions",
value: function(e) {

    var t = this;
    return e.map((function(e) {

        var n = t._covertNumByUnit(e);
        return {

            id: n,
            title: n
        }
}))
}
}, {

key: "_covertNumByUnit",
value: function(e) {

    switch (HSApp.App.getApp().floorplan.displayLengthUnit) {

        case l.HSCore.Util.Unit.LengthUnitTypeEnum.meter:
        return e.toFixed(3);
        case l.HSCore.Util.Unit.LengthUnitTypeEnum.centimeter:
        return (100 * e).toFixed(1);
        case l.HSCore.Util.Unit.LengthUnitTypeEnum.millimeter:
        return (1e3 * e).toFixed(0)
    }
return e
}
}, {

key: "getUnitByUnitType",
value: function(e) {

    if (e   == =  c.EN_UNITS_TYPE.PIECES) return ResourceManager.getString("unitType_ge")
}
}, {

key: "getOptionsDropdownSuffix",
value: function(e) {

    if (e   == =  c.EN_UNITS_TYPE.PIECES) return ResourceManager.getString("unitType_ge");
    var t = HSApp.App.getApp().floorplan.displayLengthUnit;
    return t   == =  l.HSCore.Util.Unit.LengthUnitTypeEnum.meter ? "m" : t   == =  l.HSCore.Util.Unit.LengthUnitTypeEnum.centimeter ? "cm" : t   == =  l.HSCore.Util.Unit.LengthUnitTypeEnum.millimeter ? "mm" : void 0
}
}, {

key: "getInputValueByUnitType",
value: function(e, t) {

    return e   == =  c.EN_UNITS_TYPE.PIECES ? t : t / 1e3
}
}, {

key: "getOutputValueByUnitType",
value: function(e, t) {

    return e   == =  c.EN_UNITS_TYPE.PIECES ? t : 1e3 * t
}
}, {

key: "getSizeRangeByNode",
value: function(e) {

    var t = HSApp.App.getApp().designMetadata.get("sizeLimitUnlock");
    return e.unit   == =  c.EN_UNITS_TYPE.PIECES ? {

        minSize: !t  &&  e.minMax  &&  e.minMax[0] ? e.minMax[0] : 1,
        maxSize: !t  &&  e.minMax  &&  e.minMax[1] ? e.minMax[1] : 9999
    } : {

    minSize: !t  &&  e.minMax  &&  e.minMax[0] ? e.minMax[0] / 1e3 : s.IDefaultSizeRange.minSize,
    maxSize: !t  &&  e.minMax  &&  e.minMax[1] ? e.minMax[1] / 1e3 : s.IDefaultSizeRange.maxSize
}
}
}, {

key: "getOptionsDropdownList",
value: function(e, t) {

    var n, a = this,
    o = [],
    i = u(e);
    try {

        var r = function() {

            var e = n.value,
            i = a.getOptionsDropdownValue(e, t);
            o.find((function(e) {

                return e.id   == =  i
            }))  ||  o.push({

            id: i,
            title: i
        })
};
for (i.s(); !(n = i.n()).done;) r()
} catch (e) {

i.e(e)
} finally {

i.f()
}
return o
}
}, {

key: "getOptionsDropdownValue",
value: function(e, t) {

    if (t   == =  c.EN_UNITS_TYPE.MILLIMETER) {

        var n = HSApp.App.getApp().floorplan.displayLengthUnit;
        if (n   == =  l.HSCore.Util.Unit.LengthUnitTypeEnum.meter) return (.001 * Number(e)).toFixed(3).toString();
        if (n   == =  l.HSCore.Util.Unit.LengthUnitTypeEnum.centimeter) return (.1 * Number(e)).toFixed(1).toString();
        if (n   == =  l.HSCore.Util.Unit.LengthUnitTypeEnum.millimeter) return Number(e).toFixed(0).toString()
    }
return "".concat(e)
}
}, {

key: "getOptionsDropdownOutputValue",
value: function(e, t) {

    if (t   == =  c.EN_UNITS_TYPE.MILLIMETER) {

        var n = HSApp.App.getApp().floorplan.displayLengthUnit;
        if (n   == =  l.HSCore.Util.Unit.LengthUnitTypeEnum.meter) return 1e3 * Number(e);
        if (n   == =  l.HSCore.Util.Unit.LengthUnitTypeEnum.centimeter) return 10 * Number(e);
        if (n   == =  l.HSCore.Util.Unit.LengthUnitTypeEnum.millimeter) return Number(e)
    }
return Number(e)
}
}, {

key: "getDisplayDigits",
value: function(e) {

    if (e   == =  c.EN_UNITS_TYPE.MILLIMETER) switch (HSApp.App.getApp().floorplan.displayLengthUnit) {

        case l.HSCore.Util.Unit.LengthUnitTypeEnum.meter:
        return 3;
        case l.HSCore.Util.Unit.LengthUnitTypeEnum.centimeter:
        return 1;
        default:
        return 0
    }
return 0
}
}, {

key: "_onSizeChange",
value: function(e, t, n) {

    var a = HSApp.App.getApp().cmdManager,
    o = a.createCommand(HSFPConstants.CommandType.ResizeContents, [
        [e], void 0,
        function() {

            return HSFPConstants.RequestType.ResizeContent
        }
]);
a.execute(o), a.receive("sliderdragmove", {

    resize: !0,
    value: n,
    type: t
}), a.receive("sliderdragend", {
}), HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
}
}, {

key: "_getRangeBySizeType",
value: function(e, t) {

    var n = {

        min: s.IDefaultSizeRange.minSize,
        max: s.IDefaultSizeRange.maxSize
    },
a = e.getSizeRange();
if (!HSApp.App.getApp().designMetadata.get("sizeLimitUnlock")) {

    var o = a[t];
    o  &&  (o.type   == =  c.expr.EN_VARIABLE_LIMIT_TYPE.INTERVAL ? (n.min = o.value[0] / 1e3, n.max = o.value[1] / 1e3) : o.type   == =  c.expr.EN_VARIABLE_LIMIT_TYPE.INCREMENT  &&  (n.min = o.minValue / 1e3, n.max = o.maxValue / 1e3))
}
return n
}
}, {

key: "getSizePropertyItems",
value: function(e) {

    var t = this,
    n = e.getSizeRange(),
    a = HSApp.App.getApp().designMetadata.get("sizeLimitUnlock"),
    i = this._getUnitParam();
    return [function() {

            if (n.W.type  ! ==   c.expr.EN_VARIABLE_LIMIT_TYPE.OPTIONS  ||  a) {

                var r = t._getRangeBySizeType(e, "W");
                return {

                    id: "parametric-model-basic-setting-length",
                    type: PropertyBarControlTypeEnum.sliderInput,
                    uniqueKey: !0,
                    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
                    data: {

                        label: ResourceManager.getString("plugin_scalecontent_width"),
                        name: ResourceManager.getString("plugin_scalecontent_width"),
                        options: {

                            rules: {

                                range: r,
                                positiveOnly: !0
                            },
                        includeUnit: !0,
                        readOnly: !e.isScalable  ||  n.W.type   == =  c.expr.EN_VARIABLE_LIMIT_TYPE.FIXED  &&  !a  ||  n.W.type   == =  c.expr.EN_VARIABLE_LIMIT_TYPE.EXPRESSION,
                        tips: e.isScalable ? "" : ResourceManager.getString("plugin_propertybar_unlock_model_disabled_tips_parent")
                    },
                value: e.XSize,
                disabled: !e.isScalable,
                onValueChangeStart: function() {

                    var t = HSApp.App.getApp().cmdManager.createCommand(HSFPConstants.CommandType.ResizeContents, [
                        [e], void 0,
                        function() {

                            return HSFPConstants.RequestType.ResizeContent
                        }
                ]);
            HSApp.App.getApp().cmdManager.execute(t)
        },
    onValueChange: function(e) {

        HSApp.App.getApp().cmdManager.receive("sliderdragmove", {

            resize: !0,
            value: e.detail.value,
            type: s.ISizeType.x
        })
},
onValueChangeEnd: function() {

    HSApp.App.getApp().cmdManager.receive("sliderdragend", {
    }), HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
}
}
}
}
var l = n.W.value,
u = e.XSize,
p = (0, o.default)(new Set([].concat((0, o.default)(l.map((function(e) {

    return e / 1e3
}))), [u])));
return {

    id: "parametric-model-basic-setting-length",
    type: HSFPConstants.PropertyBarType.DropdownInput,
    uniqueKey: !0,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    data: {

        options: t._getSizeOptions(p),
        defaultValue: t._covertNumByUnit(u),
        title: ResourceManager.getString("plugin_scalecontent_width"),
        suffix: HSApp.App.getApp().floorplan.displayLengthUnit,
        editable: !1,
        disabled: !e.isScalable,
        onChange: function(n) {

            t._onSizeChange(e, s.ISizeType.x, n / i)
        }
}
}
}(), function() {

if (n.D.type  ! ==   c.expr.EN_VARIABLE_LIMIT_TYPE.OPTIONS  ||  a) {

    var r = t._getRangeBySizeType(e, "D");
    return {

        id: "parametric-model-basic-setting-depth",
        type: PropertyBarControlTypeEnum.sliderInput,
        uniqueKey: !0,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
        data: {

            label: ResourceManager.getString("plugin_scalecontent_depth"),
            name: ResourceManager.getString("plugin_scalecontent_depth"),
            options: {

                rules: {

                    range: r,
                    positiveOnly: !0
                },
            includeUnit: !0,
            readOnly: !e.isScalable  ||  n.D.type   == =  c.expr.EN_VARIABLE_LIMIT_TYPE.FIXED  &&  !a  ||  n.D.type   == =  c.expr.EN_VARIABLE_LIMIT_TYPE.EXPRESSION,
            tips: e.isScalable ? "" : ResourceManager.getString("plugin_propertybar_unlock_model_disabled_tips_parent")
        },
    value: e.YSize,
    disabled: !e.isScalable,
    onValueChangeStart: function() {

        var t = HSApp.App.getApp().cmdManager.createCommand(HSFPConstants.CommandType.ResizeContents, [
            [e], void 0,
            function() {

                return HSFPConstants.RequestType.ResizeContent
            }
    ]);
HSApp.App.getApp().cmdManager.execute(t)
},
onValueChange: function(e) {

    HSApp.App.getApp().cmdManager.receive("sliderdragmove", {

        resize: !0,
        value: e.detail.value,
        type: s.ISizeType.y
    })
},
onValueChangeEnd: function() {

    HSApp.App.getApp().cmdManager.receive("sliderdragend", {
    }), HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
}
}
}
}
var l = n.D.value,
u = e.YSize,
p = (0, o.default)(new Set([].concat((0, o.default)(l.map((function(e) {

    return e / 1e3
}))), [u])));
return {

    id: "parametric-model-basic-setting-depth",
    type: HSFPConstants.PropertyBarType.DropdownInput,
    uniqueKey: !0,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    data: {

        options: t._getSizeOptions(p),
        defaultValue: t._covertNumByUnit(u),
        title: ResourceManager.getString("plugin_scalecontent_depth"),
        suffix: HSApp.App.getApp().floorplan.displayLengthUnit,
        editable: !1,
        disabled: !e.isScalable,
        onChange: function(n) {

            t._onSizeChange(e, s.ISizeType.y, n / i)
        }
}
}
}(), function() {

if (n.H.type  ! ==   c.expr.EN_VARIABLE_LIMIT_TYPE.OPTIONS  ||  a) {

    var r = t._getRangeBySizeType(e, "H");
    return {

        id: "parametric-model-basic-setting-height",
        type: PropertyBarControlTypeEnum.sliderInput,
        uniqueKey: !0,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
        data: {

            label: ResourceManager.getString("plugin_manuallighting_attr_wall_height"),
            name: ResourceManager.getString("plugin_manuallighting_attr_wall_height"),
            options: {

                rules: {

                    range: r,
                    positiveOnly: !0
                },
            includeUnit: !0,
            readOnly: !e.isScalable  ||  n.H.type   == =  c.expr.EN_VARIABLE_LIMIT_TYPE.FIXED  &&  !a  ||  n.H.type   == =  c.expr.EN_VARIABLE_LIMIT_TYPE.EXPRESSION,
            tips: e.isScalable ? "" : ResourceManager.getString("plugin_propertybar_unlock_model_disabled_tips_parent")
        },
    value: e.ZSize,
    disabled: !e.isScalable,
    onValueChangeStart: function() {

        var t = HSApp.App.getApp().cmdManager.createCommand(HSFPConstants.CommandType.ResizeContents, [
            [e], void 0,
            function() {

                return HSFPConstants.RequestType.ResizeContent
            }
    ]);
HSApp.App.getApp().cmdManager.execute(t)
},
onValueChange: function(e) {

    HSApp.App.getApp().cmdManager.receive("sliderdragmove", {

        resize: !0,
        value: e.detail.value,
        type: s.ISizeType.z
    })
},
onValueChangeEnd: function() {

    HSApp.App.getApp().cmdManager.receive("sliderdragend", {
    }), HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
}
}
}
}
var l = n.H.value,
u = e.ZSize,
p = (0, o.default)(new Set([].concat((0, o.default)(l.map((function(e) {

    return e / 1e3
}))), [u])));
return {

    id: "parametric-model-basic-setting-height",
    type: HSFPConstants.PropertyBarType.DropdownInput,
    uniqueKey: !0,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    data: {

        options: t._getSizeOptions(p),
        defaultValue: t._covertNumByUnit(u),
        title: ResourceManager.getString("plugin_manuallighting_attr_wall_height"),
        suffix: HSApp.App.getApp().floorplan.displayLengthUnit,
        editable: !1,
        disabled: !e.isScalable,
        onChange: function(n) {

            t._onSizeChange(e, s.ISizeType.z, n / i)
        }
}
}
}()]
}
}])
}()
}
