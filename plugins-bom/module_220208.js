/**
 * Module: module_220208
 * Original ID: 220208
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(797560)),
o = n(a(684190)),
i = n(a(999944)),
l = n(a(126007)),
c = n(a(474653)),
s = n(a(690294)),
u = n(a(633512));

function d(e, t) {

    var a = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var n = Object.getOwnPropertySymbols(e);
        t  &&  (n = n.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    a.push.apply(a, n)
}
return a
}

function p(e) {

    for (var t = 1; t < arguments.length; t++) {

        var a = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? d(Object(a), !0).forEach((function(t) {

        (0, r.default)(e, t, a[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : d(Object(a)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
}))
}
return e
}

function f(e, t, a) {

    return t = (0, c.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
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
t.default = function(e) {

    function t() {

        var e,
        a = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [],
        n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : [],
        r = arguments.length > 2 ? arguments[2] : void 0,
        i = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3],
        l = arguments.length > 4 ? arguments[4] : void 0;
        return (0, o.default)(this, t),
        (e = f(this, t))._productData = a,
        e._previousData = n,
        e._room = r,
        e._isRestore = i,
        e._moveData = [],
        e._moveDataId = [],
        e._allContents = [],
        e._noHostData = [],
        e._allMetaData = l,
        e
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            return this.mergePreviousRequest = !1, this._isRestore ? this._restore(this._previousData, this._productData, this._room) : this._handleRecommendContents(this._previousData, this._productData, this._room), this.mgr.complete(this), this._allContents
        }
}, {

key: "_restore",
value: function(e, t, a) {

    var n = this,
    r = this.context.transManager,
    o = r.startSession();
    e.forEach((function(e) {

        var o = t.findIndex((function(t) {

            return t.id   == =  e.id
        }));
    if (o > -1) {

        var i = t.splice(o, 1);
        n._moveContent(e, i[0], a)
    } else {

    var l = r.createRequest(HSFPConstants.RequestType.DeleteProduct, [e]);
    r.commit(l, n.mergePreviousRequest), n.mergePreviousRequest = !0
}
})), t.forEach((function(e) {

var t = e.metadata,
a = e.position,
o = e.rotation,
i = e.scale,
l = e.host,
c = e.materialMap,
s = e.isCustomizedCabinetProducts,
u = {

    x: a[0],
    y: a[1],
    z: a[2]
},
d = {

    XScale: i[0],
    YScale: i[1],
    ZScale: i[2]
};
if (!s) {

    var p = o[2],
    f = r.createRequest(HSFPConstants.RequestType.AddProduct, [t, u, p, d, l, c]);
    r.commit(f, n.mergePreviousRequest), n.mergePreviousRequest = !0, n._allContents.push(f.result)
}
})), this.output = this._allContents, o.commit()
}
}, {

key: "_handleRecommendContents",
value: function(e, t, a) {

    for (var n = this, r = this.context.transManager, o = [], i = this.context.transManager.startSession(), l = 0; l < t.length; l++) this._addContents(t[l], this._allMetaData, a);
    e.forEach((function(e) {

        if (n._moveDataId.includes(e.id)) {

            var t = n._moveData.find((function(t) {

                return t.entityId   == =  e.id
            }));
        n._moveContent(e, t, a)
    } else {

    var o = r.createRequest(HSFPConstants.RequestType.DeleteProduct, [e]);
    r.commit(o, n.mergePreviousRequest), n.mergePreviousRequest = !0
}
})), this._noHostData.forEach((function(e) {

for (var t, i = e.meta, l = e.position, c = e.rotation, s = e.scale, u = e.size, d = HSCore.Util.Math.computeOutline({

    x: l.x,
    y: l.y
}, u.XSize, u.YSize, c.z), p = n._allContents.length, f = 0; f < p; f++) {

var m = n._allContents[f],
g = HSApp.Snapping.SnappingZIndex.SnapToFloorZIndex,
h = HSApp.Snapping.SnappingZIndex.SnapToFloorWallZIndex;
if (m.zIndex   == =  g  ||  m.zIndex   == =  h) {

    var y = HSCore.Util.Math.computeOutline({

        x: m.x,
        y: m.y
    }, m.XSize, m.YSize, m.rotation);
if (HSCore.Util.Math.isPolygonOverlapped(d, y)  &&  l.z  >=  m.z) {

    var v = l.z - (m.z + m.ZSize);
    if (t) {

        var b = Math.abs(l.z - (t.z + t.ZSize));
        GeLib.MathUtils.largerOrEqual(v, 0)  &&  GeLib.MathUtils.larger(b, v)  &&  (t = m)
    } else t = m
}
}
}
t  ||  (t = a);
var _ = r.createRequest(HSFPConstants.RequestType.AddProduct, [i, l, c.z, s, t]);
r.commit(_, n.mergePreviousRequest), n.mergePreviousRequest = !0, o.push(_.result)
})), this._allContents.concat(o), this.output = this._allContents, i.commit()
}
}, {

key: "_addSubListContent",
value: function(e, t, a, n) {

    var r = this;
    e.sub_list  &&  e.sub_list.forEach((function(e) {

        r._addContents(e, t, a, n)
    }))
}
}, {

key: "_addContents",
value: function(e, t, a) {

    var n = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : void 0,
    r = t[e.id];
    if (r) {

        var o = {

            x: e.position[0],
            y: e.position[1],
            z: e.position[2]
        },
    i = {

        x: e.rotation[0],
        y: e.rotation[1],
        z: e.rotation[2]
    },
l = {

    XScale: e.scale[0],
    YScale: e.scale[1],
    ZScale: e.scale[2]
},
c = {

    XSize: e.scale[0] * r.XLength,
    YSize: e.scale[1] * r.YLength,
    ZSize: e.scale[2] * r.ZLength
},
s = n  ||  this._getHost({

    hostType: e.hostType,
    meta: r,
    position: o,
    room: a,
    size: c,
    rotation: i,
    scale: l
});
if (e.entityId) this._moveData.push(p(p({
}, e), {
}, {

calculateHost: s
})), this._moveDataId.push(e.entityId);
else if (s) {

    var u = this.context.transManager,
    d = u.createRequest(HSFPConstants.RequestType.AddProduct, [r, o, i.z, l, s]);
    u.commit(d, this.mergePreviousRequest), this.mergePreviousRequest = !0, this._allContents.push(d.result), this._addSubListContent(e, t, a, d.result)
} else {

var f = {

    id: e.id,
    meta: r,
    position: o,
    rotation: i,
    scale: l,
    size: c
};
this._noHostData.push(f)
}
}
}
}, {

key: "_getHost",
value: function(e) {

    var t, a = e.hostType,
    n = e.meta,
    r = e.position,
    o = e.room,
    i = e.size,
    l = e.rotation,
    c = e.scale;
    switch (a) {

        case "wall":
        t = u.default.getSnappedFace({

            room: o,
            position: r,
            size: i,
            meta: n,
            scale: c,
            rotation: l
        });
    break;
    case "ceiling":
    t = HSCore.Util.Floor.getFloorCeiling(o);
    break;
    case "floor":
    t = o
}
return t  ||  (t = u.default.getHost({

    meta: n,
    position: r,
    room: o,
    size: i,
    rotation: l,
    scale: c
})), t
}
}, {

key: "_moveContent",
value: function(e, t, a) {

    var n = this.context.transManager,
    r = t.rotation,
    o = t.position,
    i = t.scale,
    l = t.calculateHost,
    c = l  ||  u.default.getHost({

        meta: e.metadata,
        position: {

            x: o[0],
            y: o[1],
            z: o[2]
        },
    room: a,
    size: {

        XSize: i[0] * e.XLength,
        YSize: i[1] * e.YLength,
        ZSize: i[2] * e.ZLength
    },
rotation: r,
scale: i
});
c  ||  (c = a);
var s = {

    x: o[0],
    y: o[1],
    z: o[2],
    XRotation: r[0],
    YRotation: r[1],
    rotation: r[2],
    host: c
},
d = {

    x: e.x,
    y: e.y,
    z: e.z,
    XRotation: e.XRotation,
    YRotation: e.YRotation,
    rotation: e.rotation,
    host: e.getHost()
},
p = n.createRequest(HSFPConstants.RequestType.MoveContentRequest, [e, d, s]);
n.commit(p, this.mergePreviousRequest), this.mergePreviousRequest = !0
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.SmartCollocation
}
}, {

key: "getDescription",
value: function() {

    return this._isRestore ? "智能搭配:一键还原" : "智能搭配:换一套"
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}])
}(HSApp.Cmd.Command)
}
