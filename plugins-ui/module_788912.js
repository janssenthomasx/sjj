/**
 * Module: module_788912
 * Original ID: 788912
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294));

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function p(e, t, n, i) {

    var o = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var h = function(e, t) {

    for (var n in t) t[n]  &&  t[n].constructor  &&  t[n].constructor   == =  Object ? (e[n] = e[n]  ||  {
    }, h(e[n], t[n])) : e[n] = t[n];
return e
},
f = function(e) {

    function t(e, n, i) {

        var a;
        (0, o.default)(this, t),
        (a = u(this, t, [e, n, i])).type = "hsw.view.svg.gizmo.Compass",
        a.options = {
        };
    var r = i.params.gizmo.compass  ||  {
    };
return h(a.options, r),
a
}
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "onActivate",
        value: function() {

            p(t, "onActivate", this, 3)([])
        }
}, {

key: "onDeactivate",
value: function() {

    p(t, "onDeactivate", this, 3)([])
}
}, {

key: "onCleanup",
value: function() {

    p(t, "onCleanup", this, 3)([])
}
}, {

key: "draw",
value: function() {
}
}])
}(HSApp.View.SVG.Gizmo),
g = function(e) {

    function t(e, n, i) {

        var a;
        (0, o.default)(this, t),
        (a = u(this, t, [e, n, i])).type = "hsw.view.svg.gizmo.EntranceIndictor",
        a.options = {
        };
    var r = i.params.gizmo.entranceIndictor  ||  {
    };
return h(a.options, r),
a
}
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "onActivate",
        value: function() {

            p(t, "onActivate", this, 3)([])
        }
}, {

key: "onDeactivate",
value: function() {

    p(t, "onDeactivate", this, 3)([])
}
}, {

key: "onCleanup",
value: function() {

    p(t, "onCleanup", this, 3)([])
}
}, {

key: "draw",
value: function() {
}
}])
}(HSApp.View.SVG.Gizmo);
t.default = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        (a = u(this, t, [e, n, i])).type = "hsw.view.svg.gizmo.Export2D",
        a.compass = new f(e, n, i),
        a.entranceIndictor = new g(e, n, i),
        a.addChildGizmo(a.compass),
        a.addChildGizmo(a.entranceIndictor),
        a
    }
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "onActivate",
        value: function() {

            p(t, "onActivate", this, 3)([])
        }
}, {

key: "onDeactivate",
value: function() {

    p(t, "onDeactivate", this, 3)([])
}
}, {

key: "onCleanup",
value: function() {

    this.compass = void 0, this.entranceIndictor = void 0, p(t, "onCleanup", this, 3)([])
}
}, {

key: "draw",
value: function() {

    p(t, "draw", this, 3)([])
}
}, {

key: "update",
value: function() {

    this.dirty = !0
}
}])
}(HSApp.View.SVG.Gizmo)
}
