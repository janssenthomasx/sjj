/**
 * Module: CmdClearGuideLines
 * Original ID: 409015
 * Exports: CmdClearGuideLines
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdClearGuideLines = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = n(518193);

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.CmdClearGuideLines = function(e) {

    function t() {

        return (0, a.default)(this, t),
        c(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "_createRequest",
        value: function(e) {

            return this.context.transManager.createRequest(HSFPConstants.RequestType.SlabEdit.DeleteGuideLine, [this.sketch2dBuilder, e])
        }
}, {

key: "getDescription",
value: function() {

    return "楼板编辑清空辅助线"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.SlabEdit
}
}])
}(u.HSApp.ExtraordinarySketch2d.Cmd.CmdClearExGuideLines)
}
