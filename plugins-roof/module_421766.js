/**
 * Module: module_421766
 * Original ID: 421766
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = {

    flatParamRoof: {

        order: 1,
        isDefault: !0
    },
shedParamRoof: {

    order: 2
},
gableParamRoof: {

    order: 3
},
hipParamRoof: {

    order: 4
},
saltBoxParamRoof: {

    order: 5
},
boxGableParamRoof: {

    order: 6
},
pyramidParamRoof: {

    order: 7
}
},
s = new(function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this.defaultRoofMeta = void 0, this.roofMetaList = [], this._retryTime = 0
    }), [{

        key: "init",
        value: function() {

            this.defaultRoofMeta  ||  this._preload()
        }
}, {

key: "_preload",
value: function() {

    var e = this;
    HSApp.App.getApp().catalogManager.getDefaultItem().then((function(t) {

        Object.keys(t).filter((function(e) {

            return !!i[e]
        })).forEach((function(n) {

        var a = t[n],
        r = a.userFreeData.parametricMeta,
        o = JSON.parse(r),
        s = o.roofType,
        l = !!o.isRectMainPart,
        u = !!o.isNotSupprtArc,
        c = !!o.isConvexPoly,
        d = JSON.parse(o.doc);
        HSApp.Util.NCustomizedFeatureModel.loadMetaRecursively(d).then((function() {

            var t = i[n];
            null  !=  t  &&  t.isDefault  &&  (e.defaultRoofMeta = {

                meta: a,
                roofType: s,
                isRectMainPart: l,
                isNotSupprtArc: u,
                isConvexPoly: c
            }), e.roofMetaList.find((function(e) {

            return e.meta.id   == =  a.id
        }))  ||  e.roofMetaList.push({

        meta: a,
        roofType: s,
        isRectMainPart: l,
        isNotSupprtArc: u,
        isConvexPoly: c,
        order: null  ==  t ? void 0 : t.order
    }), e.roofMetaList.sort((function(e, t) {

    return void 0   == =  e.order ? -1 : void 0   == =  t.order ? 1 : e.order - t.order
}))
}))
}))
})).catch((function() {

e._retryTime < 3  &&  (e._retryTime++, e.init())
}))
}
}])
}());
t.default = s
}
