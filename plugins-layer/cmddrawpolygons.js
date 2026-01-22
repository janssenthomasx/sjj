/**
 * Module: CmdDrawPolygons
 * Original ID: 674844
 * Exports: CmdDrawPolygons
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDrawPolygons = void 0;
var r = i(n(684190)),
o = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
u = i(n(690294)),
c = n(518193),
d = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var r,
        o,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return s;
    if (r = t ? i : n) {

        if (r.has(e)) return r.get(e);
        r.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((o = (r = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (o.get  ||  o.set) ? r(s, l, o) : s[l] = e[l]);
return s
}(e, t)
}(n(815362));

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.CmdDrawPolygons = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = p(this, t, [e])).sketch2dBuilder = e,
        n
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "_createRequest",
        value: function(e) {

            var t = this.context.transManager,
            n = [];
            return e.forEach((function(e) {

                e.length < 3  ||  new d.Vector2(e[0]).equals(e[e.length - 1])  &&  n.push(new d.Loop(e))
            })), t.createRequest(HSFPConstants.RequestType.SlabEdit.DrawPolygon, [this.sketch2dBuilder, n])
    }
}, {

key: "showToast",
value: function(e) {

    var t = [];
    e.forEach((function(e) {

        e.length < 3  ||  new d.Vector2(e[0]).equals(e[e.length - 1])  &&  t.push(new d.Loop(e))
    }));
var n = t.some((function(e) {

    return !e.isValid()  &&  e.isClosed()
})),
i = t.length  ! ==   e.length  ||  !t.every((function(e) {

    return e.isClosed()
}));
if (n  ||  i) {

    var a = n ? ResourceManager.getString("plugin_slabedit_drawexlines_notvalid") : ResourceManager.getString("plugin_slabedit_drawexlines_end");
    LiveHint.show(a, 5e3, void 0, {

        status: LiveHint.statusEnum.canops
    })
}
}
}, {

key: "getDescription",
value: function() {

    return "楼板编辑直线绘洞"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.SlabEdit
}
}])
}(c.HSApp.ExtraordinarySketch2d.Cmd.CmdDrawExLines)
}
