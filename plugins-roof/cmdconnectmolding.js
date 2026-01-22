/**
 * Module: CmdConnectMolding
 * Original ID: 40202
 * Exports: CmdConnectMolding
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdConnectMolding = void 0;
var o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(713688)),
c = a(n(690294)),
d = n(635589),
p = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (i.get  ||  i.set) ? o(s, l, i) : s[l] = e[l]);
return s
}(e, t)
}(n(815362)),
f = n(518193);

function g(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return h(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? h(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return i = e.done,
    e
},
e: function(e) {

    s = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw o
}
}
}
}

function h(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function v(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
t.CmdConnectMolding = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = v(this, t)).app = void 0,
        n.molding = void 0,
        n.hoverMolding = void 0,
        n.miniImagePreviewCtrl = void 0,
        n.startPos = void 0,
        n.endPos = void 0,
        n.displayList = void 0,
        n.molding = e,
        n.app = f.HSApp.App.getApp(),
        n.displayList = n.app.getActive3DView().displayList  ||  [],
        n.getMoldingPos(),
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "getMoldingPos",
        value: function() {

            var e = this.molding.sweepPath;
            this.startPos = e[0].getStartPt(), this.endPos = e[e.length - 1].getEndPt()
        }
}, {

key: "onExecute",
value: function() {

    this.updateViewCursor("cursor: url(".concat(HSConstants.Resources.svgs.cut_wall, ") 0 0, auto;
    "))
}
}, {

key: "onReceive",
value: function(e, n) {

    var a, r, o, i, s, c = !0,
    d = n.entity,
    p = n.event;
    switch (e) {

        case "click":
        return 0   == =  (null  ==  p ? void 0 : p.button) ? (this.hoverMolding  &&  this.connectMolding(this.hoverMolding), !1) : 2   == =  (null  ==  p ? void 0 : p.button)  &&  (this.onESC(), !1);
        case "mousemove":
        return this.hoverMolding  &&  (null  ==  d ? void 0 : d.id)  ! ==   this.hoverMolding.id  &&  this.highlightOutlineMesh(this.hoverMolding, !1, !0), (null  ==  d ? void 0 : d.id)  ! ==   this.molding.id  &&  this.canConnect(d) ? (this.highlightOutlineMesh(d, !0, !0), this.hoverMolding = d) : this.hoverMolding = void 0, this.renderMiniImagePreview(n);
        default:
        c = !!(a = t, r = "onReceive", o = this, i = 3, s = (0, u.default)((0, l.default)(1 & i ? a.prototype : a), r, o), 2 & i  &&  "function"  ==  typeof s ? function(e) {

            return s.apply(o, e)
        } : s)([e, n])
}
return c
}
}, {

key: "highlightOutlineMesh",
value: function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
    a = this.displayList[e.id];
    (null  ==  a ? void 0 : a.isHighlight())  ! ==   t  &&  a.highlightOutlineMesh(t, n)
}
}, {

key: "canConnect",
value: function(e) {

    return !!(e instanceof d.HSCore.Model.Molding  &&  e.parent.id   == =  this.molding.parent.id  &&  this.isBorderOn(e)  &&  this.isSameAttributes(e))
}
}, {

key: "isBorderOn",
value: function(e) {

    var t = e.sweepPath,
    n = t[0].getStartPt(),
    a = t[t.length - 1].getEndPt();
    if (this.startPos.equals(a)  ||  this.endPos.equals(n)) return !0;
    if (this.molding instanceof d.HSCore.Model.Baseboard  &&  e instanceof d.HSCore.Model.Baseboard  &&  Math.abs(this.molding.offset - e.offset) < 1e-6) {

        var r, o = this.molding.sweepPath,
        i = g(t);
        try {

            for (i.s(); !(r = i.n()).done;) {

                var s, l = r.value,
                u = g(o);
                try {

                    for (u.s(); !(s = u.n()).done;) {

                        var c = s.value;
                        if (p.MathAlg.CalculateIntersect.curve3ds(l, c).length > 0) return !0
                    }
            } catch (e) {

            u.e(e)
        } finally {

        u.f()
    }
}
} catch (e) {

i.e(e)
} finally {

i.f()
}
}
return !1
}
}, {

key: "isSameAttributes",
value: function(e) {

    var t = e.XSize,
    n = e.YSize,
    a = e.material,
    r = e.metadata;
    return !(e instanceof d.HSCore.Model.Baseboard  &&  this.molding.offset  ! ==   e.offset)  &&  (this.molding.XSize   == =  t  &&  this.molding.YSize   == =  n  &&  this.molding.material.seekId   == =  a.seekId  &&  this.molding.metadata.seekId   == =  r.seekId)
}
}, {

key: "connectMolding",
value: function(e) {

    var t = [];
    this.molding.topoPathers[0].from < e.topoPathers[0].from ? t.push(this.molding, e) : t.push(e, this.molding);
    var n = this.context.transManager,
    a = n.createRequest(HSFPConstants.RequestType.ConnectMolding, [t]);
    n.commit(a);
    var r = a.getNewMolding();
    this.molding = r, this.hoverMolding = void 0, this.getMoldingPos(), this.highlightOutlineMesh(this.molding, !0, !0)
}
}, {

key: "createMiniImagePreview",
value: function(e) {

    this.destroyMiniImagePreview(), this.miniImagePreviewCtrl = new MiniImagePreviewCtrl(e), this.miniImagePreviewCtrl.init()
}
}, {

key: "renderMiniImagePreview",
value: function(e) {

    if (this.miniImagePreviewCtrl  ||  this.createMiniImagePreview(e), this.miniImagePreviewCtrl  &&  null  !=  e  &&  e.event) {

        this.miniImagePreviewCtrl.title = ResourceManager.getString("plugin_leftmenu_molding_connect_mouse_tip");
        var t = e.event;
        if (t.clientX  &&  t.clientY) {

            var n = {

                x: t.clientX,
                y: t.clientY
            };
        this.miniImagePreviewCtrl.render(n)
    }
return !0
}
return !1
}
}, {

key: "destroyMiniImagePreview",
value: function() {

    this.miniImagePreviewCtrl  &&  (this.miniImagePreviewCtrl.destroy(), this.miniImagePreviewCtrl = null)
}
}, {

key: "onCleanup",
value: function() {

    this.destroyMiniImagePreview(), this.updateViewCursor(f.HSApp.View.CursorEnum.default), this.highlightOutlineMesh(this.molding, !1, !0)
}
}, {

key: "onESC",
value: function() {

    this.mgr.cancel()
}
}, {

key: "updateViewCursor",
value: function(e) {

    var t = this.app.getActive3DView();
    null  ==  t  ||  t.context.cursorStatus.setCurrentStatus(e)
}
}, {

key: "getDescription",
value: function() {

    return "拆分线条"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(f.HSApp.Cmd.Command)
}
