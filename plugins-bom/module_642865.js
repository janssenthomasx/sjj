/**
 * Module: module_642865
 * Original ID: 642865
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getShopProductList = function(e) {

    return i(NWTK.mtop.Search.getShopProductListV2({

        data: {

            modelIdList: e
        }
}))
},
t.getUnitConfig = function() {

    return i(NWTK.mtop.Bom.unitConfig())
},
t.handleMtopResult = i,
t.submitExtraData = function(e) {

    return i(NWTK.mtop.Search.submitShopExtraData({

        data: {

            data: JSON.stringify(e)
        }
}))
},
t.submitShopProductTask = function(e) {

    return i(NWTK.mtop.Search.submitShopProductTask({

        data: {

            data: JSON.stringify(e)
        }
}))
};
var r = n(a(796219)),
o = n(a(751224));

function i(e) {

    return l.apply(this, arguments)
}

function l() {

    return (l = (0, o.default)(r.default.mark((function e(t) {

        var a;
        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, t;
                case 1:
                if ((a = e.sent)  &&  a.data  &&  a.ret[0].includes("SUCCESS")) {

                    e.next = 2;
                    break
                }
            throw a;
            case 2:
            return e.abrupt("return", a.data.data  ||  a.data.result  ||  a.data  ||  a.result);
            case 3:
            case "end":
            return e.stop()
        }
}), e)
})))).apply(this, arguments)
}
}
