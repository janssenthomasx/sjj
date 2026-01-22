/**
 * Module: module_240792
 * Original ID: 240792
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
s = a(n(690294)),
c = (a(n(326845)), a(n(543494)));
n(835330);
var d = a(n(522039));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
var g = ["sideA",
    "sideB",
    "sideC",
    "sideD",
    "height",
    "elevation"],
f = function(e) {

    function t(e, n, a) {

        var i;
        return (0, o.default)(this, t),
        (i = u(this, t, [a])).entities = e,
        i.fieldName = n,
        i._contentSignalHook = new HSCore.Util.SignalHook(i),
        e.forEach((function(e) {

            i._contentSignalHook.listen(e.signalFieldChanged, i.onEntityFieldChange)
        })),
    i
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onEntityFieldChange",
        value: function(e) {

            if (e  &&  e.data) {

                var t = HSCore.Util.Object.getValueByPaths(["oldValue", this.fieldName], e.data),
                n = HSCore.Util.Object.getValueByPaths(["newValue", this.fieldName], e.data);
                "number"  ==  typeof t  &&  "number"  ==  typeof n  &&  GeLib.MathUtils.nearlyEqual(t, n)  ||  "parameters"   == =  e.data.fieldName  &&  this.setValue(n)
            }
    }
}, {

key: "deactive",
value: function() {

    this._contentSignalHook.dispose(), this._contentSignalHook = void 0
}
}])
}(d.default);
t.default = function(e) {

    function t() {

        return (0, o.default)(this, t),
        u(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "getPropertyBarItemsV2_",
        value: function(e, t) {

            var n = [];
            return HSApp.Util.Entity.isTypeOf(HSConstants.ModelClass.NgBayWindow, e) ? n = this._getPropertyBarItemsForBayWindowV2(e, t) : HSApp.Util.Entity.isTypeOf(HSConstants.ModelClass.NgCornerFlatWindow, e) ? n = this._getPropertyBarItemsForCornerFlatWindowV2(e, t) : HSApp.Util.Entity.isTypeOf(HSConstants.ModelClass.NgPOrdinaryWindow, e) ? n = this._getPropertyBarItemsForPOrdinaryWindowV2(e, t) : HSApp.Util.Entity.isTypeOf(HSConstants.ModelClass.NgCornerWindow, e)  &&  (n = this._getPropertyBarItemsForCornerWindowV2(e, t)), n.filter((function(e) {

                return e
            }))
    }
}, {

key: "onParameterWindowSizeChange",
value: function(e, t, n, a, o) {

    var i = e.current;
    i  &&  i.type   == =  HSFPConstants.CommandType.EditCornerWindow ? e.receive("sliderdragmove", {

        parameters: t
    }) : (i  &&  i.complete(), this._resizeCornerWindow(n, a, o, e))
}
}, {

key: "onCornerWindowFieldChanged_",
value: function(e, t, n, a) {

    var o = e.target;
    Object.values(g).includes(o.fieldName)  &&  a.update(this.getStatusBarItems_(t, n))
}
}, {

key: "onCornerWindowFlagChanged_",
value: function(e, t, n, a) {
}
}, {

key: "_getMaxHeight",
value: function(e) {

    return e  &&  e.host instanceof HSCore.Model.Wall ? e.host.height3d : HSApp.App.getApp().floorplan.global_wall_height3d
}
}, {

key: "_getPropertyBarItemsForCornerWindowV2",
value: function(e, t) {

    var n = this,
    a = this._getSizeProps(e),
    o = e[0],
    i = o.getSideRangeData(),
    r = [],
    l = {

        id: "corner-window-base-properties-size",
        label: ResourceManager.getString("plugin_cornerwindow_Size"),
        items: []
    },
s = {

    id: "sideAInput",
    type: HSFPConstants.PropertyBarType.SliderInput,
    order: 120,
    data: {

        label: ResourceManager.getString("plugin_cornerwindow_sidea"),
        name: "sidea",
        options: {

            rules: {

                range: {

                    min: i.sideARange.min,
                    max: i.sideARange.max
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.sideA,
controller: new f(e, "sideA", {

    onValueChangeStart: function(e) {

        n._resizeCornerWindow(e, g[0], o, t, {

            targetSize: !1,
            preview: !0
        })
},
onValueChanged: function(e) {

    var a = e.detail.value,
    i = n._getCornerWindowParams(a, g[0], o);
    n.onParameterWindowSizeChange(t, i, a, g[0], o)
},
onValueChangeEnd: function(e) {

    var a = n._getCornerWindowParams(e.detail.value, g[0], o);
    t.receive("sliderdragend", {

        parameters: a
    })
}
})
}
};
l.items.push(s);
var c = {

    id: "sideBInput",
    type: HSFPConstants.PropertyBarType.SliderInput,
    order: 130,
    data: {

        label: ResourceManager.getString("plugin_cornerwindow_sideb"),
        name: "sideb",
        options: {

            rules: {

                range: {

                    min: i.sideBRange.min,
                    max: i.sideBRange.max
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.sideB,
controller: new f(e, "sideB", {

    onValueChangeStart: function(e) {

        n._resizeCornerWindow(e, g[1], o, t, {

            targetSize: !1,
            preview: !0
        })
},
onValueChanged: function(e) {

    var a = e.detail.value,
    i = n._getCornerWindowParams(a, g[1], o);
    n.onParameterWindowSizeChange(t, i, a, g[1], o)
},
onValueChangeEnd: function(e) {

    var a = n._getCornerWindowParams(e.detail.value, g[1], o);
    t.receive("sliderdragend", {

        parameters: a
    })
}
})
}
};
l.items.push(c);
var d = {

    id: "sideCInput",
    type: HSFPConstants.PropertyBarType.SliderInput,
    order: 220,
    data: {

        label: ResourceManager.getString("plugin_cornerwindow_sidec"),
        name: "sidec",
        options: {

            rules: {

                range: {

                    min: i.sideCRange.min,
                    max: i.sideCRange.max
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.sideC,
controller: new f(e, "sideC", {

    onValueChangeStart: function(e) {

        n._resizeCornerWindow(e, g[2], o, t, {

            targetSize: !1,
            preview: !0
        })
},
onValueChanged: function(e) {

    var a = e.detail.value,
    i = n._getCornerWindowParams(a, g[2], o);
    n.onParameterWindowSizeChange(t, i, a, g[2], o)
},
onValueChangeEnd: function(e) {

    var a = n._getCornerWindowParams(e.detail.value, g[2], o);
    t.receive("sliderdragend", {

        parameters: a
    })
}
})
}
};
l.items.push(d);
var u = {

    id: "sideDInput",
    type: HSFPConstants.PropertyBarType.SliderInput,
    order: 230,
    data: {

        label: ResourceManager.getString("plugin_cornerwindow_sided"),
        name: "sided",
        options: {

            rules: {

                range: {

                    min: i.sideDRange.min,
                    max: i.sideDRange.max
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.sideD,
controller: new f(e, "sideD", {

    onValueChangeStart: function(e) {

        n._resizeCornerWindow(e, g[3], o, t, {

            targetSize: !1,
            preview: !0
        })
},
onValueChanged: function(e) {

    var a = e.detail.value,
    i = n._getCornerWindowParams(a, g[3], o);
    n.onParameterWindowSizeChange(t, i, a, g[3], o)
},
onValueChangeEnd: function(e) {

    var a = n._getCornerWindowParams(e.detail.value, g[3], o);
    t.receive("sliderdragend", {

        parameters: a
    })
}
})
}
};
l.items.push(u);
var p = {

    id: "heightInput",
    type: HSFPConstants.PropertyBarType.SliderInput,
    order: 235,
    data: {

        label: ResourceManager.getString("plugin_cornerwindow_height"),
        name: "height",
        options: {

            rules: {

                range: {

                    min: .001,
                    max: this._getMaxHeight(o),
                    checkMax: !1
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.height,
controller: new f(e, "height", {

    onValueChangeStart: function(e) {

        n._resizeCornerWindow(e, g[4], o, t, {

            targetSize: !1,
            preview: !0
        })
},
onValueChanged: function(e) {

    var a = e.detail.value,
    i = n._getCornerWindowParams(a, g[4], o);
    n.onParameterWindowSizeChange(t, i, a, g[4], o)
},
onValueChangeEnd: function(e) {

    var a = n._getCornerWindowParams(e.detail.value, g[4], o);
    t.receive("sliderdragend", {

        parameters: a
    })
}
})
}
};
l.items.push(p);
var h = {

    id: "elevationInput",
    type: HSFPConstants.PropertyBarType.SliderInput,
    order: 240,
    data: {

        label: ResourceManager.getString("plugin_cornerwindow_elevation"),
        name: "elevation",
        options: {

            rules: {

                range: {

                    min: 0,
                    max: this._getMaxHeight(o),
                    checkMax: !1
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.elevation,
controller: new f(e, "elevation", {

    onValueChangeStart: function(e) {

        n._resizeCornerWindow(e, g[5], o, t, {

            targetSize: !1,
            preview: !0
        })
},
onValueChanged: function(e) {

    var a = e.detail.value,
    i = n._getCornerWindowParams(a, g[5], o);
    n.onParameterWindowSizeChange(t, i, a, g[5], o)
},
onValueChangeEnd: function(e) {

    var a = n._getCornerWindowParams(e.detail.value, g[5], o);
    t.receive("sliderdragend", {

        parameters: a
    }), n._applyToAllWindow(a, o)
}
})
}
};
return l.items.push(h), r.push(l), r
}
}, {

key: "_getEventValue",
value: function(e) {

    if (e  &&  e.detail  &&  null  !=  e.detail.value) return e.detail.value
}
}, {

key: "_createEditCornerWindowCmd",
value: function(e, t, n) {

    var a = n.createCommand(HSFPConstants.CommandType.EditCornerWindow, [t, e, !1, void 0, !0]);
    n.execute(a)
}
}, {

key: "_onEditCornerWindow",
value: function(e, t, n) {

    var a = n.current;
    a  &&  a.type   == =  HSFPConstants.CommandType.EditCornerWindow ? n.receive("sliderdragmove", {

        parameters: e
    }) : (a  &&  a.complete(), this._createEditCornerWindowCmd(e, t, n))
}
}, {

key: "_getPropertyBarItemsForBayWindowV2",
value: function(e, t) {

    var n = this,
    a = this._getSizeProps(e),
    o = e[0],
    i = o.getSideRangeData(),
    r = [],
    l = {

        id: "corner-window-base-properties-size",
        label: ResourceManager.getString("plugin_cornerwindow_Size"),
        items: []
    },
s = {

    id: "sideAInput",
    type: HSFPConstants.PropertyBarType.SliderInput,
    order: 120,
    data: {

        label: ResourceManager.getString("plugin_baywindow_sidea"),
        name: "sidea",
        options: {

            rules: {

                range: {

                    min: i.sideARange.min,
                    max: i.sideARange.max
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.sideA,
controller: new f(e, "sideA", {

    onValueChangeStart: function(e) {

        n._resizeCornerWindow(e, g[0], o, t, {

            targetSize: !1,
            preview: !0
        })
},
onValueChanged: function(e) {

    var a = e.detail.value,
    i = n._getCornerWindowParams(a, g[0], o);
    n.onParameterWindowSizeChange(t, i, a, g[0], o)
},
onValueChangeEnd: function(e) {

    var a = n._getCornerWindowParams(e.detail.value, g[0], o);
    t.receive("sliderdragend", {

        parameters: a
    })
}
})
}
};
l.items.push(s);
var c = {

    id: "sideBInput",
    type: HSFPConstants.PropertyBarType.SliderInput,
    order: 130,
    data: {

        label: ResourceManager.getString("plugin_baywindow_sideb"),
        name: "sideb",
        options: {

            rules: {

                range: {

                    min: i.sideBRange.min,
                    max: i.sideBRange.max
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.sideB,
controller: new f(e, "sideB", {

    onValueChangeStart: function(e) {

        n._resizeCornerWindow(e, g[1], o, t, {

            targetSize: !1,
            preview: !0
        })
},
onValueChanged: function(e) {

    var a = e.detail.value,
    i = n._getCornerWindowParams(a, g[1], o);
    n.onParameterWindowSizeChange(t, i, a, g[1], o)
},
onValueChangeEnd: function(e) {

    var a = n._getCornerWindowParams(e.detail.value, g[1], o);
    t.receive("sliderdragend", {

        parameters: a
    })
}
})
}
};
l.items.push(c);
var d = {

    id: "heightInput",
    type: HSFPConstants.PropertyBarType.SliderInput,
    order: 140,
    data: {

        label: ResourceManager.getString("plugin_cornerwindow_height"),
        name: "height",
        options: {

            rules: {

                range: {

                    min: .001,
                    max: this._getMaxHeight(o),
                    checkMax: !1
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.height,
controller: new f(e, "height", {

    onValueChangeStart: function(e) {

        n._resizeCornerWindow(e, g[4], o, t, {

            targetSize: !1,
            preview: !0
        })
},
onValueChanged: function(e) {

    var a = e.detail.value,
    i = n._getCornerWindowParams(a, g[4], o);
    n.onParameterWindowSizeChange(t, i, a, g[4], o)
},
onValueChangeEnd: function(e) {

    var a = n._getCornerWindowParams(e.detail.value, g[4], o);
    t.receive("sliderdragend", {

        parameters: a
    })
}
})
}
};
l.items.push(d);
var u = {

    id: "elevationInput",
    type: HSFPConstants.PropertyBarType.SliderInput,
    order: 240,
    data: {

        label: ResourceManager.getString("plugin_cornerwindow_elevation"),
        name: "elevation",
        options: {

            rules: {

                range: {

                    min: 0,
                    max: this._getMaxHeight(o),
                    checkMax: !1
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.elevation,
controller: new f(e, "elevation", {

    onValueChangeStart: function(e) {

        n._resizeCornerWindow(e, g[5], o, t, {

            targetSize: !1,
            preview: !0
        })
},
onValueChanged: function(e) {

    var a = e.detail.value,
    i = n._getCornerWindowParams(a, g[5], o);
    n.onParameterWindowSizeChange(t, i, a, g[5], o)
},
onValueChangeEnd: function(e) {

    var a = n._getCornerWindowParams(e.detail.value, g[5], o);
    t.receive("sliderdragend", {

        parameters: a
    }), n._applyToAllWindow(a, o)
}
})
}
};
return l.items.push(u), r.push(l), r
}
}, {

key: "_getPropertyBarItemsForPOrdinaryWindowV2",
value: function(e, t) {

    var n = this,
    a = this._getSizeProps(e),
    o = e[0],
    i = o.getSideRangeData(),
    r = [],
    l = e[0],
    s = {

        id: "corner-window-base-properties-size",
        label: ResourceManager.getString("plugin_cornerwindow_Size"),
        items: []
    },
c = {

    id: "sideBInput",
    type: HSFPConstants.PropertyBarType.SliderInput,
    order: 130,
    data: {

        label: ResourceManager.getString("plugin_cornerwindow_width"),
        name: "sideb",
        options: {

            rules: {

                range: {

                    min: i.sideBRange.min,
                    max: i.sideBRange.max
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.sideB,
controller: new f(e, "sideB", {

    onValueChangeStart: function(e) {

        n._resizeCornerWindow(e, g[1], o, t, {

            targetSize: !1,
            preview: !0
        })
},
onValueChanged: function(e) {

    var a = e.detail.value,
    i = n._getCornerWindowParams(a, g[1], o);
    n.onParameterWindowSizeChange(t, i, a, g[1], o)
},
onValueChangeEnd: function(e) {

    var a = n._getCornerWindowParams(e.detail.value, g[1], o);
    t.receive("sliderdragend", {

        parameters: a
    })
}
})
}
};
s.items.push(c);
var u = {

    id: "heightInput",
    type: HSFPConstants.PropertyBarType.SliderInput,
    order: 140,
    data: {

        label: ResourceManager.getString("plugin_cornerwindow_height"),
        name: "height",
        options: {

            rules: {

                range: {

                    min: .001,
                    max: this._getMaxHeight(o),
                    checkMax: !1
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.height,
controller: new f(e, "height", {

    onValueChangeStart: function(e) {

        n._resizeCornerWindow(e, g[4], o, t, {

            targetSize: !1,
            preview: !0
        })
},
onValueChanged: function(e) {

    var a = e.detail.value,
    i = n._getCornerWindowParams(a, g[4], o);
    n.onParameterWindowSizeChange(t, i, a, g[4], o)
},
onValueChangeEnd: function(e) {

    var a = n._getCornerWindowParams(e.detail.value, g[4], o);
    t.receive("sliderdragend", {

        parameters: a
    })
}
})
}
};
s.items.push(u);
var p = l.getHost(),
h = p instanceof HSCore.Model.Wall ? p.width - l.getFrameThickness() : 0,
m = {

    id: "windowFrameIndentInput",
    type: HSFPConstants.PropertyBarType.SliderInput,
    order: 150,
    data: {

        label: ResourceManager.getString("plugin_cornerwindow_propertybar_indent"),
        name: "windowFrameIndent",
        options: {

            rules: {

                range: {

                    min: 0,
                    max: h
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: l.indent,
controller: new d.default({

    onValueChangeStart: function(e) {

        var a = n._getEventValue(e);
        null  !=  a  &&  n._createEditCornerWindowCmd({

            indent: a
        }, l, t)
},
onValueChanged: function(e) {

    var a = n._getEventValue(e);
    null  !=  a  &&  n._onEditCornerWindow({

        indent: a
    }, l, t)
},
onValueChangeEnd: function(e) {

    var a = n._getEventValue(e);
    null  !=  a  &&  t.receive("sliderdragend", {

        parameters: {

            indent: a
        }
})
}
}),
className: "cornerWindow_frameindent"
}
};
s.items.push(m);
var y = {

    id: "elevationInput",
    type: HSFPConstants.PropertyBarType.SliderInput,
    order: 240,
    data: {

        label: ResourceManager.getString("plugin_cornerwindow_elevation"),
        name: "elevation",
        options: {

            rules: {

                range: {

                    min: 0,
                    max: this._getMaxHeight(o),
                    checkMax: !1
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.elevation,
controller: new f(e, "elevation", {

    onValueChangeStart: function(e) {

        n._resizeCornerWindow(e, g[5], o, t, {

            targetSize: !1,
            preview: !0
        })
},
onValueChanged: function(e) {

    var a = e.detail.value,
    i = n._getCornerWindowParams(a, g[5], o);
    n.onParameterWindowSizeChange(t, i, a, g[5], o)
},
onValueChangeEnd: function(e) {

    var a = n._getCornerWindowParams(e.detail.value, g[5], o);
    t.receive("sliderdragend", {

        parameters: a
    }), n._applyToAllWindow(a, l)
}
})
}
};
return s.items.push(y), r.push(s), r
}
}, {

key: "_applyToAllWindow",
value: function(e, t) {

    var n = '<span class="action">'.concat(ResourceManager.getString("apply_all_btn"), "</span>");
    LiveHint.show(ResourceManager.getString("plugin_content_applyAll_window_title"), 5e3, (function() {

        var e = HSApp.App.getApp().cmdManager,
        n = e.createCommand(HSFPConstants.CommandType.ApplyParamsToAllCornerWindow, [t]);
        e.execute(n), e.complete(n)
    }), {

    append: n,
    canclose: !0,
    status: "success"
})
}
}, {

key: "_getPropertyBarItemsForCornerFlatWindowV2",
value: function(e, t) {

    var n = this,
    a = this._getSizeProps(e),
    o = e[0],
    i = o.getSideRangeData(),
    r = [],
    l = {

        id: "corner-window-base-properties-size",
        label: ResourceManager.getString("plugin_cornerwindow_Size"),
        items: []
    },
s = {

    id: "sideBInput",
    type: HSFPConstants.PropertyBarType.SliderInput,
    order: 120,
    data: {

        label: ResourceManager.getString("plugin_cornerflatwindow_sideb"),
        name: "sideb",
        options: {

            rules: {

                range: {

                    min: i.sideBRange.min,
                    max: i.sideBRange.max
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.sideB,
controller: new f(e, "sideB", {

    onValueChangeStart: function(e) {

        n._resizeCornerWindow(e, g[1], o, t, {

            targetSize: !1,
            preview: !0
        })
},
onValueChanged: function(e) {

    var a = e.detail.value,
    i = n._getCornerWindowParams(a, g[1], o);
    n.onParameterWindowSizeChange(t, i, a, g[1], o)
},
onValueChangeEnd: function(e) {

    var a = n._getCornerWindowParams(e.detail.value, g[1], o);
    t.receive("sliderdragend", {

        parameters: a
    })
}
})
}
};
l.items.push(s);
var c = {

    id: "sideCInput",
    type: HSFPConstants.PropertyBarType.SliderInput,
    order: 130,
    data: {

        label: ResourceManager.getString("plugin_cornerflatwindow_sidec"),
        name: "sidec",
        options: {

            rules: {

                range: {

                    min: i.sideCRange.min,
                    max: i.sideCRange.max
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.sideC,
controller: new f(e, "sideC", {

    onValueChangeStart: function(e) {

        n._resizeCornerWindow(e, g[2], o, t, {

            targetSize: !1,
            preview: !0
        })
},
onValueChanged: function(e) {

    var a = e.detail.value,
    i = n._getCornerWindowParams(a, g[2], o);
    n.onParameterWindowSizeChange(t, i, a, g[2], o)
},
onValueChangeEnd: function(e) {

    var a = n._getCornerWindowParams(e.detail.value, g[2], o);
    t.receive("sliderdragend", {

        parameters: a
    })
}
})
}
};
l.items.push(c);
var d = {

    id: "heightInput",
    type: HSFPConstants.PropertyBarType.SliderInput,
    order: 140,
    data: {

        label: ResourceManager.getString("plugin_cornerwindow_height"),
        name: "height",
        options: {

            rules: {

                range: {

                    min: .001,
                    max: this._getMaxHeight(o),
                    checkMax: !1
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.height,
controller: new f(e, "height", {

    onValueChangeStart: function(e) {

        n._resizeCornerWindow(e, g[4], o, t, {

            targetSize: !1,
            preview: !0
        })
},
onValueChanged: function(e) {

    var a = e.detail.value,
    i = n._getCornerWindowParams(a, g[4], o);
    n.onParameterWindowSizeChange(t, i, a, g[4], o)
},
onValueChangeEnd: function(e) {

    var a = n._getCornerWindowParams(e.detail.value, g[4], o);
    t.receive("sliderdragend", {

        parameters: a
    })
}
})
}
};
l.items.push(d);
var u = {

    id: "elevationInput",
    type: HSFPConstants.PropertyBarType.SliderInput,
    order: 240,
    data: {

        label: ResourceManager.getString("plugin_cornerwindow_elevation"),
        name: "elevation",
        options: {

            rules: {

                range: {

                    min: 0,
                    max: this._getMaxHeight(o),
                    checkMax: !1
                },
            positiveOnly: !0
        },
    includeUnit: !0,
    readOnly: !1
},
value: a.elevation,
controller: new f(e, "elevation", {

    onValueChangeStart: function(e) {

        n._resizeCornerWindow(e, g[5], o, t, {

            targetSize: !1,
            preview: !0
        })
},
onValueChanged: function(e) {

    var a = e.detail.value,
    i = n._getCornerWindowParams(a, g[5], o);
    n.onParameterWindowSizeChange(t, i, a, g[5], o)
},
onValueChangeEnd: function(e) {

    var a = n._getCornerWindowParams(e.detail.value, g[5], o);
    t.receive("sliderdragend", {

        parameters: a
    }), n._applyToAllWindow(a, o)
}
})
}
};
return l.items.push(u), r.push(l), r
}
}, {

key: "_getSizeProps",
value: function(e) {

    var t = e[0],
    n = t.preViewParam;
    return n  ||  (n = t), t.instanceOf(HSConstants.ModelClass.NgBayWindow) ? {

        sideA: void 0  ! ==   n.sideA ? n.sideA : t.sideA,
        sideB: void 0  ! ==   n.sideB ? n.sideB : t.sideB,
        sideC: void 0  ! ==   n.sideC ? n.sideC : t.sideC,
        height: void 0  ! ==   n.height ? n.height : t.height,
        elevation: void 0  ! ==   n.elevation ? n.elevation : t.elevation
    } : {

    sideA: void 0  ! ==   n.sideA ? n.sideA : t.sideA,
    sideB: void 0  ! ==   n.sideB ? n.sideB : t.sideB,
    sideC: void 0  ! ==   n.sideC ? n.sideC : t.sideC,
    sideD: void 0  ! ==   n.sideD ? n.sideD : t.sideD,
    height: void 0  ! ==   n.height ? n.height : t.height,
    elevation: void 0  ! ==   n.elevation ? n.elevation : t.elevation
}
}
}, {

key: "_resizeCornerWindow",
value: function(e, t, n, a, o) {

    var i = this._getCornerWindowParams(e, t, n),
    r = !o  ||  void 0   == =  o.targetSize  ||  o.targetSize,
    l = !(!o  ||  void 0   == =  o.preview)  &&  o.preview,
    s = a.createCommand(HSFPConstants.CommandType.EditCornerWindow, [n, i, r, void 0, l]);
    a.execute(s)
}
}, {

key: "_getCornerWindowParams",
value: function(e, t, n) {

    var a = {
    };
return t  ==  g[0] ? (a.sideA = e, n.instanceOf(HSConstants.ModelClass.NgBayWindow)  &&  (a.sideC = e)) : t  ==  g[1] ? a.sideB = e : t  ==  g[2] ? a.sideC = e : t  ==  g[3] ? a.sideD = e : t  ==  g[4] ? a.height = e : t  ==  g[5]  &&  (a.elevation = e), a
}
}])
}(c.default)
}
