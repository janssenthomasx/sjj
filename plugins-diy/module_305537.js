/**
 * Module: module_305537
 * Original ID: 305537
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
    d = a(n(589909));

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
            }])).opener = new d.default,
    e
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "loadLocalfile",
        value: function() {

            var e = this;
            HSApp.Util.File.pick(".json").then((function(t) {

                var n = t[0];
                e.opener.loadJSON(n)
            }))
    }
}, {

key: "onActive",
value: function(e) {

    var n, a, o, i, r;
    ((n = t, a = "onActive", o = this, i = 3, r = (0, s.default)((0, l.default)(1 & i ? n.prototype : n), a, o), 2 & i  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(o, e)
    } : r)([e]), this.opener.register(), e.app.appParams.debug)  &&  e.app.hotkey.registerHotkey({

    win: "ctrl+alt+o",
    mac: "meta+alt+o"
}, this.loadLocalfile.bind(this))
}
}, {

key: "onDeactive",
value: function() {
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.filedrop.Plugin", g)
}
