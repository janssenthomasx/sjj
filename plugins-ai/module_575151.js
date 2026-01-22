/**
 * Module: module_575151
 * Original ID: 575151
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
r = a(n(398310)),
l = a(n(256217)),
s = a(n(949343)),
c = a(n(306762)),
u = a(n(100718)),
p = 100,
d = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.app = HSApp.App.getApp(), this.catalogPlugin = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog), this.cmdMgr = this.app.cmdManager, this.lightSlotSizeChangeSignal = new HSCore.Util.Signal(this)
    }), [{

        key: "getCustomizedLightSlotItems",
        value: function(e, t) {

            if (!e) return [];
            var n = t  &&  t.includes("manualAddLightSlot"),
            a = e.getLightSlotEntityById(t).getParameters();
            if (!a  ||  -1  ! ==   a.error) return [];
            var o = this,
            i = [],
            d = a.path,
            g = a.parameters,
            f = a.options;
            return d  &&  g  &&  f ? (n  &&  i.push({

                id: "lightSlotRadioButton",
                type: PropertyBarControlTypeEnum.radioButton,
                order: 200,
                data: {

                    className: "customized-light-slot-flip",
                    label: ResourceManager.getString("plugin_customizedModeling_lightband_flip"),
                    btns: [{

                            src: [c.default, u.default]
                        }, {

                        src: [l.default, s.default]
                    }],
            onchange: function(n) {

                var i = o.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedModelLightSlot, [e, t]);
                o.cmdMgr.execute(i), o.cmdMgr.receive("ceilingchangebegin");
                var r = 1  ! ==   n,
                l = _.cloneDeep(a.parameters);
                l.flip = r, o.cmdMgr.receive("ceilingchanging"), o.cmdMgr.receive("ceilingchangeend", l), o.cmdMgr.complete()
            },
        selectedIndex: g.flip ? 0 : 1
    }
}), i.push({

type: PropertyBarControlTypeEnum.divider,
order: 210,
data: {

    className: "moldingBase_firstRowHdivider"
}
}, {

id: "lightSlotHasLightBrandButton",
type: PropertyBarControlTypeEnum.toggleButton,
order: 220,
data: {

    label: ResourceManager.getString("plugin_manuallighting_tab_lightband"),
    checkedChildren: ResourceManager.getString("toolbar_toggleCeiling_yes"),
    unCheckedChildren: ResourceManager.getString("toolbar_toggleCeiling_no"),
    value: g.hasLightBand,
    onValueChange: function(n) {

        var i = o.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedModelLightSlot, [e, t]);
        o.cmdMgr.execute(i), o.cmdMgr.receive("ceilingchangebegin");
        var r = _.cloneDeep(a.parameters);
        r.hasLightBand = n, o.cmdMgr.receive("ceilingchanging"), o.cmdMgr.receive("ceilingchangeend", r), o.cmdMgr.complete()
    }
}
}, {

type: PropertyBarControlTypeEnum.divider,
order: 240,
data: {

    className: "moldingBase_secondRowHdivider"
}
}, {

id: "widthSliderInput",
type: PropertyBarControlTypeEnum.sliderInput,
uniqueKey: !0,
order: 250,
data: {

    label: ResourceManager.getString("plugin_customizedModeling_lightslot_a_label"),
    options: {

        displayDigits: 0,
        includeUnit: !0,
        readOnly: !1,
        startFromMin: !0,
        tips: "",
        rules: {

            range: {

                min: .04,
                max: .5
            },
        positiveOnly: !0
    }
},
value: g.width / p,
onValueChangeStart: function(n) {

    var a = o.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedModelLightSlot, [e, t]);
    o.cmdMgr.execute(a), o.cmdMgr.receive("ceilingchangebegin")
},
onValueChange: function(e) {

    var t = e.detail.value * p;
    o.lightSlotSizeChangeSignal.dispatch({

        width: t
    });
var n = _.cloneDeep(a.parameters);
n.width = t, o.cmdMgr.receive("ceilingchanging", n)
},
onValueChangeEnd: function(e) {

    var t = e.detail.value * p,
    n = _.cloneDeep(a.parameters);
    n.width = t, o.cmdMgr.receive("ceilingchangeend", n), o.cmdMgr.complete()
}
}
}, {

id: "HeightSliderInput",
type: PropertyBarControlTypeEnum.sliderInput,
uniqueKey: !0,
order: 260,
data: {

    label: ResourceManager.getString("plugin_customizedModeling_lightslot_b_label"),
    options: {

        displayDigits: 0,
        includeUnit: !0,
        readOnly: !1,
        startFromMin: !0,
        tips: "",
        rules: {

            range: {

                min: .02,
                max: .5
            },
        positiveOnly: !0
    }
},
value: g.height / p,
onValueChangeStart: function(n) {

    var a = o.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedModelLightSlot, [e, t]);
    o.cmdMgr.execute(a), o.cmdMgr.receive("ceilingchangebegin")
},
onValueChange: function(e) {

    var t = e.detail.value * p;
    o.lightSlotSizeChangeSignal.dispatch({

        height: t
    });
var n = _.cloneDeep(a.parameters);
n.height = t, o.cmdMgr.receive("ceilingchanging", n)
},
onValueChangeEnd: function(e) {

    var t = e.detail.value * p,
    n = _.cloneDeep(a.parameters);
    n.height = t, o.cmdMgr.receive("ceilingchangeend", n), o.cmdMgr.complete()
}
}
}, {

id: "lightSlotPosition",
order: 300,
getRenderItem: function() {

    var e = Math.random().toString();
    return React.createElement(r.default, {

        key: e,
        parameters: g,
        isManualAddLightSlot: n,
        lightSlotSizeChangeSignal: o.lightSlotSizeChangeSignal
    })
}
}), i) : []
}
}])
}();
t.default = d
}
