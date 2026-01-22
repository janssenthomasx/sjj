/**
 * Module: NWTKUser
 * Original ID: 143881
 * Exports: NWTKUser
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NWTKUser = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(684190)),
s = a(n(999944)),
l = "roof",
u = t.NWTKUser = function() {

    function e() {

        (0, i.default)(this, e)
    }
return (0, s.default)(e, [{

        key: "hasMembershipRights",
        value: function() {

            var e, t, n;
            return [HSFPConstants.GlobalMemberType.Pro, HSFPConstants.GlobalMemberType.Master].includes(adskUser.memberInfo.memberType)  ||  !(null   == =  (e = adskUser)  ||  void 0   == =  e  ||  !e.isEnterprise  ||  null   == =  (t = adskUser)  ||  void 0   == =  t  ||  null   == =  (t = t.memberInfo)  ||  void 0   == =  t  ||  !t.validMember)  ||  (null   == =  (n = adskUser)  ||  void 0   == =  n ? void 0 : n.apartmentCustomizedUI)
        }
}, {

key: "getTrialAmount",
value: (u = (0, o.default)(r.default.mark((function e() {

    var t, n, a = arguments;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = a.length > 0  &&  void 0  ! ==   a[0]  &&  a[0], n = HSApp.App.getApp().pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin"), e.abrupt("return", n.checkEnterRights(l, !t));
            case 1:
            case "end":
            return e.stop()
        }
}), e)
}))), function() {

return u.apply(this, arguments)
})
}, {

key: "_tryPayTrialCost",
value: (a = (0, o.default)(r.default.mark((function e() {

    var t;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = HSApp.App.getApp().pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin"), e.abrupt("return", t.payTrialCost(l));
            case 1:
            case "end":
            return e.stop()
        }
}), e)
}))), function() {

return a.apply(this, arguments)
})
}, {

key: "checkEnterRights",
value: (n = (0, o.default)(r.default.mark((function e() {

    var t, n, a = arguments;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t = a.length > 0  &&  void 0  ! ==   a[0]  &&  a[0], n = -1, !this.hasMembershipRights()) {

                e.next = 1;
                break
            }
        return e.abrupt("return", Promise.resolve({

            isVip: !0,
            freeAmount: n
        }));
    case 1:
    return e.abrupt("return", this.getTrialAmount(t).then((function(e) {

        return e.success ? "ezhome"   == =  HSApp.Config.TENANT  &&  e.amount < 0 ? {

            isVip: !0,
            freeAmount: n
        } : {

        freeAmount: e.amount
    } : {

    freeAmount: n
}
})).catch((function(e) {

return {

    freeAmount: n
}
})));
case 2:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "payTrialCost",
value: (t = (0, o.default)(r.default.mark((function e() {

    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.abrupt("return", this._tryPayTrialCost().then((function(e) {

                return e
            })).catch((function(e) {

            return !1
        })));
    case 1:
    case "end":
    return e.stop()
}
}), e, this)
}))), function() {

return t.apply(this, arguments)
})
}], [{

key: "instance",
value: function() {

    return e._instance  ||  (e._instance = new e), e._instance
}
}]);
var t,
n,
a,
u
}();
u._instance = void 0
}
