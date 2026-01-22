/**
 * Module: module_399846
 * Original ID: 399846
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(684190)),
    i = a(n(999944)),
    r = a(n(126007)),
    l = a(n(474653)),
    s = a(n(713688)),
    c = a(n(690294)),
    d = a(n(406414));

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
var g = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = u(this, t, [{

                name: "File drop plugin",
                description: "Drag and drop a design data json into canvas and open the given disign"
            }])).builder = new d.default,
    e
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "exportAssembly",
        value: function() {

            var e = HSApp.App.getApp();
            e.selectionManager.unselectAll();
            var t = [];
            e.floorplan.forEachContent((function(e) {

                t.includes(e)  ||  t.push(e)
            }));
        var n = this.builder.buildAssemblyData(t),
        a = "assembly-".concat((new Date).toUTCString(), ".json");
        if (a) {

            var o = new Blob([n], {

                type: "text/plain;
                charset=".concat(document.characterSet)
            });
        saveAs(o, a)
    }
}
}, {

key: "onActive",
value: function(e) {

    var n, a, o, i, r;
    ((n = t, a = "onActive", o = this, i = 3, r = (0, s.default)((0, l.default)(1 & i ? n.prototype : n), a, o), 2 & i  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(o, e)
    } : r)([e]), e.app.appParams.debug)  &&  e.app.hotkey.registerHotkey({

    win: "ctrl+alt+e",
    mac: "meta+alt+e"
}, this.exportAssembly.bind(this))
}
}, {

key: "onDeactive",
value: function() {
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.exportassembly.Plugin", g)
}
