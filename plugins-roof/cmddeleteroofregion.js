/**
 * Module: CmdDeleteRoofRegion
 * Original ID: 739819
 * Exports: CmdDeleteRoofRegion
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdDeleteRoofRegion = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(518193);

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.CmdDeleteRoofRegion = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = c(this, t)).roofRegion = e,
        n
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "doRequest",
        value: function() {

            var e = this.context.transManager,
            t = e.startSession(),
            n = this.roofRegion.roof;
            if (n) {

                var a = e.createRequest(HSFPConstants.RequestType.DeleteRoof, [n]);
                e.commit(a)
            }
        var r = e.createRequest(HSFPConstants.RequestType.RoofsDrawing.DeleteRoofRegion, [this.roofRegion]);
        e.commit(r), t.commit()
    }
}, {

key: "onExecute",
value: function() {

    var e;
    this.context.selectionManager.unselectAll(), this.doRequest(), null   == =  (e = this.mgr)  ||  void 0   == =  e  ||  e.complete(this)
}
}, {

key: "getDescription",
value: function() {

    return "删除 屋顶绘制区域"
}
}])
}(u.HSApp.ExtraordinarySketch2d.Cmd.CmdExBase)
}
