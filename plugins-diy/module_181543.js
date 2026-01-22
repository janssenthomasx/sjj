/**
 * Module: module_181543
 * Original ID: 181543
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e) {

    var t = (0, o.default)(e, 5),
    n = t[0],
    a = t[1],
    r = t[2],
    l = t[3],
    s = t[4],
    c = function() {

        var e = n.getMousePosition();
        return l.activeView.pick(e)
    },
d = function(e) {

    if (e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttachedLighting)  &&  l.is3DViewActive()) {

        var t = n.getMousePosition(),
        a = l.activeView.pick(t);
        return Object.assign(a, {

            z: e.z
        })
}
if (e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_window)) {

    var o = c();
    return o.z = e.z,
    o
}
return c(e.z)
};
return [
    [function(e) {

            return {

                type: i.Paste,
                params: e,
                completeSequenceOnCancel: !1
            }
    },
function(e) {

    var t = {

        onPasteSequence: !0
    };
return Object.assign(t, s),
1   == =  e.length ? {

    type: i.MoveContent,
    params: [e[0],
        d(e[0]),
        t],
    completeSequenceOnCancel: !1
} : e.length > 1 ? {

type: i.MoveContents,
params: [e,
    c(),
    t],
completeSequenceOnCancel: !1
} : null
},
function(e) {

    var t = e.content;
    if (1   == =  t.length) return {

        type: i.MoveContent,
        params: [t[0],
            void 0,
            s],
        completeSequenceOnCancel: !0
    };
if (t.length > 1) return {

    type: i.MoveContents,
    params: [t,
        void 0,
        s],
    completeSequenceOnCancel: !0
};
if (!t.length) {

    var n = t.metadata;
    return HSApp.Util.Opening.isOpeningContentType(n)  ||  HSCore.Util.Content.isParametricOpening(n)  ||  n.contentType.isTypeOf(/slab*/) ? {

        type: i.MoveOpening,
        params: [t,
            void 0,
            s],
        completeSequenceOnCancel: !0
    } : {

    type: i.MoveContent,
    params: [t,
        void 0,
        s],
    completeSequenceOnCancel: !0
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

        userinputPlugin: n,
        catalogPlugin: a,
        floorplan: r,
        app: l
    }]
]
};
var o = a(n(416996)),
i = HSFPConstants.CommandType
}
