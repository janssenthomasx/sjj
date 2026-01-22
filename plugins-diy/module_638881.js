/**
 * Module: module_638881
 * Original ID: 638881
 */

(e, t, n) => {

    var a = n(684190),
    o = n(999944),
    i = n(126007),
    r = n(474653),
    l = n(690294);

    function s(e, t, n) {

        return t = r(t),
        i(e, c() ? Reflect.construct(t, n  ||  [], r(e).constructor) : t.apply(e, n))
    }

function c() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (c = function() {

    return !!e
})()
}
var d = HSApp.Util.Core.define("hsw.plugin.customizedmodeling"),
u = function(e) {

    "use strict";

    function t(e, n) {

        var o;
        return a(this, t),
        (o = s(this, t, [e]))._context = n,
        o
    }
return l(t, e),
o(t, [{

        key: "createCommandGizmo",
        value: function(e) {

            var t, n = HSApp.App.getApp();
            if (this._canvas  ! ==   n.getActive2DView()) return [];
            var a = this._canvas,
            o = a.context,
            i = a.displayLayers.temp;
            e.type  ! ==   HSFPConstants.CommandType.MoveContent  &&  e.type  ! ==   HSFPConstants.CommandType.PlaceProduct  ||  (e.output.content  ||  e.output)  &&  (t = new d.MoveRoomAttachedGizmo(o, i, e));
            return t ? [t] : []
        }
}])
}(HSApp.View.Base.GizmoFactory);
d.GizmoFactory = u
}
