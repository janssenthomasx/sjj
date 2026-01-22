/**
 * Module: module_744165
 * Original ID: 744165
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = (0, o.default)(e, 3),
    n = t[0],
    a = t[1],
    l = t[2],
    s = HSApp.App.getApp(),
    c = function(e) {

        var t = a.getMousePosition(),
        n = s.activeView.pick(t);
        return void 0  ! ==   e  &&  n  &&  (n.z = e),
        n
    },
d = function(e) {

    if (e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttachedLighting)  &&  s.is3DViewActive()) {

        var t = a.getMousePosition(),
        n = s.activeView.pick(t);
        return Object.assign(n, {

            z: e.z
        })
}
if (e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_window)) {

    var o = c();
    return o.z = e.z,
    o
}
return c(e.z)
},
u = function(e) {

    return e[0] instanceof i.HSCore.Model.NCustomizedStructure ? r.CopyPasteStructure : e[0] instanceof i.HSCore.Model.NCustomizedBeam ? r.CopyPasteBeam : r.Paste
},
p = function(e) {

    return HSApp.Util.Opening.isOpening(e)  ||  i.HSCore.Util.Content.isParametricOpening(e.metadata)  ||  e.contentType.isTypeOf(/slab*/) ? r.MoveOpening : e instanceof i.HSCore.Model.NCustomizedStructure ? r.MoveStructure : e instanceof i.HSCore.Model.NCustomizedBeam ? r.MoveBeam : e instanceof i.HSCore.Model.NCustomizedParametricBackgroundWall ? r.MoveParametricBackgroundWall : e instanceof i.HSCore.Model.NCPBackgroundWallUnit ? r.MoveNCPBackgroundWallUnit : r.MoveContent
};
return [
    [function(e) {

            var t = e.lastResult instanceof i.HSCore.Model.Content ? e.lastResult : void 0;
            return {

                type: u(n),
                params: [{

                        userinputPlugin: a,
                        selectedContents: n,
                        position: t
                    }],
            completeSequenceOnCancel: !1
        }
},
function(e) {

    var t = {

        onPasteSequence: !0,
        from: n
    };
return Object.assign(t, l),
1   == =  e.length ? {

    type: p(e[0]),
    params: [e[0],
        d(e[0]),
        t],
    completeSequenceOnCancel: !1
} : e.length > 1 ? {

type: r.MoveContents,
params: [e,
    c(),
    t],
completeSequenceOnCancel: !1
} : null
},
function(e) {

    var t = e.content;
    if (1   == =  t.length) return {

        type: p(t[0]),
        params: [t[0],
            void 0,
            l],
        completeSequenceOnCancel: !1
    };
if (t.length > 1) return {

    type: r.MoveContents,
    params: [t,
        void 0,
        l],
    completeSequenceOnCancel: !1
};
if (!t.length) {

    if (t instanceof i.HSCore.Model.Opening) {

        var a = {

            originSelections: n
        };
    return Object.assign(a, l),
    {

        type: p(t),
        params: [t,
            void 0,
            a],
        completeSequenceOnCancel: !1
    }
}
return {

    type: p(t),
    params: [t,
        void 0,
        l],
    completeSequenceOnCancel: !1
}
}
return null
},
function(e) {

    return {

        type: HSFPConstants.CommandType.CmdRequestWrap,
        params: [HSFPConstants.RequestType.OverwriteEntityRequest,
            [e.content,
                e.replaceTarget]],
        completeSequenceOnCancel: !0
    }
}],
[{

        options: l
    }]
]
};
var o = a(n(416996)),
i = n(635589),
r = HSFPConstants.CommandType
}
