/**
 * Module: CustomizedLightBandPropertyBarHandler
 * Original ID: 621012
 * Exports: CustomizedLightBandPropertyBarHandler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedLightBandPropertyBarHandler = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(873185));
t.CustomizedLightBandPropertyBarHandler = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.app = HSApp.App.getApp(), this.catalogPlugin = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog), this.cmdMgr = this.app.cmdManager
    }), [{

        key: "getCustomizedLightBandItems",
        value: function(e, t) {

            if (!e) return [];
            var n = t  &&  t.includes("manualAddLightBand"),
            a = e.getLightBandEntityById(t).getParameters();
            if (!a  ||  -1  ! ==   a.error) return [];
            var o = this,
            i = [],
            l = a.path,
            s = a.parameters,
            c = a.options;
            return l  &&  s  &&  c ? (n  &&  i.push({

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
                                    checked: s.flip
                                }],
                        onChange: function(n, i) {

                            var l = o.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedModelLightBand, [e, t]),
                            s = r.default.cloneDeep(a.parameters),
                            c = i;
                            s.flip = c, o.cmdMgr.execute(l), o.cmdMgr.receive("flip", s), o.cmdMgr.complete()
                        }
                }
        }],
order: 1
}), i) : []
}
}])
}()
}
