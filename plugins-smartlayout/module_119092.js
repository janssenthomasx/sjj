/**
 * Module: module_119092
 * Original ID: 119092
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(578106);

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
var p = {

    toArcWallButton: function(e) {

        var t,
        n = "lineToCurvedwall1"   == =  (null  ==  e  ||  null   == =  (t = e.item)  ||  void 0   == =  t ? void 0 : t.src) ? "toarc" : "toline";
        return {

            key: "house.template.wall.".concat(n)
        }
},
selectMode: {

    key: "tpzzCabine.selectModel"
},
splitFloorBtn: {

    key: "house.template.floor.split"
}
};
t.default = function(e) {

    function t() {

        return (0, a.default)(this, t),
        u(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "getRemindSignalList",
        value: function() {

            return [{

                    getSignal: function() {

                        var e, t = null   == =  (e = HSApp.App.getApp())  ||  void 0   == =  e  ||  null   == =  (e = e.pluginManager)  ||  void 0   == =  e ? void 0 : e.getPlugin(HSFPConstants.PluginType.LeftMenu);
                        return null  ==  t ? void 0 : t.signalLeftMenuItemClick
                    },
                listen: function(e) {

                    var t = e.item,
                    n = null  ==  t ? void 0 : t.id,
                    o = p[n];
                    return "function"  ==  typeof o ? o(e) : o
                }
        }]
}
}])
}(c.RemindSignalHandle)
}
