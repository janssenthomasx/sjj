/**
 * Module: CmdChangeParameterPocketSide
 * Original ID: 207240
 * Exports: CmdChangeParameterPocketSide
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdChangeParameterPocketSide = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(690294));

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.CmdChangeParameterPocketSide = function(e) {

    function t(e, n) {

        var i;
        return (0, o.default)(this, t),
        (i = u(this, t))._windowPocket = e,
        i._side = n,
        i
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this._windowPocket;
            if (e  &&  e.parameters) {

                var t = e.parameters,
                n = t.innerMoldingPaths,
                i = t.outerMoldingPaths,
                o = t.innerBodyPaths,
                r = t.outerBodyPaths,
                l = n,
                s = o,
                c = this._side;
                switch (c) {

                    case HSCore.Model.PocketSideType.Outer:
                    l = i, s = r;
                    break;
                    case HSCore.Model.PocketSideType.Both:
                    l = [].concat((0, a.default)(n), (0, a.default)(i)), s = [].concat((0, a.default)(o), (0, a.default)(r))
                }
            var u = this.context.transManager,
            d = u.createRequest(HSFPConstants.RequestType.ChangeParametricModelParameters, [e, {

                    side: c,
                    moldingPaths: l,
                    moldingPathsWithNeighbours: l,
                    insidePaths: s
                }]);
        u.commit(d), this.mgr.complete(this)
    }
}
}, {

key: "getDescription",
value: function() {

    return "窗套"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
