/**
 * Module: module_83312
 * Original ID: 83312
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = a(n(420799)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
u = a(n(713688)),
p = a(n(690294)),
d = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(336612)),
g = n(635589),
f = n(518193);

function m(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}

function y(e, t, n, a) {

    var o = (0, u.default)((0, c.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e, n, a) {

        return (0, r.default)(this, t),
        m(this, t, [e, n, a])
    }
return (0, p.default)(t, e),
(0, l.default)(t, [{

        key: "onExecute",
        value: function() {

            y(t, "onExecute", this, 3)([]);
            var e = f.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools);
            this._signalHook = new g.HSCore.Util.SignalHook(this), this._signalHook.listen(e.signalPopulateStatusBar, this.onPopulateStatusBar)
        }
}, {

key: "onCleanup",
value: function() {

    y(t, "onCleanup", this, 3)([]), this._signalHook  &&  this._signalHook.dispose()
}
}, {

key: "getDescription",
value: function() {

    return "模型对齐"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}, {

key: "_doAlign",
value: function() {

    var e = this,
    t = this.benchmarkEntity,
    n = this.selected.filter((function(e) {

        return t.ID  ! ==   e.ID
    }));
if (n.length) {

    var a = f.HSApp.App.getApp().transManager,
    o = [];
    if (n.forEach((function(n) {

        if (n.isFlagOn(g.HSCore.Model.EntityFlagEnum.locked)  ||  n.isFlagOn(g.HSCore.Model.EntityFlagEnum.freezed)) {

            var a = n.metadata.name;
            LiveHint.show("".concat(a, " ").concat(ResourceManager.getString("content_locked_align_tip")), 3e3, void 0, {

                canclose: !0
            })
    } else {

    var r = HSFPConstants.Align;
    if (n.isScalable  ||  ![r.AdaptFrontBack, r.AdaptLeftRight, r.AdaptBottomTop].includes(e.alignType)) {

        var l = e.alignProcessStrategies.filter((function(e) {

            return e.condition(n)
        })).sort((function(e, t) {

        return t.priority - e.priority
    }));
l  &&  l.length  &&  o.push.apply(o, (0, i.default)(l[0].getProcessRequests(n, t, e.alignType)))
} else LiveHint.show(ResourceManager.getString("content_locked_size_align_tip"), 3e3, void 0, {

canclose: !0
})
}
})), o.length > 1) {

var r = a.createRequest(g.HSConstants.RequestType.Composite, [o]);
a.commitAsync(r)
} else 1   == =  o.length  &&  a.commitAsync(o[0])
}
}
}, {

key: "initProcessStrategies",
value: function() {

    var e = this,
    t = [g.HSConstants.ModelClass.DAssembly, g.HSConstants.ModelClass.DExtruding, g.HSConstants.ModelClass.DContent, g.HSConstants.ModelClass.DMolding];
    this.alignProcessStrategies.push({

        priority: 1,
        condition: function(e) {

            return e.Class   == =  g.HSConstants.ModelClass.NgContent  ||  e.Class   == =  g.HSConstants.ModelClass.NgGroup  &&  !e.members.find((function(e) {

                return t.includes(e.Class)
            }))
    },
getProcessRequests: function(t, n, a) {

    return e._handleNormalContent(t, n, a)
}
})
}
}, {

key: "_handleNormalContent",
value: function(e, t, n) {

    var a = [],
    o = f.HSApp.App.getApp().transManager,
    i = e.XSize,
    r = e.YSize,
    l = e.ZSize,
    s = new d.Vector3(i, r, l),
    c = f.HSApp.Util.AlignUtil.adaptTo(t, e, n, !0),
    u = this._getSizeFromPropertyMap(c, e);
    if (!g.HSCore.Util.Math.isSamePoint3(s, u)) {

        var p = o.createRequest(HSFPConstants.RequestType.ResizeContent, [e, u]);
        p  &&  a.push(p)
    }
var m = f.HSApp.Util.AlignUtil.alignTo(t, e, n, u),
h = {

    x: e.x,
    y: e.y,
    z: e.z
},
y = {

    x: h.x + m.x,
    y: h.y + m.y,
    z: h.z + m.z
};
if (!g.HSCore.Util.Math.isSamePoint3(y, h)) {

    var v = o.createRequest(HSFPConstants.RequestType.MoveContentRequest, [e, h, y]);
    v  &&  a.push(v)
}
return a
}
}, {

key: "_getSizeFromPropertyMap",
value: function(e, t) {

    var n = t.XSize,
    a = t.YSize,
    o = t.ZSize,
    i = new d.Vector3(n, a, o).clone();
    return e.forEach((function(e, t) {

        "width"   == =  t ? i.x = e : "depth"   == =  t ? i.y = e : "height"   == =  t  &&  (i.z = e)
    })), i
}
}])
}(f.HSApp.Cmd.Implement.CmdBaseAlign)
}
