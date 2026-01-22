/**
 * Module: module_694993
 * Original ID: 694993
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n) {

        var o;
        return (0, a.default)(this, t),
        (o = c(this, t)).fp = e,
        o.areaType = n,
        o
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeGlobalAreaType, [this.fp, this.areaType]);
            this.context.transManager.commit(e)
        }
}, {

key: "isInteractive",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    var e = "外框";
    return this.areaType   == =  HSCore.Model.FloorplanDisplayAreaEnum.Inside ? e = "套内" : this.areaType   == =  HSCore.Model.FloorplanDisplayAreaEnum.Used  &&  (e = "使用"), "切换面积展示类型为".concat(e, "面积")
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}, {

key: "getCurrentParams",
value: function() {

    var e = "outer";
    return this.areaType   == =  HSCore.Model.FloorplanDisplayAreaEnum.Inside ? e = "inside" : this.areaType   == =  HSCore.Model.FloorplanDisplayAreaEnum.Used  &&  (e = "used"), {

        activeSection: HSFPConstants.LogGroupTypes.WallOperation,
        activeSectionName: "墙体操作",
        clicksRatio: {

            id: "changeGlobalAreaType",
            name: "切换建筑面积"
        },
    areaType: e
}
}
}])
}(HSApp.Cmd.Command)
}
