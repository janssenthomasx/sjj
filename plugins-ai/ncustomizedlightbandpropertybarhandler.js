/**
 * Module: NCustomizedLightBandPropertyBarHandler
 * Original ID: 659560
 * Exports: NCustomizedLightBandPropertyBarHandler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedLightBandPropertyBarHandler = void 0;
var o = a(n(684190)),
i = a(n(999944));
t.NCustomizedLightBandPropertyBarHandler = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.app = void 0, this.catalogPlugin = void 0, this.cmdMgr = void 0, this.app = HSApp.App.getApp(), this.catalogPlugin = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog), this.cmdMgr = this.app.cmdManager
    }), [{

        key: "getCustomizedLightBandItems",
        value: function(e, t) {

            if (!e) return [];
            var n = t  &&  t.includes("manualAddLightBand"),
            a = this.getMoldingEntityById(e, t),
            o = a.parameters;
            if (!o) return [];
            var i = this,
            r = [];
            return n  &&  r.push.apply(r, [{

                    id: "customized-light-brand-size",
                    parentId: "content-base-property",
                    label: ResourceManager.getString("plugin_right_propertybar_custom_tile_size"),
                    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
                    resetItem: {

                        onResetClick: function() {

                            var n = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditNCustomizedModelLightBand, [e, t]);
                            i.cmdMgr.execute(n), i.cmdMgr.receive("sizeReset"), i.cmdMgr.complete()
                        }
                },
            items: [{

                    id: "customized-light-brand-size-width",
                    parentId: "customized-light-brand-size",
                    type: PropertyBarControlTypeEnum.sliderInput,
                    data: {

                        label: ResourceManager.getString("plugin_scalecontent_width"),
                        name: ResourceManager.getString("plugin_scalecontent_width"),
                        options: {

                            rules: {

                                range: {

                                    min: .001,
                                    max: 1
                                },
                            positiveOnly: !0
                        },
                    includeUnit: !0
                },
            value: a.profileWidth,
            onValueChangeStart: function() {

                var n = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditNCustomizedModelLightBand, [e, t]);
                i.cmdMgr.execute(n)
            },
        onValueChange: function(e) {

            i.cmdMgr.receive("profileWidth", {

                profileWidth: e.detail.value
            })
    },
onValueChangeEnd: function() {

    i.cmdMgr.complete()
}
}
}],
order: 1
}, {

id: "customized-light-brand-position",
parentId: "content-base-property",
label: ResourceManager.getString("plugin_propertybar_position_setting"),
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
items: [{

        id: "customized-light-brand-position-flip",
        parentId: "customized-light-brand-position",
        type: HSFPConstants.PropertyBarType.CheckBlock,
        data: {

            label: ResourceManager.getString("plugin_customizedModeling_lightband_flip"),
            blocks: [{

                    icon: "hs_shuxingmianban_zhouneifanzhuan",
                    checked: o.flip
                }],
        onChange: function(n, a) {

            var o = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditNCustomizedModelLightBand, [e, t]);
            i.cmdMgr.execute(o), i.cmdMgr.receive("flip", {

                flip: a
            }), i.cmdMgr.complete()
    }
}
}],
order: 2
}]), r
}
}, {

key: "getMoldingEntityById",
value: function(e, t) {

    return Object.values(e.children).find((function(e) {

        return e.lightBandId   == =  t
    }))
}
}])
}()
}
