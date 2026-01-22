/**
 * Module: FlipNCustomizedModelMoldingRequest
 * Original ID: 642007
 * Exports: FlipNCustomizedModelMoldingRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FlipNCustomizedModelMoldingRequest = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(635589);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function h(e, t, n, i) {

    var a = (0, c.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.FlipNCustomizedModelMoldingRequest = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = p(this, t))._molding = e,
        n._removedMoldings = void 0,
        n._removedMoldings = [],
        n
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n = this,
            i = this._molding,
            o = this._molding.parameters,
            r = i.path,
            l = this._molding.getUniqueParent();
            if (o  &&  r  &&  l) {

                var s = HSApp.Util.NCustomizedFeatureModel.getCoedgesPosition(r, l);
                if (1  ! ==   s) {

                    var c = HSApp.App.getApp().selectionManager;
                    c.unselect(this._molding);
                    var u = r.map((function(e) {

                        return n._getRelatedCoedge(e)
                    })),
                p = u.map((function(e) {

                    return null  ==  e ? void 0 : e.tag
                }));
            p.reverse();
            var g = HSApp.Util.NCustomizedFeatureModel.getCoedgesPosition(u, l),
            f = [];
            p.forEach((function(e) {

                if (e) {

                    var t = l.findRelatedMoldings(e);
                    f.push.apply(f, (0, a.default)(t.overlaped))
                }
        })), f.forEach((function(e) {

        d.HSCore.Util.Content.removeNCustomizedModelMolding(e), n._removedMoldings.push(e)
    }));
var m = _.cloneDeep(o);
g   == =  s  ||  "baseboard"   == =  o.contentType ? Object.assign(m, {

    pathCoedge3dsTags: p,
    faceTag: void 0
}) : Object.assign(m, {

pathCoedge3dsTags: p,
faceTag: void 0,
flipHorizontal: o.flipHorizontal,
flipVertical: !o.flipVertical,
flip: !o.flip,
offsetX: 3   == =  s ? o.offsetX + o.profileHeight : o.offsetX - o.profileHeight
});
var v = _.cloneDeep(i.metadata);
Object.assign(v, {

    contentTypeStr: null   == =  (e = i.metadata.contentType)  ||  void 0   == =  e ? void 0 : e.getTypeString()
}), i.init(v, m), i.dirtyGeometry(), c.select(i), h(t, "onCommit", this, 3)([])
}
}
}
}, {

key: "_getRelatedCoedge",
value: function(e) {

    var t;
    if (e) return null   == =  (t = e.getEdge())  ||  void 0   == =  t ? void 0 : t.getCoedge3ds().find((function(t) {

        return e.tag  ! ==   t.tag
    }))
}
}, {

key: "onUndo",
value: function() {

    h(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    h(t, "onRedo", this, 3)([]), this._removedMoldings.forEach((function(e) {

        e.setFlagOn(d.HSCore.Model.EntityFlagEnum.removed)
    }))
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
