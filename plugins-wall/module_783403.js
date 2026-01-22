/**
 * Module: module_783403
 * Original ID: 783403
 */

(e, t, n) => {

    var i = n(684190),
    a = n(999944),
    o = n(126007),
    r = n(474653),
    l = n(690294);

    function s(e, t, n) {

        return t = r(t),
        o(e, c() ? Reflect.construct(t, n  ||  [], r(e).constructor) : t.apply(e, n))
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
var u = function(e) {

    "use strict";

    function t(e, n, a) {

        var o;
        return i(this, t),
        (o = s(this, t)).productMetas = e,
        o.face = n,
        o.moldingType = a,
        o
    }
return l(t, e),
a(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context.transManager.createRequest(HSFPConstants.RequestType.AddWallFaceMolding, [this.productMetas, this.face, this.moldingType]);
            this.context.transManager.commit(e), this.mgr  &&  this.mgr.complete(this)
        }
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return (this.productMetas ? "打开" : "关闭") + "线条"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(HSApp.Cmd.Command);
e.exports = {

    CmdAddFaceMolding: u
}
}
