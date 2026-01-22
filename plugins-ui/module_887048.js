/**
 * Module: module_887048
 * Original ID: 887048
 */

(e, t, n) => {

    var i = n(684190),
    o = n(999944),
    a = function() {

        "use strict";
        return o((function e() {

            i(this, e)
        }), null, [{

            key: "searchPublicTemplates",
            value: function(e, t, n, i, o, a, r) {

                var s, l = a  ||  16,
                c = o  ||  0,
                u = i.targetCity;
                if (u  &&  -1  ! ==   u.toLowerCase().search("id")) {

                    s = u.split("_")[1];
                    var d = [];
                    return !r  &&  e  &&  (d = [NWTK.api.design.SearchCriteriaEnum.neighborName]), NWTK.api.design.searchMiniPublicTemplatesV2(e, t, n, s, d, c, l).then((function(e) {

                        var t = 15 * l;
                        return e.totalNumber = e.total, e.total > t  &&  (e.total = t), Promise.resolve(e)
                    })).catch((function(e) {

                    return Promise.reject(e)
                }))
        }
    return Promise.resolve({
    })
}
}, {

key: "submitPublicTemplates",
value: function(e, t) {

    return NWTK.api.design.submitPublicTemplates(e, t)
}
}, {

key: "getAddressInfo",
value: function() {

    return NWTK.api.general.getChinaAddressInfoV2()
}
}])
}();
e.exports = a
}
