/**
 * Module: module_120924
 * Original ID: 120924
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
r = a(n(535865)),
l = a(n(611967)),
s = a(n(264828)),
c = a(n(357784)),
u = function() {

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
            u = a.path,
            p = a.parameters,
            d = a.options;
            return u  &&  p  &&  d ? (n  &&  i.push({

                id: "lightBandFlipRadioButton",
                type: PropertyBarControlTypeEnum.radioButton,
                order: 200,
                data: {

                    className: "customized-light-slot-flip",
                    label: ResourceManager.getString("plugin_customizedModeling_lightband_flip"),
                    btns: [{

                            src: [s.default, c.default]
                        }, {

                        src: [r.default, l.default]
                    }],
            onchange: function(n) {

                var i = o.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedModelLightBand, [e, t]),
                r = _.cloneDeep(a.parameters),
                l = 0  ! ==   n;
                r.flip = l, o.cmdMgr.execute(i), o.cmdMgr.receive("flip", r), o.cmdMgr.complete()
            },
        selectedIndex: p.flip ? 1 : 0
    }
}), i) : []
}
}])
}();
t.default = u
}
