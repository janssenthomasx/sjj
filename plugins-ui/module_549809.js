/**
 * Module: module_549809
 * Original ID: 549809
 */

(e, t, n) => {

    var i = n(684190),
    o = n(999944),
    a = n(126007),
    r = n(474653),
    s = n(690294);

    function l(e, t, n) {

        return t = r(t),
        a(e, c() ? Reflect.construct(t, n  ||  [], r(e).constructor) : t.apply(e, n))
    }

function c() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (c = function() {

    return !!e
})()
}
var u = function(e) {

    "use strict";

    function t() {

        return i(this, t),
        l(this, t, [{

                name: "Home ",
                description: "Hid or PCVR entry",
                dependencies: [HSFPConstants.PluginType.Toolbar]
            }])
}
return s(t, e),
o(t, [{

        key: "onActive",
        value: function(e, t) {

            this.toolbarPlugin = t[HSFPConstants.PluginType.Toolbar], "true"  ==  HSApp.App.getApp().appParams._pcvr  &&  this._injectToolbar()
        }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "onPostDesign",
value: function() {

    var e = "design, " + HSApp.App.getApp().floorplan.saveToString(),
    t = new WebSocket("ws://127.0.0.1:8090");
    t.onopen = function(n) {

        t.send(e), t.close()
    }
}
}, {

key: "_injectToolbar",
value: function() {

    var e = this,
    t = this.toolbarPlugin;
    t.addItem({

        type: "button",
        tooltip: "eVR",
        label: "eVR",
        name: "toolBar_hide_entry",
        order: 1270,
        icon: "plugin/hid/res/ImgHid/HID.svg",
        onclick: function() {

            e.onPostDesign()
        }
}), t.addItem({

name: "toolBar_root_divider_render",
type: "divider",
order: 1280
})
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.hid.Plugin.", u)
}
