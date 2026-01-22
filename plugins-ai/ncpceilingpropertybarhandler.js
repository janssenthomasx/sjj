/**
 * Module: NCPCeilingPropertyBarHandler
 * Original ID: 893842
 * Exports: NCPCeilingPropertyBarHandler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCPCeilingPropertyBarHandler = void 0;
var o = a(n(420799)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(866939));

function s(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return c(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? c(e, t) : void 0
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

function c(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}
t.NCPCeilingPropertyBarHandler = function() {

    return (0, r.default)((function e() {

        (0, i.default)(this, e), this.app = void 0, this.catalogPlugin = void 0, this.cmdMgr = void 0, this.entity = void 0, this.app = HSApp.App.getApp(), this.catalogPlugin = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog), this.cmdMgr = this.app.cmdManager
    }), [{

        key: "getPropertyBarItems",
        value: function(e) {

            if (!e) return [];
            this.entity = e;
            var t = this.entity.parameters.propertytree;
            return this.hookPropertyItem(t)
        }
}, {

key: "hookPropertyItem",
value: function(e) {

    var t = this,
    n = [],
    a = ResourceManager.getString("plugin_parametric_ceiling_title"),
    i = {

        type: HSFPConstants.PropertyBarType.PropertyBar,
        label: e  &&  e.title  &&  "root"  ! ==   e.title ? e.title : a
    };
return n.push(i), e ? (n.push.apply(n, (0, o.default)(e.children.map((function(n) {

    return t.hookPropertyChildItem(n, e)
})))), n) : n
}
}, {

key: "hookPropertyChildItem",
value: function(e, t) {

    if (e) switch (e.type) {

        case "FLOAT":
        return this._hookPropertyFLOAT(e);
        case "INTEGER":
        return this._hookPropertyINTEGER(e);
        case "BOOLEAN":
        return this._hookPropertyBOOLEAN(e);
        case "ddc8aaa2-1b65-4321-8393-373b42f666db":
        return this._hookPropertyRotate(e);
        case "STRING":
        return this._hookPropertySTRING(e);
        case "label":
        return this._hookPropertyLabel(e);
        default:
        if (e.children) {

            if (2   == =  e.level) return this._hookPropertyLevelTwo(e, t);
            if (3   == =  e.level) return this._hookPropertyLevelThree(e, t)
        }
    return
}
}
}, {

key: "_hookPropertyLevelTwo",
value: function(e, t) {

    var n = this,
    a = t.children.findIndex((function(t) {

        return t.reactKey   == =  e.reactKey
    }));
return 0   == =  a  &&  0  ! ==   t.children.length ? {

    id: "parametric-backgroundwall-first-level-tab-".concat(e.reactKey),
    label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
    type: HSFPConstants.PropertyBarType.FirstLevelNode,
    items: e.children.map((function(e) {

        return n.hookPropertyChildItem(e, t)
    }))
} : {

id: "parametric-backgroundwall-first-level-tab-".concat(e.reactKey),
label: 1   == =  a ? ResourceManager.getString("plugin_propertybar_style_setting") : e.title,
type: HSFPConstants.PropertyBarType.FirstLevelNode,
items: e.children.map((function(e) {

    return n.hookPropertyChildItem(e, t)
}))
}
}
}, {

key: "_hookPropertyLevelThree",
value: function(e, t) {

    var n = this;
    return e.boolInputData ? {

        id: e.reactKey,
        label: e.title,
        type: HSFPConstants.PropertyBarType.SecondLevelNode,
        status: e.boolInputData.value,
        onStatusChange: function(t) {

            var a = HSApp.App.getApp().cmdManager,
            o = a.createCommand(HSFPConstants.CommandType.NEditParametricCeiling, [n.entity]);
            a.execute(o), a.receive("onBoolInputDataChange", {

                node: e.boolInputData,
                newValue: t
            }), a.complete()
    },
resetItem: {

    onResetClick: this.onResetClick(e, t)
},
items: e.children.map((function(e) {

    return n.hookPropertyChildItem(e, t)
}))
} : {

id: e.reactKey,
label: e.title,
type: HSFPConstants.PropertyBarType.SecondLevelNode,
disableShow: 0   == =  e.children.length,
resetItem: {

    onResetClick: this.onResetClick(e, t)
},
items: e.children.map((function(e) {

    return n.hookPropertyChildItem(e, t)
}))
}
}
}, {

key: "_setDropdownList",
value: function(e) {

    var t, n = [],
    a = s(e);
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

    var t = this;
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

                            min: e.minMax[0] / 1e3  ||  0,
                            max: e.minMax[1] / 1e3  ||  1
                        }
                },
            includeUnit: !0,
            readOnly: e.readonly
        },
    disabled: e.readonly,
    value: e.value / 1e3,
    onValueChangeEnd: function(n) {

        var a = 1e3 * n.detail.value;
        t.onValueChange(e, a)
    }
}
};
case "OPTIONS":
return {

    id: e.reactKey,
    type: HSFPConstants.PropertyBarType.DropdownInput,
    data: {

        title: e.friendlyName,
        defaultValue: "".concat(e.value),
        editable: !1,
        disabled: e.readonly,
        options: this._setDropdownList(e.options),
        onChange: function(n) {

            var a = Number(n);
            t.onValueChange(e, a)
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
        value: e.value / 1e3,
        disabled: e.readonly,
        lengthStep: e.step ? e.step : 1,
        options: {

            rules: {

                range: {

                    min: e.minMax[0] / 1e3  ||  0,
                    max: e.minMax[1] / 1e3  ||  1
                }
        },
    includeUnit: !1,
    displayDigits: 0,
    readOnly: e.readonly
},
onValueChange: function(n) {

    var a = 1e3 * n.detail.value;
    t.onValueChange(e, a)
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

                    min: e.minMax[0] / 1e3  ||  0,
                    max: e.minMax[1] / 1e3  ||  1
                }
        },
    includeUnit: !0,
    readOnly: !0
},
disabled: !0,
value: e.value / 1e3,
onValueChangeEnd: function(n) {

    var a = 1e3 * n.detail.value;
    t.onValueChange(e, a)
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

    var t = this;
    switch (e.limitType) {

        case "OPTIONS":
        return {

            id: e.reactKey,
            type: HSFPConstants.PropertyBarType.DropdownInput,
            data: {

                title: e.friendlyName,
                defaultValue: "".concat(e.value),
                editable: !1,
                disabled: e.readonly,
                options: this._setDropdownList(e.options),
                onChange: function(n) {

                    var a = Number(n);
                    t.onValueChange(e, a)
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
        value: e.value / 1e3,
        disabled: e.readonly,
        options: {

            rules: {

                range: {

                    min: e.minMax[0] / 1e3  ||  0,
                    max: e.minMax[1] / 1e3  ||  1
                }
        },
    includeUnit: !1,
    displayDigits: 0,
    readOnly: e.readonly
},
onValueChange: function(n) {

    var a = 1e3 * n.detail.value;
    t.onValueChange(e, a)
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
        value: e.value / 1e3,
        disabled: e.readonly,
        lengthStep: e.step ? e.step : 1,
        options: {

            rules: {

                range: {

                    min: e.minMax[0] / 1e3  ||  0,
                    max: e.minMax[1] / 1e3  ||  1
                }
        },
    includeUnit: !1,
    displayDigits: 0,
    readOnly: e.readonly
},
onValueChange: function(n) {

    var a = 1e3 * n.detail.value;
    t.onValueChange(e, a)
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
        value: e.value / 1e3,
        disabled: !0,
        options: {

            rules: {

                range: {

                    min: e.minMax[0] / 1e3  ||  0,
                    max: e.minMax[1] / 1e3  ||  1
                }
        },
    includeUnit: !1,
    displayDigits: 0,
    readOnly: !0
},
onValueChange: function(n) {

    var a = 1e3 * n.detail.value;
    t.onValueChange(e, a)
}
}
};
default:
return {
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
                    t.onValueChange(e, a)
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
            t.onValueChange(e, a)
        }
}
};
default:
return {
}
}
}
}, {

key: "_hookPropertyRotate",
value: function(e) {

    return {

        id: e.reactKey,
        type: HSFPConstants.PropertyBarType.CheckBlock,
        data: {

            label: ResourceManager.getString("plugin_ceiling_make_grid_property_rotate"),
            blocks: [{

                    icon: "hs_shuxingmianban_xuanzhuan90",
                    checked: void 0
                }],
        onChange: function() {

            var t = HSApp.App.getApp(),
            n = t.selectionManager.selected(!0)[0],
            a = n.parameters.rotation ? n.parameters.rotation : 0,
            o = a + 90   == =  360 ? 0 : a + 90,
            i = t.cmdManager,
            r = i.createCommand(HSFPConstants.CommandType.NEditParametricCeiling, [n]);
            i.execute(r), i.receive("rotationchangeend", {

                node: e,
                newValue: o
            }), i.complete()
    },
disabled: e.readonly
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

                    t.onValueChange(e, n)
                }
        }
};
case "FIXED":
return {

    id: e.reactKey,
    type: HSFPConstants.PropertyBarType.DropdownInput,
    data: {

        title: e.friendlyName,
        defaultValue: e.value,
        editable: !1,
        disabled: !0,
        options: this._setDropdownList([e.value]),
        onChange: function(n) {

            t.onValueChange(e, n)
        }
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

            return (0, l.default)(e.value)
        }
}
}
}, {

key: "onResetClick",
value: function(e, t) {

    var n = this,
    a = !1,
    o = function(e) {

        var t, n = s(e);
        try {

            for (n.s(); !(t = n.n()).done;) {

                var i = t.value;
                if (i  &&  i.type  &&  "ddc8aaa2-1b65-4321-8393-373b42f666db"   == =  i.type) {

                    a = !0;
                    break
                }
            i  &&  i.children  &&  o(i.children)
        }
} catch (e) {

n.e(e)
} finally {

n.f()
}
};
return o(t.children), a ? function() {

    var t = n.app.selectionManager.selected()[0],
    a = HSApp.App.getApp().cmdManager,
    o = a.createCommand(HSFPConstants.CommandType.NEditParametricCeiling, [t]);
    a.execute(o), a.receive("ceilingResetIncludeRotate", {

        node: e
    }), a.complete()
} : function() {

var t = n.app.selectionManager.selected()[0],
a = HSApp.App.getApp().cmdManager,
o = a.createCommand(HSFPConstants.CommandType.NEditParametricCeiling, [t]);
a.execute(o), a.receive("ceilingReset", {

    node: e
}), a.complete()
}
}
}, {

key: "onValueChange",
value: function(e, t) {

    var n = HSApp.App.getApp().cmdManager,
    a = n.createCommand(HSFPConstants.CommandType.NEditParametricCeiling, [this.entity]);
    n.execute(a), n.receive("ceilingchangeend", {

        node: e,
        newValue: t
    }), n.complete()
}
}])
}()
}
