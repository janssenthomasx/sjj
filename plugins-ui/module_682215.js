/**
 * Module: module_682215
 * Original ID: 682215
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294));

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        (a = u(this, t, [e, n, i])).element = [],
        a.reset(),
        i.signalResizeSnapped ? a.signalHook.listen(i.signalResizeSnapped, a.onReceive) : i.current  &&  (i.current.content instanceof HSCore.Model.Beam  ||  i.current.content instanceof HSCore.Model.NCustomizedBeam)  &&  i.current.signalResizeSnapped  &&  a.signalHook.listen(i.current.signalResizeSnapped, a.onReceive),
        a.pathStyle = {

            "stroke-width": 1,
            stroke: "#ff521d"
        },
    a.dirty = !1,
    a
}
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "onReceive",
        value: function(e) {

            (this.reset(), e  &&  e.data)  &&  e.data.forEach((function(e) {

                if (e  &&  this.cmd.output.instanceOf(HSConstants.ModelClass.NgBeam)  &&  e.type   == =  HSApp.Snapping.SnappingResultType.WallLines) {

                    var t = [{

                            points: e.snapLine
                        }];
                this.prepareAuxiliaryLines(t)
            }
    }), this)
}
}, {

key: "prepareAuxiliaryLines",
value: function(e) {

    e.forEach((function(e) {

        var t = e.points,
        n = this.context.path().attr(this.pathStyle);
        !(t = HSApp.View.SVG.Util.buildIndicateLine(this.context, t))  ||  t.length < 2  ||  (HSApp.View.SVG.Util.UpdateSnappedLineSVGElements(this.context, t[0], t[1], n), this.element.push(n))
    }), this)
}
}, {

key: "reset",
value: function() {

    this.element.forEach((function(e) {

        e.hide()
    })), this.element = []
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, o, a;
    this.reset(), (e = t, n = "onCleanup", i = this, o = 3, a = (0, l.default)((0, s.default)(1 & o ? e.prototype : e), n, i), 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(i, e)
    } : a)([])
}
}])
}(HSApp.View.SVG.Temp)
}
