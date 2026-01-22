/**
 * Module: SmartLayoutUtil
 * Original ID: 570348
 * Exports: SmartLayoutUtil
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SmartLayoutUtil = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = n(635589);
t.SmartLayoutUtil = function() {

    function e() {

        (0, a.default)(this, e)
    }
return (0, i.default)(e, null, [{

        key: "prepareSmartLayoutData",
        value: function(e, t) {

            return {

                id: "".concat(e.roomType, "-").concat(e.id),
                type: e.roomType  ||  "",
                style: t,
                area: r.HSCore.Util.Room.getArea(e),
                furniture_info: []
            }
    }
}, {

key: "collectJids",
value: function(e) {

    var t = [];
    return e.forEach((function(e) {

        t.push(e.seekId)
    })), t
}
}, {

key: "isTopLevelCustomizedProduct",
value: function(t) {

    return ([r.HSCore.Model.DAssembly, r.HSCore.Model.DContent, r.HSCore.Model.DExtruding, r.HSCore.Model.DSweep, r.HSCore.Model.DMolding].some((function(e) {

        return t instanceof e
    }))  ||  t instanceof r.HSCore.Model.Group  &&  t.members.some((function(t) {

    return e.isTopLevelCustomizedProduct(t)
})))  &&  e.isToplevel(t)
}
}, {

key: "isToplevel",
value: function(e) {

    return e.getFirstParent() instanceof r.HSCore.Model.Layer
}
}, {

key: "mockData",
value: function() {

    return {

        cabinet: {

            1498: {

                contents: [
                    [{

                            entityId: "0",
                            id: "608a9936-3d12-4e8c-aecb-1b55b4c2d610",
                            hostType: "others",
                            materials: {
                            },
                        rotation: [0, 0, 0],
                        scale: [1, 1, 1],
                        position: [.3944224990058098, .08855621973310943, .11800000000000001],
                        sub_list: []
                    }],
            [{

                    entityId: "0",
                    id: "608a9936-3d12-4e8c-aecb-1b55b4c2d610",
                    hostType: "others",
                    materials: {
                    },
                rotation: [0, 0, 0],
                scale: [1, 1, 1],
                position: [.34442249900580973, .08855621973310943, .11800000000000001],
                sub_list: []
            }],
    [],
    [{

            entityId: "0",
            id: "608a9936-3d12-4e8c-aecb-1b55b4c2d610",
            hostType: "others",
            materials: {
            },
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
        position: [.29442249900580975, .08855621973310943, .11800000000000001],
        sub_list: []
    }],
[],
[]
]
}
},
countertop: {
},
desktop: {
},
resultTag: "succeed",
resultMsg: "Run successfully"
}
}
}, {

key: "isSmartLayoutContent",
value: function(e) {

    return !(!(e instanceof r.HSCore.Model.Content)  ||  !HSApp.Util.Recommend.getTargetSpace(e))  &&  HSApp.Util.Recommend.isRecommendAccessoriesAnchorContent(e)
}
}, {

key: "getDModelById",
value: function(e) {

    var t;
    return HSApp.App.getApp().floorplan.forEachContent((function(n) {

        n.id   == =  e  &&  (t = n)
    })), t
}
}])
}()
}
