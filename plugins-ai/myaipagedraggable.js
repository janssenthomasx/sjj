/**
 * Module: MyAiPageDraggable
 * Original ID: 307525
 * Exports: MyAiPageDraggable
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MyAiPageDraggable = void 0;
var o = a(n(332541)),
i = a(n(592136)),
r = n(500992),
l = n(644971),
s = n(122546),
c = n(545010),
u = ["pageId"];
t.MyAiPageDraggable = function(e) {

    var t = e.pageId,
    n = (0, i.default)(e, u),
    a = {

        initialWidth: 280,
        initialHeight: document.documentElement.clientHeight - 84,
        draggable: {
        },
    bounds: {

        top: 0
    }
},
p = HSApp.Catalog.BaseApiManager.getInstance(),
d = function(e) {

    return p.dataManager.getEnterpriseFolders({

        type: e
    }).then((function(e) {

    return {

        categoryAgg: !0,
        all: !0,
        poolIds: [e.result[0].id],
        auditStatusList: [0, 1, 2]
    }
}))
};
return React.createElement(r.DraggableModal, a, t   == =  l.AIPagePanelId.AiMoodboard  &&  React.createElement(c.MyAiMoodboardPage, n), t   == =  l.AIPagePanelId.AiModeler  &&  React.createElement(s.MyAiModelerPage, (0, o.default)({
}, n, {

getPreConfig: adskUser.enterpriseId ? function() {

    return d("ai")
} : void 0,
categoryId: "4f0facde-9e79-4df4-9c0c-e337de5bd69f"
})), t   == =  l.AIPagePanelId.AiMaterial  &&  React.createElement(s.MyAiModelerPage, (0, o.default)({
}, n, {

getPreConfig: adskUser.enterpriseId ? function() {

    return d("aimaterial")
} : void 0,
categoryId: "1ce13832-a2b0-4461-a88e-7c740753cd23"
})))
}
}
