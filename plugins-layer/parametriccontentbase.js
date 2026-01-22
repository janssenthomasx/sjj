/**
 * Module: ParametricContentBase
 * Original ID: 533289
 * Exports: ParametricContentBase
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ParametricContentBase = void 0;
var a = i(n(797560)),
r = n(635589),
o = n(230269);

function s(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function l(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? s(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : s(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.ParametricContentBase = {

    name: "ParametricContentBase",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof r.HSCore.Model.ParametricContentBase
        }))
},
getItems: function(e) {

    var t = e.entities,
    n = e.is3D,
    i = e.app,
    a = [l(l({
        }, (0, o.getReplaceItem)(e)), {
    }, {

    onClick: function() {

        var e = t[0],
        n = {

            parentModelId: e.metadata.aliModelId,
            eId: e.eId,
            sceneType: "hardcover_params_backdrop_product",
            categoryIds: [e.metadata.categories[0]]
        },
    a = i.cmdManager,
    r = a.createCommand(HSFPConstants.CommandType.SmartReplaceContent, [e, n]);
    a.execute(r)
}
}),
(0, o.getDuplicateItem)(e),
(0, o.getLockItem)(e),
(0, o.getHideItem)(e),
(0, o.getFavoriteItem)(e),
(0, o.getDeleteItem)(e)];
return n  &&  a.push((0, o.getScaleItem)(e)),
a
}
}
}
