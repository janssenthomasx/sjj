/**
 * Module: CmdChangeWallsWidth
 * Original ID: 172532
 * Exports: CmdChangeWallsWidth
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdChangeWallsWidth = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.CmdChangeWallsWidth = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t))._walls = void 0,
        n._request = void 0,
        n._walls = e,
        n.transMgr = HSApp.App.getApp().transManager,
        n._request = n.transMgr.createRequest(HSFPConstants.RequestType.ChangeWallsWidth, [n._walls]),
        n
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onReceive",
        value: function(e) {

            var n, i, a, o, r, c = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
            };
        switch (e) {

            case "sliderdragmove":
            this._request.receive("change", c);
            break;
            case "sliderdragend":
            this.mgr.complete(this);
            break;
            default:
            return (n = t, i = "onReceive", a = this, o = 3, r = (0, s.default)((0, l.default)(1 & o ? n.prototype : n), i, a), 2 & o  &&  "function"  ==  typeof r ? function(e) {

                return r.apply(a, e)
            } : r)([e, c])
    }
return !0
}
}, {

key: "onComplete",
value: function() {

    this.transMgr.commit(this._request)
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: HSFPConstants.LogGroupTypes.WallOperation,
        activeSectionName: "墙体操作",
        clicksRatio: {

            id: "changeWallsWidth",
            name: "墙体厚度设置"
        }
}
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "修改墙体厚度"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Cmd.Command)
}
