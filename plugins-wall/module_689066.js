/**
 * Module: module_689066
 * Original ID: 689066
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = i(n(638716));

function d(e, t, n) {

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
t.default = function(e) {

    function t() {

        return (0, a.default)(this, t),
        d(this, t, arguments)
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "init",
        value: function(e) {

            var n, i, a, o, r;
            (n = t, i = "init", a = this, o = 3, r = (0, s.default)((0, l.default)(1 & o ? n.prototype : n), i, a), 2 & o  &&  "function"  ==  typeof r ? function(e) {

                return r.apply(a, e)
            } : r)([e]), this._clipboardData = window.clipboardData
    }
}, {

key: "_setClipboardListeners",
value: function() {

    var e = this,
    t = this.hotkey;
    t.registerHotkey({

        win: "ctrl+v"
    }, (function() {

    e._dispatchSignal("paste")
})), t.registerHotkey({

win: "ctrl+c"
}, (function() {

e._dispatchSignal("copy")
})), t.registerHotkey({

win: "ctrl+x"
}, (function() {

e._dispatchSignal("cut")
}))
}
}, {

key: "_getDataFormat",
value: function() {

    return "Text"
}
}, {

key: "fireCopy",
value: function() {

    this._dispatchSignal("copy")
}
}, {

key: "fireCut",
value: function() {

    this._dispatchSignal("cut")
}
}, {

key: "firePaste",
value: function() {

    this._dispatchSignal("paste")
}
}])
}(u.default)
}
