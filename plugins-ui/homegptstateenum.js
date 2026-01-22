/**
 * Module: HomeGptStateEnum
 * Original ID: 509328
 * Exports: HomeGptStateEnum
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.markAutomatedStart = t.markAutomatedRoomId = t.markAutomatedMatchTemplate = t.markAutomatedLayoutInfo = t.markAutomatedInfo = t.markAutomatedCreateInfo = t.HomeGptStateEnum = void 0;
var o = i(n(797560));

function a(e, t) {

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

function r(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? a(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : a(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.HomeGptStateEnum = function(e) {

    return e[e.None = 0] = "None",
    e[e.Running = 1] = "Running",
    e[e.Finished = 2] = "Finished",
    e[e.AllFinished = 3] = "AllFinished",
    e
}({
});
var s = function() {

    HSApp.App.getApp().switchPrimaryViewMode(HSApp.View.ViewModeEnum.OrbitView)
},
l = "true"   == =  HSApp.Util.Url.getQueryStrings().AICopilotTest;
l  &&  (window.homeGptAutomatedInfo = {

    state: 0,
    resultJson: "",
    externalParams: {
    },
roomId: "",
cameraMoveToRoom: s
});
t.markAutomatedStart = function() {

    l  &&  (window.homeGptAutomatedInfo = {

        state: 0,
        resultJson: "",
        externalParams: {
        },
    roomId: "",
    cameraMoveToRoom: s
})
},
t.markAutomatedInfo = function(e, t) {

    if (l) try {

        var n,
        i = JSON.stringify({

            params: t,
            externalParams: null   == =  (n = window.homeGptAutomatedInfo)  ||  void 0   == =  n ? void 0 : n.externalParams
        });
    window.homeGptAutomatedInfo = r(r({
    }, window.homeGptAutomatedInfo), {
}, {

state: e,
resultJson: i
}),
window.homeGptAutomatedInfo
} catch (e) {

console.error(e)
}
},
t.markAutomatedCreateInfo = function(e) {

    if (l) {

        var t = {

            createUrl: e
        };
    window.homeGptAutomatedInfo = r(r({
    }, window.homeGptAutomatedInfo), {
}, {

externalParams: t
})
}
},
t.markAutomatedMatchTemplate = function(e, t, n) {

    if (l) try {

        if (window.homeGptAutomatedInfo.externalParams) {

            var i = window.homeGptAutomatedInfo.externalParams;
            i.inputLayoutTemplates = {

                layoutType: e,
                query: n,
                templates: t
            },
        i.outputCurrentLayout = null,
        i.outputLayoutInfos = null
    } else window.homeGptAutomatedInfo.externalParams = {

    inputLayoutTemplates: {

        layoutType: e,
        query: n,
        templates: t
    }
}
} catch (e) {

console.error(e)
}
},
t.markAutomatedLayoutInfo = function(e) {

    if (l) try {

        var t = [];
        if (e.forEach((function(e) {

            var n, i = e.room ? e.room.id : "whole",
            o = e.room ? null   == =  (n = e.room)  ||  void 0   == =  n ? void 0 : n.roomType : "whole",
            a = 0;
            HSApp.App.getApp().floorplan.scene.activeLayer.forEachFloor((function(e) {

                a  +=  e.getArea()
            })), t.push({

            layOutType: e.room ? "singleRoom" : "whole",
            roomInfo: {

                roomId: i,
                roomType: o,
                aera: e.room ? e.room.getArea() : a
            },
        templateInfo: {

            id: e.stylerTemplate.id,
            name: e.stylerTemplate.name,
            image: e.stylerTemplate.image,
            designId: e.stylerTemplate.designId,
            customizedRoom: e.stylerTemplate.customizedRoom
        }
})
})), !window.homeGptAutomatedInfo.externalParams) return void(window.homeGptAutomatedInfo.externalParams = {

outputCurrentLayout: t[0],
outputLayoutInfos: [].concat(t)
});
var n,
i,
o = null   == =  (n = window.homeGptAutomatedInfo)  ||  void 0   == =  n ? void 0 : n.externalParams;
o.outputLayoutInfos ? (i = o.outputLayoutInfos).push.apply(i, t) : o.outputLayoutInfos = [].concat(t),
o.outputCurrentLayout = t[0]
} catch (e) {

console.error(e)
}
},
t.markAutomatedRoomId = function(e) {

    l  &&  (window.homeGptAutomatedInfo.roomId = e)
};
window.getHomeGptState = function() {

    var e;
    return null   == =  (e = window.homeGptAutomatedInfo)  ||  void 0   == =  e ? void 0 : e.state
},
window.getHomeGptResult = function() {

    var e;
    return null   == =  (e = window.homeGptAutomatedInfo)  ||  void 0   == =  e ? void 0 : e.resultJson
}
}
