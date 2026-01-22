/**
 * Module: CmdEditNCPBackgroundWallUnitSelfMolding
 * Original ID: 649050
 * Exports: CmdEditNCPBackgroundWallUnitSelfMolding
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdEditNCPBackgroundWallUnitSelfMolding = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294)),
d = n(635589),
u = n(815362);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.CmdEditNCPBackgroundWallUnitSelfMolding = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = p(this, t))._content = void 0,
        n._requestType = void 0,
        n._request = void 0,
        n._content = e,
        n._requestType = HSFPConstants.RequestType.EditNCPBackgroundWallUnitSelfMolding,
        n._request = void 0,
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_commitRequest",
        value: function() {

            this.context.transManager.commit(this._request)
        }
}, {

key: "onReceive",
value: function(e, n) {

    var a, o, i, r, c, d = this.context.transManager;
    switch (e) {

        case "onSelfMoldingOpen":
        return this.onSelfMoldingOpen(e, n.moldingType), !0;
        case "onSelfMoldingClose":
        return this._request = d.createRequest(this._requestType, [this._content, e, {

                moldingType: n.moldingType
            }]), this._commitRequest(), HSApp.App.getApp().signalPropertyBarRefresh.dispatch(), !0;
    case "onSelfMoldingReset":
    return this._request = d.createRequest(this._requestType, [this._content, e]), this._commitRequest(), HSApp.App.getApp().signalPropertyBarRefresh.dispatch(), !0
}
return !!(a = t, o = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

    return c.apply(i, e)
} : c)([e, n])
}
}, {

key: "onSelfMoldingOpen",
value: function(e, t) {

    var n = this;
    if (this._content instanceof d.HSCore.Model.NCPBackgroundWallUnit) {

        var a = HSApp.App.getApp().catalogManager;
        a.getProductBySeekId("e0b094c5-512d-4958-a946-f22e57937fb7").then((function(o) {

            var i, r, l, s = n._content,
            c = s.XSize,
            p = s.YSize,
            g = s.ZSize;
            if ("left"   == =  t ? (r = new u.Line3d({

                x: -c / 2,
                y: -p / 2,
                z: g
            }, {

            x: -c / 2,
            y: -p / 2,
            z: 0
        }), l = new u.Coordinate3({

        x: -c / 2,
        y: -p / 2,
        z: g
    }, {

    x: 1,
    y: 0,
    z: 0
}, {

x: 0,
y: -1,
z: 0
})) : "right"   == =  t  &&  (r = new u.Line3d({

x: c / 2,
y: -p / 2,
z: 0
}, {

x: c / 2,
y: -p / 2,
z: g
}), l = new u.Coordinate3({

x: c / 2,
y: -p / 2,
z: g
}, {

x: -1,
y: 0,
z: 0
}, {

x: 0,
y: -1,
z: 0
})), r  &&  l) {

var f = o.attributes.find((function(e) {

    return "attr-attr-Offset"   == =  e.id
})),
h = f ? Number(f.free[0]) : 0,
m = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.WallMolding);
(null  ! ==   (i = o.userFreeData)  &&  void 0  ! ==   i  &&  i.materialMeta ? a.getProductBySeekId(o.userFreeData.materialMeta.seekId) : m.getDefaultCorniceMaterial()).then((function(a) {

    var i = d.HSCore.Material.Util.getMaterialData(a),
    s = {

        coord: l,
        faceTag: "",
        flip: !1,
        flipX: !1,
        flipY: !1,
        offsetX: 0,
        offsetY: 0,
        path: [r],
        profileHeight: o.profileSizeY ? o.profileSizeY : .06,
        profileWidth: o.profileSizeX ? o.profileSizeX : .06,
        materialData: i,
        selfMoldingType: t,
        offset: h
    },
c = n.context.transManager;
n._request = c.createRequest(n._requestType, [n._content, e, {

        moldingInfo: s,
        meta: o,
        moldingType: t
    }]), n._commitRequest(), HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
}))
}
}))
}
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ParametricBackgroundWallUnit
}
}, {

key: "getDescription",
value: function() {

    return "编辑参数化背景墙单元左右线条"
}
}])
}(HSApp.Cmd.Command)
}
