/**
 * Module: module_377092
 * Original ID: 377092
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(635589),
d = n(518193),
p = n(88182),
f = n(900079);

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = g(this, t))._parametricOpening = void 0,
        n._app = d.HSApp.App.getApp(),
        n._clearFaceMaterial = function(e) {

            var t = d.HSApp.PaintPluginHelper.Enum.PaintCmdMessageEnum.clearMaterial;
            e.forEach((function(e) {

                var a = c.HSCore.Util.Face.getFaceType(e),
                r = n._app.transManager.createRequest(HSFPConstants.RequestType.EditMaterial, [e, a, {

                        msg: t
                    }]);
            n._app.transManager.commit(r)
        }))
},
n._parametricOpening = e,
n
}
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onExecute",
        value: function() {
        }
}, {

key: "onReceive",
value: function(e, n) {

    var a, r, o, i, u, d = this._app.transManager.startSession(),
    g = this._app.transManager.createRequest(p.ParametricopeingRequestType.EditParametricOpeningHoleRequest, [this._parametricOpening]);
    if (g.receive(e, n), e   == =  f.IPropertybarEditParametricopeingHoldAction.SplitFaceSwitch)
    if (n.value) {

        this._app.transManager.commit(g);
        var h = this._app.transManager.createRequest(HSFPConstants.RequestType.SplitParamOpening, [this._parametricOpening]);
        this._app.transManager.commit(h)
    } else {

    var v = this._parametricOpening.splitFaceList;
    this._clearFaceMaterial(v), this._app.transManager.commit(g)
}
else if (e   == =  f.IPropertybarEditParametricopeingHoldAction.AFaceMaterialSwitch) {

    if (this._app.transManager.commit(g), !n.value) {

        var m = new c.HSCore.Model.ParametricOpeningDecorator(this._parametricOpening).getSplitABFacePairs().aFaces;
        this._clearFaceMaterial(m)
    }
} else if (e   == =  f.IPropertybarEditParametricopeingHoldAction.BFaceMaterialSwitch  &&  (this._app.transManager.commit(g), !n.value)) {

var y = new c.HSCore.Model.ParametricOpeningDecorator(this._parametricOpening).getSplitABFacePairs().bFaces;
this._clearFaceMaterial(y)
}
return d.commit(), this._app.cmdManager.complete(this), !!(a = t, r = "onReceive", o = this, i = 3, u = (0, l.default)((0, s.default)(1 & i ? a.prototype : a), r, o), 2 & i  &&  "function"  ==  typeof u ? function(e) {

    return u.apply(o, e)
} : u)([e, n])
}
}])
}(d.HSApp.Cmd.Command)
}
