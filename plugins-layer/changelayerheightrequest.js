/**
 * Module: ChangeLayerHeightRequest
 * Original ID: 186391
 * Exports: ChangeLayerHeightRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeLayerHeightRequest = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(635589);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function f(e, t, n, i) {

    var a = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.ChangeLayerHeightRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = d(this, t, [e]))._layer = e,
        i._oldHeight = i._layer.height,
        i._height = n,
        i
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "doRequest",
        value: function() {

            this._layer.height = this._height, this.changeCustomizedModelHeight(), this.changeNCustomizedBeamPosition(), this.changeNCustomizedStructurePosition(), f(t, "doRequest", this, 3)([])
        }
}, {

key: "changeCustomizedModelHeight",
value: function() {

    var e = this;
    this._layer.forEachContent((function(t) {

        t instanceof c.HSCore.Model.CustomizedFeatureModel  ||  t instanceof c.HSCore.Model.NCustomizedCeilingModel  ||  t.getHost() instanceof c.HSCore.Model.Ceiling  &&  (t.z  +=  e._height - e._oldHeight)
    }))
}
}, {

key: "changeNCustomizedBeamPosition",
value: function() {

    var e = this;
    this._layer.forEachBeam((function(t) {

        t.z  +=  e._height - e._oldHeight, t.rebuild()
    }))
}
}, {

key: "changeNCustomizedStructurePosition",
value: function() {

    this._layer.forEachStructure((function(e) {

        e.isWallPart()  &&  1   == =  e.ZScale  &&  (e.syncLayerHeight(), e.rebuild())
    }))
}
}, {

key: "getGeometryChangedFaces",
value: function() {

    var e = f(t, "getGeometryChangedFaces", this, 3)([]);
    return this._layer.forEachContent((function(t) {

        t instanceof c.HSCore.Model.CustomizedCeilingModel  &&  e.push(t.getHost())
    })), e
}
}, {

key: "getDescription",
value: function() {

    return "修改全局墙高"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Request.LayerStructureEditRequest)
}
