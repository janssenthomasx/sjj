/**
 * Module: AddRoofRequest
 * Original ID: 485111
 * Exports: AddRoofRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AddRoofRequest = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(635589),
d = n(709452),
p = n(30296);

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.AddRoofRequest = function(e) {

    function t(e) {

        var n;
        (0, r.default)(this, t),
        (n = f(this, t))._meta = void 0,
        n._layer = void 0,
        n._loop = void 0,
        n._roomHeight = void 0,
        n._linkWallIds = void 0,
        n._generatedType = void 0,
        n._isPreview = void 0,
        n._updateParams = void 0,
        n.roof = void 0;
        var a = e.meta,
        o = e.layer,
        i = e.loop,
        s = e.roomHeight,
        l = e.linkWallIds,
        u = void 0   == =  l ? [] : l,
        c = e.generatedType,
        d = e.isPreview,
        p = e.updateParams;
        return n._meta = a,
        n._layer = o,
        n._loop = n._tryFixAddLoop(i, a),
        n._roomHeight = s,
        n._linkWallIds = u,
        n._generatedType = c,
        n._isPreview = d,
        n._updateParams = p,
        n
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "_tryFixAddLoop",
        value: function(e, t) {

            var n = e;
            try {

                var a = JSON.parse(t.userFreeData.parametricMeta).roofType;
                n = p.Utils.sortLoopByType(e, a)
            } catch (e) {

            var r;
            null   == =  (r = console)  ||  void 0   == =  r  ||  r.error(e)
        }
    return n
}
}, {

key: "onCommit",
value: function() {

    var e, n, a, r, o, i = this._createContent();
    return (e = t, n = "onCommit", a = this, r = 3, o = (0, l.default)((0, s.default)(1 & r ? e.prototype : e), n, a), 2 & r  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(a, e)
    } : o)([]), i
}
}, {

key: "_createContent",
value: function() {

    var e = new c.HSCore.Model.NCustomizedParametricRoof;
    e.initByMeta(this._meta, void 0, void 0, void 0, {

        roomHeight: this._roomHeight,
        linkWallIds: this._linkWallIds
    }), e.previewParams = this._isPreview ? {
} : void 0, e.initRoof(this._loop), e.generatedType = this._generatedType;
var t = this._layer;
return c.HSCore.Util.Content.addContent({

    content: e,
    host: null,
    parent: t
}), this._updateParams  &&  e.setParamsToRoof(this._updateParams), this.roof = e, e.parameters.roofType  ! ==   d.ENParamRoofType.Plane  &&  this._layer.roomBuilder.build(), e
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
