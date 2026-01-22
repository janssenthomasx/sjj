/**
 * Module: module_546896
 * Original ID: 546896
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.addMultiProductParamAdapter = function(e) {

    var t,
    a = HSFPConstants.CommandType,
    n = (0, r.default)(e, 1)[0],
    o = HSApp.App.getApp().is2DViewActive(),
    i = {

        ignoreSnapOffset: !0,
        defaultGround: o,
        lightingMatrixArrangedEnable: !!o  &&  void 0
    },
l = function(e) {

    return {

        type: HSFPConstants.CommandType.MoveContents,
        params: [e,
            void 0,
            i],
        completeSequenceOnCancel: !0
    }
},
c = n.softModelData,
s = n.customizeProxyData,
u = n.diyProxyData,
d = c.length + s.length + u.length   == =  1;
(d  &&  0   == =  c.length  ||  d  &&  "none"  ! ==   (null   == =  (t = c[0])  ||  void 0   == =  t  ||  null   == =  (t = t.meta)  ||  void 0   == =  t ? void 0 : t.id))  &&  (c[0]  &&  c[0].meta  &&  HSApp.Catalog.Utils.switchEnvironment(c[0].meta), l = function(e) {

    return {

        type: a.MoveContent,
        params: [e[0], void 0, i],
        completeSequenceOnCancel: !0
    }
});
return [
    [function(e) {

            return {

                type: a.CmdAddProducts,
                params: e
            }
    },
l,
function(e) {

    return {

        type: HSFPConstants.CommandType.CmdRequestWrap,
        params: [HSFPConstants.RequestType.OverwriteEntityRequest,
            [e.content,
                e.replaceTarget]],
        completeSequenceOnCancel: !0
    }
}],
[n]
]
};
var r = n(a(416996))
}
