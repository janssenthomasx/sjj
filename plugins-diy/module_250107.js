/**
 * Module: module_250107
 * Original ID: 250107
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isCopyable = function(e) {

    var t = !0,
    n = e.metadata  &&  e.metadata.contentType;
    n  &&  HSCatalog.ContentTypeEnum.ext_Uncopyable.find((function(e) {

        return n.isTypeOf(e)
    }))  &&  (t = !1);
return t
},
t.isCuttable = function(e) {

    var t = !0,
    n = e.metadata  &&  e.metadata.contentType;
    n  &&  HSCatalog.ContentTypeEnum.ext_Uncuttable.find((function(e) {

        return n.isTypeOf(e)
    }))  &&  (t = !1);
return t
}
}
