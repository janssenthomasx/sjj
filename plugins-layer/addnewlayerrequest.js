/**
 * Module: AddNewLayerRequest
 * Original ID: 585417
 * Exports: AddNewLayerRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AddNewLayerRequest = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294));

function c(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return d(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var r,
o = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return o = e.done,
    e
},
e: function(e) {

    s = !0,
    r = e
},
f: function() {

    try {

        o  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw r
}
}
}
}

function d(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.AddNewLayerRequest = function(e) {

    function t(e, n, i) {

        var r;
        return (0, a.default)(this, t),
        (r = p(this, t))._fp = e,
        r._layerType = n,
        r._needCopyWall = i,
        r._beforeData = {
        },
    r._afterData = {
    },
r
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "_doRequest",
        value: function() {

            var e, t = this._fp,
            n = !1,
            i = t.scene.lastLayer;
            this._layerType   == =  HSCore.Model.LayerTypeEnum.LayerTypeBasement  &&  (n = !0, i = t.scene.lowestLayer), n ? (e = HSCore.Model.Layer.create(), t.scene.addLayer(e, n), e.height = t.global_wall_height3d) : (e = t.scene.ceilingLayer, t.scene.addLayer(e, n), e.height = t.global_wall_height3d, e.forEachSlab((function(e) {

                e.forEachFace((function(e) {

                    e.setFlagOff(HSCore.Model.EntityFlagEnum.hidden)
                }))
        })), e.setFlagOff(HSCore.Model.EntityFlagEnum.hidden, !1), t.scene.ceilingLayer = HSCore.Model.Layer.create());
    var a = [],
    r = [];
    if (this._needCopyWall  &&  (i.forEachWall((function(e) {

        a.push(e)
    })), i.forEachStructure((function(e) {

    e.isWallPart()  &&  r.push(e)
}))), a.length > 0) {

var o = HSCore.Util.Wall.copyWalls(a);
e.addChild(o), o.forEach((function(e) {

    e.isFlagOff(HSCore.Model.WallFlagEnum.heightEditable)  &&  (e.height3d = t.global_wall_height3d)
}))
}
if (r.length > 0) {

    var s, l = c(r);
    try {

        for (l.s(); !(s = l.n()).done;) {

            var u = s.value.copy();
            u.parent.removeChild(u), e.addChild(u)
        }
} catch (e) {

l.e(e)
} finally {

l.f()
}
}
e.roomBuilder.build(), n  &&  a.forEach((function(e) {

    e.forEachFace((function(e) {

        return e.dirtyGeometry()
    }))
})), t.scene.activeLayer = e, t.scene.ceilingLayer.dirtyPosition(), HSCore.Util.Layer.refreshFaceMixpaint(e), n  &&  HSCore.Util.Layer.refreshFaceMixpaint(e.next), HSCore.Util.Layer.extendsCrossLayerOpenings(e.prev, e), HSCore.Util.Layer.dirtyLayerInfo(e)
}
}, {

key: "onCommit",
value: function() {

    var e, n, i, a, r;
    this._doRequest(), (e = t, n = "onCommit", i = this, a = 3, r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(i, e)
    } : r)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(HSCore.Transaction.Common.StateRequest)
}
