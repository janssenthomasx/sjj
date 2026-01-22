/**
 * Module: ApplyNCustomizedParametricBackgroundWallRequest
 * Original ID: 95272
 * Exports: ApplyNCustomizedParametricBackgroundWallRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ApplyNCustomizedParametricBackgroundWallRequest = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294)),
u = n(635589);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function h(e, t, n, i) {

    var o = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.ApplyNCustomizedParametricBackgroundWallRequest = function(e) {

    function t(e, n, i, a) {

        var r;
        return (0, o.default)(this, t),
        (r = d(this, t))._entity = void 0,
        r._faceIds = void 0,
        r._materialMeta = void 0,
        r._content = void 0,
        r._entity = e,
        r._faceIds = n,
        r._materialMeta = i,
        r._content = a,
        r
    }
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "onCommit",
        value: function() {

            if (this._faceIds) {

                var e, n = HSApp.Util.ParametricBackgroundWallHelper.getInstance();
                e = this._content  &&  this._content instanceof u.HSCore.Model.ParametricModelContent ? n.getVariableNameByNCPBackgroundwallContent(this._entity, this._content, this._faceIds[0]) : u.HSCore.Util.NCustomizedFeatureModel.getVariableNameByMeshName(this._entity, this._faceIds[0]);
                var i = HSApp.Util.ParametricModelHelper.getInstance().getNodeByName(this._entity.parameters.propertytree, e);
                i  &&  i.onEnter  &&  (i.onEnter(i, this._materialMeta.seekId), h(t, "onCommit", this, 3)([]))
            }
    }
}, {

key: "onUndo",
value: function() {

    h(t, "onUndo", this, 3)([]), this._entity.constructBrep(), this._entity.dirtyChildModels(!0)
}
}, {

key: "onRedo",
value: function() {

    h(t, "onRedo", this, 3)([]), this._entity.constructBrep(), this._entity.dirtyChildModels(!0)
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ParametricBackgroundWall
}
}, {

key: "getDescription",
value: function() {

    return "参数化背景墙赋材质"
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
