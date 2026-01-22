/**
 * Module: module_329325
 * Original ID: 329325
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

    function t(e) {

        var n;
        return i(this, t),
        (n = s(this, t)).wall = e,
        n
    }
return l(t, e),
a(t, [{

        key: "onExecute",
        value: function(e) {

            this._request = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeTGWallType, [this.wall, e]), this.context.transManager.commit(this._request)
        }
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: HSFPConstants.LogGroupTypes.WallOperation,
        activeSectionName: "墙体操作",
        clicksRatio: {

            id: "changeWallType",
            name: "修改墙体类型"
        }
}
}
}, {

key: "getDescription",
value: function() {

    return "修改墙体类型"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Cmd.Command);
e.exports = {

    CmdChangeWallType: u
}
}
