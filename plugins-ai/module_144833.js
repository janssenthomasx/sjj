/**
 * Module: module_144833
 * Original ID: 144833
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = (0, o.default)(e, 2),
    n = t[0],
    a = t[1],
    c = function(e) {

        var t = s.MoveContent;
        return (HSApp.Util.Opening.isOpeningContentType(n)  ||  i.HSCore.Util.Content.isParametricOpening(n)  ||  n.contentType.isTypeOf(/slab*/))  &&  (t = s.MoveOpening),
        e instanceof i.HSCore.Model.NCustomizedStructure  &&  (t = s.MoveStructure),
        e instanceof i.HSCore.Model.NCustomizedBeam  &&  (t = s.MoveBeam),
        n.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.SmartCustomizedBackgroundWall)  &&  (t = s.MoveParametricBackgroundWall),
        n.contentType.isTypeOf(i.HSCatalog.ContentTypeEnum.BackgroundWallUnit)  &&  (t = s.MoveNCPBackgroundWallUnit),
        t
    },
u = function(e) {

    return !(e instanceof i.HSCore.Model.NCustomizedStructure)  &&  !(e instanceof i.HSCore.Model.NCustomizedBeam)
};
if (n instanceof r.Meta  &&  n.contentType.isTypeOf("component")) return l.Message.warning(ResourceManager.getString("do_not_directly_add_parametricopening_subparts"), {

    duration: 4e3
}),
[
    []
];
return [
    [function(e) {

            return {

                type: s.AddProduct,
                params: e
            }
    },
function(e) {

    return {

        type: c(e),
        params: [e,
            void 0,
            Object.assign({

                showDefaultTip: !0
            }, a)],
    completeSequenceOnCancel: u(e)
}
},
function(e) {

    return {

        type: HSFPConstants.CommandType.CmdRequestWrap,
        params: [HSFPConstants.RequestType.OverwriteEntityRequest,
            [e.content,
                e.replaceTarget]],
        completeSequenceOnCancel: u(e.content)
    }
}],
[n].concat(e.slice(2))
]
};
var o = a(n(416996)),
i = n(635589),
r = n(223720),
l = n(500992),
s = HSFPConstants.CommandType
}
