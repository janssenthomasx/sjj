/**
 * Module: CmdFlipNCustomizedLightSlot
 * Original ID: 814171
 * Exports: CmdFlipNCustomizedLightSlot
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdFlipNCustomizedLightSlot = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(690294)),
u = n(518193);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.CmdFlipNCustomizedLightSlot = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = d(this, t))._lightSlot = e,
        n
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "getFaceGroupIds",
        value: function() {

            var e = this,
            t = this._lightSlot.faceIds,
            n = [];
            return t.map((function(t) {

                var i, o = e._lightSlot.getFaceMaterial(t),
                r = null  ==  o  ||  null   == =  (i = o.mixpaint)  ||  void 0   == =  i ? void 0 : i.faceGroup.getFaceIds();
                r  &&  r.length > 0  &&  !n.includes(r[0])  &&  n.push.apply(n, (0, a.default)(r))
            })), n
    }
}, {

key: "_showUngroupFaceLiveHint",
value: function() {

    var e = new u.HSApp.Util.Storage(HSFPConstants.PluginType.ContentManipulation);
    !0  ! ==   e.get("mixpaint_livehint_ncustomized_clear_facegroup")  &&  LiveHint.show(ResourceManager.getString("mixpaint_livehint_ncustomized_clear_facegroup"), 5e3, (function() {

        LiveHint.hide(), e.set("mixpaint_livehint_ncustomized_clear_facegroup", !0)
    }), {

    append: ResourceManager.getString("mixpaint_livehint_connect_faces_append"),
    canclose: !0
})
}
}, {

key: "onExecute",
value: function() {

    var e = this,
    t = this.getFaceGroupIds();
    t.length > 0  &&  this._showUngroupFaceLiveHint();
    var n = this.context.transManager,
    i = n.startSession();
    if (t.length > 0) {

        var a = n.createRequest(HSFPConstants.RequestType.SplitNCustomizedFaceGroupMixPaint, [t.map((function(t) {

                return {

                    entity: e._lightSlot,
                    faceType: t
                }
        }))]);
n.commit(a)
}
var o = n.createRequest(HSFPConstants.RequestType.FlipNCustomizedLightSlot, [this._lightSlot]);
n.commit(o), i.commit(), this.mgr.complete(this)
}
}])
}(u.HSApp.Cmd.Command)
}
